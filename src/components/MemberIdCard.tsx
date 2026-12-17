'use client';

import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { jsPDF } from 'jspdf';
import { FileDown, Printer, User, QrCode, CheckCircle2 } from 'lucide-react';
import { Application } from '@/types';
import { useLanguage } from '@/components/LanguageContext';

interface MemberIdCardProps {
  member: Application;
  compact?: boolean;
}

const FRONT_W = 908;
const FRONT_H = 1416;
const BACK_W = 912;
const BACK_H = 1416;

function resolveTamilDisplayName(member: Application): string {
  if (member.fullNameTa && member.fullNameTa.trim()) {
    return member.fullNameTa.trim();
  }
  // Fallback for sample records like "கே. செந்தில்குமார் (K. Senthilkumar)"
  const raw = member.fullName.trim();
  if (raw.includes('(') && /[\u0B80-\u0BFF]/.test(raw.split('(')[0])) {
    return raw.split('(')[0].trim();
  }
  return raw;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function renderExactFrontCanvas(
  member: Application,
  qrDataUrl: string
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = FRONT_W;
  canvas.height = FRONT_H;
  const ctx = canvas.getContext('2d')!;

  const templateImg = await loadImage('/images/id-card-front-template.png');
  if (templateImg) {
    ctx.drawImage(templateImg, 0, 0, FRONT_W, FRONT_H);
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, FRONT_W, FRONT_H);
  }

  // 1. Passport Photo inside yellow-bordered rounded rectangle
  const px = 286;
  const py = 418;
  const pw = 338;
  const ph = 406;
  ctx.save();
  drawRoundedRect(ctx, px, py, pw, ph, 26);
  ctx.clip();
  if (member.photoFileUrl) {
    const photo = await loadImage(member.photoFileUrl);
    if (photo) {
      const ratio = Math.max(pw / photo.width, ph / photo.height);
      const dw = photo.width * ratio;
      const dh = photo.height * ratio;
      ctx.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
    }
  } else {
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PHOTO', px + pw / 2, py + ph / 2 + 10);
  }
  ctx.restore();

  // 2. Tamil Name centered below photo
  const tamilName = resolveTamilDisplayName(member);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7F0000';
  let fontSize = 52;
  ctx.font = `800 ${fontSize}px "Noto Sans Tamil", "Mukta Malar", sans-serif`;
  while (ctx.measureText(tamilName).width > FRONT_W - 110 && fontSize > 30) {
    fontSize -= 2;
    ctx.font = `800 ${fontSize}px "Noto Sans Tamil", "Mukta Malar", sans-serif`;
  }
  ctx.fillText(tamilName, FRONT_W / 2, 896);

  // 3. Age & Blood Group (exact position right of colons)
  ctx.textAlign = 'left';
  ctx.fillStyle = '#111827';
  ctx.font = '800 36px "Plus Jakarta Sans", "Noto Sans Tamil", sans-serif';
  ctx.fillText(member.age ? String(member.age) : '—', 494, 974);
  ctx.fillText(member.bloodGroup || '—', 494, 1038);

  // 4. Wing Crimson Pill right of colon
  const wingLabel = member.selectedWingNameTa || member.selectedWingNameEn;
  let wingFontSize = 27;
  ctx.font = `700 ${wingFontSize}px "Noto Sans Tamil", sans-serif`;
  const maxPillW = 374;
  while (ctx.measureText(wingLabel).width + 44 > maxPillW && wingFontSize > 17) {
    wingFontSize -= 1;
    ctx.font = `700 ${wingFontSize}px "Noto Sans Tamil", sans-serif`;
  }
  const pillW = Math.min(maxPillW, Math.max(210, ctx.measureText(wingLabel).width + 48));
  const pillX = 486;
  const pillY = 1066;
  const pillH = 58;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 29);
  ctx.fillStyle = '#991B1B';
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.fillText(wingLabel, pillX + 24, pillY + pillH / 2 + 1);
  ctx.textBaseline = 'alphabetic';

  // 5. QR Code at bottom-left
  if (qrDataUrl) {
    const qrImg = await loadImage(qrDataUrl);
    if (qrImg) {
      ctx.drawImage(qrImg, 130, 1160, 170, 170);
    }
  }

  // 6. Member Reference Number inside yellow pill at bottom-right
  const refX = 442;
  const refY = 1228;
  const refW = 364;
  const refH = 72;
  drawRoundedRect(ctx, refX, refY, refW, refH, 36);
  ctx.fillStyle = '#FACC15';
  ctx.fill();

  ctx.fillStyle = '#450A0A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let refFont = 30;
  ctx.font = `800 ${refFont}px monospace`;
  while (ctx.measureText(member.referenceNumber).width > refW - 28 && refFont > 18) {
    refFont -= 1;
    ctx.font = `800 ${refFont}px monospace`;
  }
  ctx.fillText(member.referenceNumber, refX + refW / 2, refY + refH / 2 + 1);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  return canvas;
}

async function renderExactBackCanvas(): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = BACK_W;
  canvas.height = BACK_H;
  const ctx = canvas.getContext('2d')!;

  const backTemplate = await loadImage('/images/id-card-back-template.png');
  if (backTemplate) {
    ctx.drawImage(backTemplate, 0, 0, BACK_W, BACK_H);
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, BACK_W, BACK_H);
  }

  return canvas;
}

export function MemberIdCard({ member, compact = false }: MemberIdCardProps) {
  const { t } = useLanguage();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const tamilName = resolveTamilDisplayName(member);

  const verifyUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/verify?ref=${encodeURIComponent(member.referenceNumber)}`
      : `https://tvk-vellakovil.local/verify?ref=${encodeURIComponent(member.referenceNumber)}`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(verifyUrl, {
      width: 280,
      margin: 0,
      color: { dark: '#111827', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [verifyUrl]);

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      const [frontCanvas, backCanvas] = await Promise.all([
        renderExactFrontCanvas(member, qrDataUrl),
        renderExactBackCanvas(),
      ]);

      const frontData = frontCanvas.toDataURL('image/png');
      const backData = backCanvas.toDataURL('image/png');

      // A4 Landscape: 297mm x 210mm — place Front & Back side-by-side cleanly
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const cardW = 92;
      const cardH = (cardW * FRONT_H) / FRONT_W; // ~143.5mm
      const gap = 16;
      const startX = (297 - (cardW * 2 + gap)) / 2;
      const startY = (210 - cardH) / 2;

      doc.setFillColor(248, 250, 252);
      doc.rect(0, 0, 297, 210, 'F');

      doc.addImage(frontData, 'PNG', startX, startY, cardW, cardH);
      doc.addImage(backData, 'PNG', startX + cardW + gap, startY, cardW, cardH);

      const slug = member.referenceNumber.replace(/[^A-Z0-9-]/gi, '_');
      doc.save(`TVK-ID-Card-${slug}.pdf`);
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-tvkYellow-50 border border-tvkYellow-300 rounded-2xl p-3.5 text-left no-print">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-tvkRed-700 text-tvkYellow-300 flex items-center justify-center shrink-0">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <p className="text-xs font-extrabold text-tvkRed-950">
              {t(
                'உங்கள் ஒன்றிய அடையாள அட்டை தயாராக உள்ளது!',
                'Your Union ID Card is Ready!'
              )}
            </p>
            <p className="text-[11px] text-slate-600">
              {t(
                `பெயர்: ${tamilName} • அணி: ${member.selectedWingNameTa}`,
                `Name: ${tamilName} • Wing: ${member.selectedWingNameEn}`
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Exact Front & Back Preview Grid */}
      <div
        id="printable-id-cards"
        className={`grid grid-cols-1 ${compact ? 'lg:grid-cols-2' : 'md:grid-cols-2'} gap-5 justify-items-center`}
      >
        {/* FRONT CARD (Exact Design Template + Dynamic Overlay) */}
        <div className="relative w-full max-w-[330px] aspect-[908/1416] rounded-[20px] shadow-xl overflow-hidden select-none bg-white border border-slate-200">
          <img
            src="/images/id-card-front-template.png"
            alt="TVK ID Card Front"
            className="w-full h-full object-cover block"
          />

          {/* Passport Photo inside Yellow Rounded Box */}
          <div
            className="absolute overflow-hidden rounded-[12px] bg-slate-100 flex items-center justify-center"
            style={{
              left: '31.5%',
              top: '29.5%',
              width: '37.1%',
              height: '28.6%',
            }}
          >
            {member.photoFileUrl ? (
              <img
                src={member.photoFileUrl}
                alt={tamilName}
                className="w-full h-full object-cover"
              />
            ) : (
              <User size={40} className="text-slate-400" />
            )}
          </div>

          {/* Tamil Name */}
          <div
            className="absolute flex items-center justify-center px-2 text-center"
            style={{
              left: '6%',
              right: '6%',
              top: '59.2%',
              height: '5.5%',
            }}
          >
            <span className="font-tamil font-extrabold text-[#7F0000] text-sm sm:text-base leading-tight truncate">
              {tamilName}
            </span>
          </div>

          {/* Age */}
          <div
            className="absolute flex items-center"
            style={{ left: '54.2%', top: '65.7%', height: '3.6%' }}
          >
            <span className="font-bold text-slate-900 text-xs sm:text-sm">
              {member.age || '—'}
            </span>
          </div>

          {/* Blood Group */}
          <div
            className="absolute flex items-center"
            style={{ left: '54.2%', top: '70.3%', height: '3.6%' }}
          >
            <span className="font-bold text-slate-900 text-xs sm:text-sm">
              {member.bloodGroup || '—'}
            </span>
          </div>

          {/* Wing Pill */}
          <div
            className="absolute flex items-center"
            style={{ left: '53.3%', top: '75.0%', right: '5.5%', height: '4.2%' }}
          >
            <span className="px-2.5 py-0.5 rounded-full bg-[#991B1B] text-white font-tamil font-bold text-[10px] sm:text-[11px] leading-tight truncate max-w-full shadow-sm">
              {member.selectedWingNameTa}
            </span>
          </div>

          {/* QR Code */}
          <div
            className="absolute bg-white flex items-center justify-center"
            style={{ left: '14.3%', top: '81.8%', width: '18.8%', aspectRatio: '1 / 1' }}
          >
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="Member QR Code" className="w-full h-full object-contain" />
            ) : (
              <QrCode size={26} className="text-slate-400" />
            )}
          </div>

          {/* Member Number Yellow Pill */}
          <div
            className="absolute rounded-full bg-[#FACC15] flex items-center justify-center px-2 shadow-sm"
            style={{ left: '48.6%', top: '86.7%', width: '40.2%', height: '5.1%' }}
          >
            <span className="font-mono font-extrabold text-[#450A0A] text-[10px] sm:text-[11px] tracking-tight truncate">
              {member.referenceNumber}
            </span>
          </div>
        </div>

        {/* BACK CARD (Exact Design Template) */}
        <div className="relative w-full max-w-[330px] aspect-[912/1416] rounded-[20px] shadow-xl overflow-hidden select-none bg-white border border-slate-200">
          <img
            src="/images/id-card-back-template.png"
            alt="TVK ID Card Back"
            className="w-full h-full object-cover block"
          />
        </div>
      </div>

      {/* Single PDF Download Option + Print */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1 no-print">
        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={downloadingPdf}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs sm:text-sm shadow-md border border-tvkYellow-400 transition cursor-pointer btn-tvk disabled:opacity-60"
        >
          <FileDown size={16} />
          <span>
            {downloadingPdf
              ? t('PDF உருவாக்கப்படுகிறது...', 'Generating PDF...')
              : t('அடையாள அட்டை பதிவிறக்கு (PDF)', 'Download ID Card (PDF)')}
          </span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white hover:bg-softBg text-charcoal font-bold text-xs border border-borderGrey transition cursor-pointer btn-tvk"
        >
          <Printer size={14} />
          <span>{t('அச்சிடு', 'Print')}</span>
        </button>
      </div>
    </div>
  );
}
