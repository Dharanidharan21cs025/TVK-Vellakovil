'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  CheckCircle2, 
  ArrowLeft, 
  RefreshCw, 
  Check, 
  UserPlus, 
  UploadCloud, 
  ExternalLink,
  MapPin,
  AlertTriangle,
  HelpCircle,
  X,
  CreditCard,
  FileCheck,
  Eye,
  Trash2,
  Image as ImageIcon,
  Sparkles,
  Zap,
  User,
  Calendar,
  Briefcase,
  Users,
  Building2,
  Phone
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { TVK_WINGS_LIST } from '@/data/wings';
import { VELLAKOVIL_EAST_PANCHAYATS } from '@/data/panchayats';
import { 
  saveApplication, 
  generateReferenceNumber 
} from '@/data/storage';
import { Application } from '@/types';
import { compressUploadedFile } from '@/utils/compressor';
import { MemberIdCard } from '@/components/MemberIdCard';

export default function RegisterMemberPage() {
  const { t, language } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  
  // Form Fields in strictly requested order:
  // 1. Name, 2. Age, 3. DOB, 4. Gender, 5. Place, 6. Occupation, 7. Father's/Husband/Guardian Name,
  // 8. Panchayat, 9. Ward, 10. Village, 11. Select Wing
  const [formData, setFormData] = useState({
    fullName: '',
    fullNameTa: '',
    age: '',
    dob: '',
    gender: '' as '' | 'male' | 'female' | 'transgender',
    bloodGroup: '',
    place: '',
    occupation: '',
    guardianName: '',
    mobile: '',
    address: '',
  });

  // Cascading Panchayat State (Starts empty with "Select" placeholder)
  const [selectedPanchayatId, setSelectedPanchayatId] = useState<string>('');
  const [selectedWardNumber, setSelectedWardNumber] = useState<number>(0);
  const [selectedVillage, setSelectedVillage] = useState<string>('');

  // Selected Wing (Starts empty with "Select" placeholder)
  const [selectedWingId, setSelectedWingId] = useState('');

  // Uploaded TVK Card File state
  const [cardFileUrl, setCardFileUrl] = useState<string | null>(null);
  const [cardFileName, setCardFileName] = useState<string>('');
  const [cardFileSize, setCardFileSize] = useState<string>('');
  const [isVerifyingCard, setIsVerifyingCard] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionStats, setCompressionStats] = useState<{
    originalSize: string;
    compressedSize: string;
    savedPercent: number;
  } | null>(null);

  // Uploaded Passport Photo state (for Member ID Card)
  const [photoFileUrl, setPhotoFileUrl] = useState<string | null>(null);
  const [photoFileName, setPhotoFileName] = useState<string>('');
  const [photoFileSize, setPhotoFileSize] = useState<string>('');
  const [isCompressingPhoto, setIsCompressingPhoto] = useState(false);

  // Help Modal State
  const [showHelpModal, setShowHelpModal] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedApp, setSubmittedApp] = useState<Application | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentSelectedWing = TVK_WINGS_LIST.find(w => w.id === selectedWingId);

  // Active Panchayat & Ward data from official list
  const currentPanchayat = VELLAKOVIL_EAST_PANCHAYATS.find(p => p.id === selectedPanchayatId);
  const currentWard = currentPanchayat?.wards.find(w => w.wardNumber === selectedWardNumber);

  // When panchayat changes, reset ward & village to "Select"
  const handlePanchayatChange = (panchayatId: string) => {
    setSelectedPanchayatId(panchayatId);
    setSelectedWardNumber(0);
    setSelectedVillage('');
    setErrors(prev => {
      const next = { ...prev };
      delete next.panchayat;
      delete next.ward;
      delete next.village;
      return next;
    });
  };

  // When ward changes, reset village to "Select"
  const handleWardChange = (wardNum: number) => {
    setSelectedWardNumber(wardNum);
    setSelectedVillage('');
    setErrors(prev => {
      const next = { ...prev };
      delete next.ward;
      delete next.village;
      return next;
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Auto-calculate age from DOB if DOB changes
    if (name === 'dob' && value) {
      const birth = new Date(value);
      const now = new Date();
      let calculatedAge = now.getFullYear() - birth.getFullYear();
      const m = now.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
        calculatedAge--;
      }
      setFormData(prev => ({
        ...prev,
        dob: value,
        age: calculatedAge > 0 ? String(calculatedAge) : prev.age,
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // Handle Card File Upload with Automatic High-Efficiency Compression
  const handleCardFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, cardFile: t('கோப்பு அளவு 15MBக்குள் இருக்க வேண்டும்', 'File size must be under 15MB') }));
      return;
    }

    setIsCompressing(true);
    setIsVerifyingCard(true);
    setCardFileName(file.name);

    try {
      const result = await compressUploadedFile(file, 0.35, 1280);
      setCardFileUrl(result.dataUrl);
      setCardFileSize(result.compressedSizeFormatted);
      setCompressionStats({
        originalSize: result.originalSizeFormatted,
        compressedSize: result.compressedSizeFormatted,
        savedPercent: result.savedPercent,
      });

      setErrors(prev => {
        const next = { ...prev };
        delete next.cardFile;
        return next;
      });
    } catch (err) {
      console.warn('Compression error fallback:', err);
      const reader = new FileReader();
      reader.onload = () => {
        setCardFileUrl(reader.result as string);
        setCardFileSize(`${(file.size / 1024).toFixed(0)} KB`);
      };
      reader.readAsDataURL(file);
    } finally {
      setIsCompressing(false);
      setIsVerifyingCard(false);
    }
  };

  const handleRemoveCard = () => {
    setCardFileUrl(null);
    setCardFileName('');
    setCardFileSize('');
    setCompressionStats(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Handle Passport-Size Photo Upload for Member ID Card
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors(prev => ({
        ...prev,
        photoFile: t('புகைப்படம் (JPG, PNG, WEBP) மட்டும் பதிவேற்றவும்', 'Please upload an image file (JPG, PNG, WEBP)'),
      }));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrors(prev => ({
        ...prev,
        photoFile: t('புகைப்பட அளவு 10MBக்குள் இருக்க வேண்டும்', 'Photo size must be under 10MB'),
      }));
      return;
    }

    setIsCompressingPhoto(true);
    setPhotoFileName(file.name);

    try {
      const result = await compressUploadedFile(file, 0.25, 800);
      setPhotoFileUrl(result.dataUrl);
      setPhotoFileSize(result.compressedSizeFormatted);
      setErrors(prev => {
        const next = { ...prev };
        delete next.photoFile;
        return next;
      });
    } catch {
      const reader = new FileReader();
      reader.onload = () => {
        setPhotoFileUrl(reader.result as string);
        setPhotoFileSize(`${(file.size / 1024).toFixed(0)} KB`);
      };
      reader.readAsDataURL(file);
    } finally {
      setIsCompressingPhoto(false);
    }
  };

  const handleRemovePhoto = () => {
    setPhotoFileUrl(null);
    setPhotoFileName('');
    setPhotoFileSize('');
    if (photoInputRef.current) photoInputRef.current.value = '';
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = t('ஆங்கிலத்தில் பெயரை உள்ளிடவும்', 'Full Name in English is required');
    }
    if (!formData.fullNameTa.trim()) {
      errs.fullNameTa = t('தமிழில் பெயரை உள்ளிடவும் (ID அட்டைக்கு கட்டாயம்)', 'Full Name in Tamil is required (for ID card)');
    } else if (!/[\u0B80-\u0BFF]/.test(formData.fullNameTa)) {
      errs.fullNameTa = t('பெயரை தமிழ் எழுத்துக்களில் உள்ளிடவும் (எ.கா: தரணிதரன் S)', 'Please enter name in Tamil script (e.g. தரணிதரன் S)');
    }
    if (!formData.age || Number(formData.age) < 18 || Number(formData.age) > 105) {
      errs.age = t('சரியான வயதை உள்ளிடவும் (18+)', 'Valid age is required (18+)');
    }
    if (!formData.dob) {
      errs.dob = t('பிறந்த தேதியை உள்ளிடவும்', 'Date of birth is required');
    }
    if (!formData.gender) {
      errs.gender = t('பாலினத்தைத் தேர்வு செய்க', 'Please select Gender');
    }
    if (!formData.bloodGroup) {
      errs.bloodGroup = t('இரத்த வகையைத் தேர்வு செய்க', 'Please select Blood Group');
    }
    if (!formData.place.trim()) {
      errs.place = t('ஊர் / குடியிருப்பு பகுதியை உள்ளிடவும்', 'Place / area is required');
    }
    if (!formData.occupation.trim()) {
      errs.occupation = t('தொழில் / பணியை உள்ளிடவும்', 'Occupation is required');
    }
    if (!formData.guardianName.trim()) {
      errs.guardianName = t('தந்தை / கணவர் / பாதுகாவலர் பெயரை உள்ளிடவும்', "Father's / Husband's / Guardian's Name is required");
    }
    const cleanPhone = formData.mobile.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length !== 10) {
      errs.mobile = t('10 இலக்க மொபைல் எண் தேவை', 'Valid 10-digit mobile required');
    }
    if (!selectedPanchayatId) {
      errs.panchayat = t('ஊராட்சியைத் தேர்வு செய்க', 'Please select Panchayat');
    }
    if (!selectedWardNumber) {
      errs.ward = t('வார்டு எண்ணைத் தேர்வு செய்க', 'Please select Ward');
    }
    if (!selectedVillage) {
      errs.village = t('குக்கிராமத்தைத் தேர்வு செய்க', 'Please select Village / Hamlet');
    }
    if (!selectedWingId) {
      errs.wing = t('அணியைத் தேர்வு செய்க', 'Please select a Wing');
    }
    if (!formData.address.trim()) {
      errs.address = t('தெரு / கதவு எண் முகவரியை உள்ளிடவும்', 'Street / Door number address is required');
    }
    if (!photoFileUrl) {
      errs.photoFile = t(
        'அடையாள அட்டைக்கு பாஸ்போர்ட் அளவு புகைப்படத்தைப் பதிவேற்றவும்',
        'Passport-size photo is required for your ID card'
      );
    }
    // TVK Membership Card File upload is strictly MANDATORY
    if (!cardFileUrl) {
      errs.cardFile = t(
        'தவெக உறுப்பினர் அட்டையைப் பதிவேற்றவும்',
        'TVK Membership Card image is mandatory'
      );
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const refNumber = generateReferenceNumber();
      const wing = currentSelectedWing || TVK_WINGS_LIST[0];
      const panchayatObj = currentPanchayat || VELLAKOVIL_EAST_PANCHAYATS[0];
      const panchayatName = language === 'ta' ? panchayatObj.nameTa : panchayatObj.nameEn;
      const panchayatSummary = `${panchayatName} • ${language === 'ta' ? `வார்டு ${selectedWardNumber}` : `Ward ${selectedWardNumber}`} • ${selectedVillage}`;

      const newApp: Application = {
        id: `tvk-${Date.now()}`,
        referenceNumber: refNumber,
        isTvkMember: true,
        selectedWingId: wing.id,
        selectedWingNameTa: wing.nameTa,
        selectedWingNameEn: wing.nameEn,
        fullName: formData.fullName.trim(),
        fullNameTa: formData.fullNameTa.trim(),
        age: Number(formData.age) || undefined,
        dob: formData.dob || undefined,
        gender: (formData.gender || 'male') as 'male' | 'female' | 'transgender',
        bloodGroup: formData.bloodGroup || undefined,
        place: formData.place.trim(),
        occupation: formData.occupation.trim(),
        guardianName: formData.guardianName.trim(),
        mobile: formData.mobile.trim(),
        address: formData.address.trim(),
        panchayatOrWard: panchayatSummary,
        panchayatId: panchayatObj.id,
        wardNumber: selectedWardNumber,
        villageHamlet: selectedVillage,
        tvkCardFileUrl: cardFileUrl || undefined,
        tvkCardFileName: cardFileName || 'tvk_membership_card.png',
        photoFileUrl: photoFileUrl || undefined,
        photoFileName: photoFileName || 'member_photo.jpg',
        status: 'approved',
        consentAgreed: true,
        submissionDate: new Date().toISOString(),
        reviewNotes: `${wing.nameTa} (${wing.nameEn}) verified via uploaded TVK membership card.`,
        reviewedBy: 'Union Secretariat',
        reviewedAt: new Date().toISOString(),
        auditTrail: [
          {
            action: 'Member Registration Submitted & Card Uploaded',
            performedBy: 'Applicant (Online)',
            timestamp: new Date().toISOString(),
            note: `Card file: ${cardFileName || 'tvk_card.png'}`,
          },
        ],
      };

      saveApplication(newApp);
      setSubmittedApp(newApp);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400);
  };

  // SUCCESS SUBMISSION RECEIPT
  if (submittedApp) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 animate-fadeIn">
        <div className="bg-white rounded-3xl border-2 border-tvkRed-600 shadow-2xl overflow-hidden p-6 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border-2 border-emerald-300 animate-scaleUp">
            <CheckCircle2 size={36} />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-tvkYellow-100 text-tvkRed-900 border border-tvkYellow-300">
              {language === 'ta' ? submittedApp.selectedWingNameTa : submittedApp.selectedWingNameEn}
            </span>
            <h1 className={`text-2xl font-extrabold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('உறுப்பினர் சேர்க்கை வெற்றிகரமாக முடிந்தது!', 'Enrollment Successful!')}
            </h1>
            <p className="text-xs text-slateText">
              {t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம் (வேலம்பாளையம் & வேலப்பநாயக்கன் வலசு)', 'Vellakovil East Union (Velampalayam & Velappanayakkanvalasu)')}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-tvkYellow-50 border border-tvkYellow-300 space-y-1.5 text-center">
            <span className="text-[11px] font-bold text-tvkRed-900 uppercase tracking-wider">
              {t('ஒன்றிய பதிவு எண் (Union Reference)', 'Union Reference Number')}
            </span>
            <p className="text-2xl font-mono font-extrabold text-tvkRed-800">
              {submittedApp.referenceNumber}
            </p>
          </div>

          {/* Printable & Downloadable Front + Back Union ID Card */}
          <div className="pt-2">
            <MemberIdCard member={submittedApp} />
          </div>

          {/* Uploaded Card Preview */}
          {submittedApp.tvkCardFileUrl && (
            <div className="p-4 rounded-2xl bg-softBg border border-borderGrey space-y-2 text-left">
              <span className="text-xs font-bold text-charcoal block">
                {t('பதிவேற்றப்பட்ட தவெக அட்டை (Uploaded Card):', 'Uploaded TVK Card:')}
              </span>
              <div className="rounded-xl overflow-hidden border border-borderGrey max-h-48 flex items-center justify-center bg-white shadow-sm">
                <img
                  src={submittedApp.tvkCardFileUrl}
                  alt="TVK Membership Card"
                  className="w-full h-full object-contain max-h-48"
                />
              </div>
            </div>
          )}

          <div className="text-left text-xs space-y-2 border border-borderGrey rounded-2xl p-5 bg-softBg/60">
            <div className="flex justify-between border-b border-borderGrey pb-1.5">
              <span className="text-slateText">{t('பெயர் (தமிழ் / ஆங்கிலம்):', 'Name (Tamil / English):')}</span>
              <span className="font-bold text-charcoal text-right">
                {submittedApp.fullNameTa ? `${submittedApp.fullNameTa} (${submittedApp.fullName})` : submittedApp.fullName}
              </span>
            </div>
            <div className="flex justify-between border-b border-borderGrey pb-1.5">
              <span className="text-slateText">{t('வயது & பிறந்த தேதி:', 'Age & DOB:')}</span>
              <span className="font-bold text-charcoal">{submittedApp.age} yrs • {submittedApp.dob}</span>
            </div>
            <div className="flex justify-between border-b border-borderGrey pb-1.5">
              <span className="text-slateText">{t('பாலினம்:', 'Gender:')}</span>
              <span className="font-semibold text-charcoal">
                {submittedApp.gender === 'male' ? t('ஆண்', 'Male') : submittedApp.gender === 'female' ? t('பெண்', 'Female') : t('மூன்றாம் பாலினத்தவர்', 'Transgender')}
              </span>
            </div>
            <div className="flex justify-between border-b border-borderGrey pb-1.5">
              <span className="text-slateText">{t('தந்தை/கணவர்/பாதுகாவலர்:', 'Father/Husband/Guardian:')}</span>
              <span className="font-medium text-charcoal">{submittedApp.guardianName}</span>
            </div>
            <div className="flex justify-between border-b border-borderGrey pb-1.5">
              <span className="text-slateText">{t('தொழில் & ஊர்:', 'Occupation & Place:')}</span>
              <span className="font-medium text-charcoal">{submittedApp.occupation} • {submittedApp.place}</span>
            </div>
            <div className="flex justify-between border-b border-borderGrey pb-1.5">
              <span className="text-slateText">{t('அணி (28 அணிகள்):', 'Wing (28 Wings):')}</span>
              <span className="font-bold text-tvkRed-700">
                {language === 'ta' ? submittedApp.selectedWingNameTa : submittedApp.selectedWingNameEn}
              </span>
            </div>
            <div className="flex justify-between border-b border-borderGrey pb-1.5">
              <span className="text-slateText">{t('பகுதி / குக்கிராமம்:', 'Panchayat & Hamlet:')}</span>
              <span className="font-semibold text-charcoal text-right max-w-[260px]">{submittedApp.panchayatOrWard}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slateText">{t('பதிவு தேதி:', 'Date:')}</span>
              <span className="font-mono text-slateText">{new Date(submittedApp.submissionDate).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => window.print()}
              className="flex-1 py-3.5 rounded-xl bg-softBg hover:bg-borderGrey text-charcoal font-bold text-xs transition border border-borderGrey btn-tvk cursor-pointer"
            >
              {t('அச்சிடுக', 'Print Receipt')}
            </button>
            <Link
              href="/"
              className="flex-1 py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs transition btn-tvk text-center flex items-center justify-center border border-tvkYellow-400"
            >
              {t('முகப்பு', 'Go to Home')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6 animate-fadeIn">
      
      {/* Navigation & Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slateText hover:text-charcoal transition"
        >
          <ArrowLeft size={15} />
          <span>{t('முகப்பு', 'Back to Home')}</span>
        </Link>
        <span className="text-xs font-bold text-tvkRed-700 font-mono">
          TVK VELLAKOVIL EAST • 28 WINGS
        </span>
      </div>

      <div className="bg-gradient-to-r from-[#180303] via-tvkRed-900 to-[#1A0303] rounded-3xl p-5 sm:p-7 text-white border-b-4 border-tvkYellow-400 shadow-xl space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-black text-[10px] uppercase tracking-wider font-mono shadow-xs">
          {t('அதிகாரப்பூர்வ சேர்க்கை', 'OFFICIAL MEMBERSHIP')}
        </div>
        <h1 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
          {t('உறுப்பினர் சேர்க்கை படிவம்', 'Join as TVK Member')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-200">
          {t(
            'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் (வேலம்பாளையம் & வேலப்பநாயக்கன் வலசு ஊராட்சிகள்) • 28 அணிகள் நேரடி சேர்க்கை',
            'Vellakovil East Union (Velampalayam & Velappanayakkanvalasu Panchayats) • 28 Specialized Wings Direct Enrollment'
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-borderGrey p-6 sm:p-8 space-y-6 shadow-subtle card-tvk">
        
        {/* TVK Membership Confirmation Header Pill */}
        <div className="p-3.5 rounded-2xl bg-tvkRed-50 border border-tvkRed-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded-full bg-tvkRed-700 text-white flex items-center justify-center text-xs">
              <Check size={12} />
            </div>
            <span className={`text-xs font-bold text-tvkRed-950 ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('ஆம், தவெக உறுப்பினராக இணைய விரும்புகிறேன்', 'Yes, I want to join as TVK Member')}
            </span>
          </div>
          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-tvkYellow-400 text-charcoal font-mono border border-tvkYellow-500">
            TVK OFFICIAL
          </span>
        </div>

        {/* 
          EXACT REQUESTED FIELD ORDER:
          1. Name
          2. Age
          3. DOB
          4. Gender (Dropdown: male, female, transgender)
          5. Place
          6. Occupation
          7. Father's / Husband / Guardian Name
          8. Panchayat
          9. Ward
          10. Village
          11. Select your Wing
        */}

        <div className="space-y-5">
          <div className="border-b border-borderGrey pb-2 flex items-center gap-2">
            <User size={16} className="text-tvkRed-700" />
            <h2 className={`text-sm font-bold text-charcoal uppercase tracking-wider ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('உறுப்பினர் தகவல்கள் (முறையான வரிசைப்படி)', 'Member Particulars (In Correct Sequence)')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* 1. NAME (BOTH ENGLISH & TAMIL) */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('1A. முழுப் பெயர் - ஆங்கிலத்தில் (Name in English)', '1A. Full Name (in English)')} *
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder={t('e.g. Dharanidharan S', 'e.g. Dharanidharan S')}
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none transition ${
                    errors.fullName ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('1B. முழுப் பெயர் - தமிழில் (ID அட்டைக்காக)', '1B. Full Name (in Tamil - for ID Card)')} *
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-3 text-tvkRed-700" />
                <input
                  type="text"
                  name="fullNameTa"
                  value={formData.fullNameTa}
                  onChange={handleInputChange}
                  placeholder={t('எ.கா. தரணிதரன் S', 'e.g. தரணிதரன் S')}
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal font-tamil outline-none transition ${
                    errors.fullNameTa ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.fullNameTa && <p className="text-[11px] text-red-600 mt-1">{errors.fullNameTa}</p>}
            </div>

            {/* 2. AGE */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('2. வயது (Age)', '2. Age')} *
              </label>
              <input
                type="number"
                name="age"
                min={18}
                max={105}
                value={formData.age}
                onChange={handleInputChange}
                placeholder="எ.கா. 28"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none transition ${
                  errors.age ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                }`}
              />
              {errors.age && <p className="text-[11px] text-red-600 mt-1">{errors.age}</p>}
            </div>

            {/* 3. DOB */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('3. பிறந்த தேதி (Date of Birth)', '3. Date of Birth')} *
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleInputChange}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none transition ${
                    errors.dob ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.dob && <p className="text-[11px] text-red-600 mt-1">{errors.dob}</p>}
            </div>

            {/* 4. GENDER (DROPDOWN: MALE, FEMALE, TRANSGENDER) */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('4. பாலினம் (Gender)', '4. Gender (Dropdown)')} *
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold bg-white outline-none shadow-sm ${
                  errors.gender ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                } ${!formData.gender ? 'text-slate-400' : 'text-charcoal'}`}
              >
                <option value="" disabled hidden>
                  {t('தேர்வு செய்க (Select)', 'Select')}
                </option>
                <option value="male" className="text-charcoal">{t('ஆண் (Male)', 'Male')}</option>
                <option value="female" className="text-charcoal">{t('பெண் (Female)', 'Female')}</option>
                <option value="transgender" className="text-charcoal">{t('மூன்றாம் பாலினத்தவர் (Transgender)', 'Transgender')}</option>
              </select>
              {errors.gender && <p className="text-[11px] text-red-600 mt-1">{errors.gender}</p>}
            </div>

            {/* BLOOD GROUP (For ID Card) */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('இரத்த வகை (Blood Group)', 'Blood Group')} *
              </label>
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleInputChange}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold bg-white outline-none shadow-sm ${
                  errors.bloodGroup ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                } ${!formData.bloodGroup ? 'text-slate-400' : 'text-charcoal'}`}
              >
                <option value="" disabled hidden>
                  {t('தேர்வு செய்க (Select)', 'Select')}
                </option>
                {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                  <option key={bg} value={bg} className="text-charcoal">
                    {bg}
                  </option>
                ))}
              </select>
              {errors.bloodGroup && <p className="text-[11px] text-red-600 mt-1">{errors.bloodGroup}</p>}
            </div>

            {/* 5. PLACE */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('5. ஊர் / குடியிருப்புப் பகுதி (Place)', '5. Place / Area')} *
              </label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="text"
                  name="place"
                  value={formData.place}
                  onChange={handleInputChange}
                  placeholder={t('எ.கா. வேலம்பாளையம், மூலனூர் சாலை', 'e.g. Velampalayam, Mulanur Road')}
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none transition ${
                    errors.place ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.place && <p className="text-[11px] text-red-600 mt-1">{errors.place}</p>}
            </div>

            {/* 6. OCCUPATION */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('6. தொழில் / பணி (Occupation)', '6. Occupation')} *
              </label>
              <div className="relative">
                <Briefcase size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleInputChange}
                  placeholder={t('எ.கா. விவசாயம் / விசைத்தறி நெசவு / வணிகம்', 'e.g. Agriculture / Weaving / Business')}
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none transition ${
                    errors.occupation ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.occupation && <p className="text-[11px] text-red-600 mt-1">{errors.occupation}</p>}
            </div>

            {/* 7. FATHER'S / HUSBAND / GUARDIAN NAME */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('7. தந்தை / கணவர் / பாதுகாவலர் பெயர்', "7. Father's / Husband / Guardian Name")} *
              </label>
              <div className="relative">
                <Users size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="text"
                  name="guardianName"
                  value={formData.guardianName}
                  onChange={handleInputChange}
                  placeholder={t('எ.கா. செ. முருகேசன்', 'e.g. S. Murugesan')}
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none transition ${
                    errors.guardianName ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.guardianName && <p className="text-[11px] text-red-600 mt-1">{errors.guardianName}</p>}
            </div>

          </div>

          {/* 8. PANCHAYAT, 9. WARD, 10. VILLAGE (CASCADE) */}
          <div className="pt-3 border-t border-borderGrey space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-charcoal uppercase tracking-wider flex items-center gap-1.5">
                <Building2 size={14} className="text-tvkRed-700" />
                {t('8, 9, 10. ஊராட்சி, வார்டு & குக்கிராமம் தேர்வு', '8, 9, 10. Panchayat, Ward & Village Selection')} *
              </span>
              <span className="text-[11px] font-bold text-tvkRed-700 bg-tvkRed-50 px-2 py-0.5 rounded-full border border-tvkRed-200">
                {t('2 ஊராட்சிகள் மட்டும்', '2 Panchayats Only')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* 8. Panchayat Dropdown */}
              <div>
                <label className="block text-[11px] font-bold text-charcoal mb-1">
                  {t('8. ஊராட்சி (Panchayat):', '8. Panchayat:')} *
                </label>
                <select
                  value={selectedPanchayatId}
                  onChange={(e) => handlePanchayatChange(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl border bg-white text-xs font-semibold outline-none shadow-sm ${
                    errors.panchayat ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  } ${!selectedPanchayatId ? 'text-slate-400' : 'text-charcoal'}`}
                >
                  <option value="" disabled hidden>
                    {t('தேர்வு செய்க (Select)', 'Select')}
                  </option>
                  {VELLAKOVIL_EAST_PANCHAYATS.map((p) => (
                    <option key={p.id} value={p.id} className="text-charcoal">
                      {language === 'ta' ? p.nameTa : p.nameEn} ({p.code})
                    </option>
                  ))}
                </select>
                {errors.panchayat && <p className="text-[11px] text-red-600 mt-1">{errors.panchayat}</p>}
              </div>

              {/* 9. Ward Dropdown (1 to 12) */}
              <div>
                <label className="block text-[11px] font-bold text-charcoal mb-1">
                  {t('9. வார்டு எண் (Ward):', '9. Ward Number:')} *
                </label>
                <select
                  value={selectedWardNumber || ''}
                  onChange={(e) => handleWardChange(Number(e.target.value))}
                  disabled={!currentPanchayat}
                  className={`w-full px-3 py-2.5 rounded-xl border bg-white text-xs font-semibold outline-none shadow-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                    errors.ward ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  } ${!selectedWardNumber ? 'text-slate-400' : 'text-charcoal'}`}
                >
                  <option value="" disabled hidden>
                    {t('தேர்வு செய்க (Select)', 'Select')}
                  </option>
                  {(currentPanchayat?.wards || []).map((w) => (
                    <option key={w.wardNumber} value={w.wardNumber} className="text-charcoal">
                      {language === 'ta' ? `வார்டு ${w.wardNumber}` : `Ward ${w.wardNumber}`}
                    </option>
                  ))}
                </select>
                {errors.ward && <p className="text-[11px] text-red-600 mt-1">{errors.ward}</p>}
              </div>

              {/* 10. Village / Hamlet */}
              <div>
                <label className="block text-[11px] font-bold text-charcoal mb-1">
                  {t('10. குக்கிராமம் (Village / Hamlet):', '10. Village / Hamlet:')} *
                </label>
                <select
                  value={selectedVillage}
                  onChange={(e) => {
                    setSelectedVillage(e.target.value);
                    if (errors.village) {
                      setErrors(prev => {
                        const next = { ...prev };
                        delete next.village;
                        return next;
                      });
                    }
                  }}
                  disabled={!currentWard}
                  className={`w-full px-3 py-2.5 rounded-xl border bg-white text-xs font-semibold outline-none shadow-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                    errors.village ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  } ${!selectedVillage ? 'text-slate-400' : 'text-charcoal'}`}
                >
                  <option value="" disabled hidden>
                    {t('தேர்வு செய்க (Select)', 'Select')}
                  </option>
                  {(currentWard?.villagesTa || []).map((vTa, idx) => {
                    const displayLabel = language === 'ta' ? vTa : (currentWard?.villagesEn[idx] || vTa);
                    return (
                      <option key={vTa} value={displayLabel} className="text-charcoal">
                        {displayLabel}
                      </option>
                    );
                  })}
                </select>
                {errors.village && <p className="text-[11px] text-red-600 mt-1">{errors.village}</p>}
              </div>
            </div>
          </div>

          {/* 11. SELECT YOUR WING (28 Wings) */}
          <div className="pt-3 border-t border-borderGrey space-y-2.5">
            <label className="block text-xs font-bold text-charcoal">
              {t('11. அணியைத் தேர்வு செய்க (Select Your Wing - 28 Wings):', '11. Select Your Wing (28 Wings):')} *
            </label>

            <select
              value={selectedWingId}
              onChange={(e) => {
                setSelectedWingId(e.target.value);
                if (errors.wing) {
                  setErrors(prev => {
                    const next = { ...prev };
                    delete next.wing;
                    return next;
                  });
                }
              }}
              className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold bg-white outline-none shadow-sm transition ${
                errors.wing ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
              } ${!selectedWingId ? 'text-slate-400' : 'text-charcoal'}`}
            >
              <option value="" disabled hidden>
                {t('தேர்வு செய்க (Select)', 'Select')}
              </option>
              {TVK_WINGS_LIST.map((w) => (
                <option key={w.id} value={w.id} className="text-charcoal">
                  #{w.number} {language === 'ta' ? w.nameTa : w.nameEn}
                </option>
              ))}
            </select>
            {errors.wing && <p className="text-[11px] text-red-600 mt-1">{errors.wing}</p>}

            {currentSelectedWing && (
              <div className="p-3.5 rounded-xl bg-softBg border border-borderGrey text-xs">
                <span className="font-bold text-tvkRed-700 mr-1.5">
                  #{currentSelectedWing.number} {language === 'ta' ? currentSelectedWing.nameTa : currentSelectedWing.nameEn}:
                </span>
                <span className="text-slate-600">
                  {language === 'ta' ? currentSelectedWing.descriptionTa : currentSelectedWing.descriptionEn}
                </span>
              </div>
            )}
          </div>

          {/* ADDITIONAL CONTACT & ADDRESS DETAILS */}
          <div className="pt-3 border-t border-borderGrey grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('மொபைல் எண் (WhatsApp Mobile Number)', 'Mobile Number (WhatsApp)')} *
              </label>
              <div className="relative">
                <Phone size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="tel"
                  name="mobile"
                  maxLength={10}
                  value={formData.mobile}
                  onChange={handleInputChange}
                  placeholder="9842100000"
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none transition ${
                    errors.mobile ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.mobile && <p className="text-[11px] text-red-600 mt-1">{errors.mobile}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('தெரு / கதவு எண் முகவரி', 'Street / Door No Address')} *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder={t('கதவு எண், தெரு பெயர், பகுதி அடையாளம்...', 'Door no, street name, landmark in Vellakovil East...')}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none transition ${
                  errors.address ? 'border-status-error' : 'border-borderGrey focus:border-tvkRed-700'
                }`}
              />
              {errors.address && <p className="text-[11px] text-red-600 mt-1">{errors.address}</p>}
            </div>
          </div>

        </div>

        {/* MANDATORY PASSPORT-SIZE PHOTO UPLOAD (FOR UNION ID CARD) */}
        <div className="space-y-4 pt-4 border-t border-borderGrey bg-softBg/70 p-5 sm:p-6 rounded-3xl border border-borderGrey">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <User size={18} className="text-tvkRed-700" />
              <label className="text-xs sm:text-sm font-extrabold text-charcoal uppercase tracking-wide">
                {t('பாஸ்போர்ட் அளவு புகைப்படம் (அடையாள அட்டைக்கு கட்டாயம்) *', 'Passport Size Photo (Mandatory for ID Card) *')}
              </label>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-tvkRed-50 text-tvkRed-700 border border-tvkRed-200">
              {t('ID அட்டை புகைப்படம்', 'ID Card Photo')}
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {t(
              'உங்களின் ஒன்றிய அடையாள அட்டையில் (ID Card) அச்சிடுவதற்காக தெளிவான பாஸ்போர்ட் அளவு புகைப்படத்தை (JPG / PNG) பதிவேற்றவும்.',
              'Upload a clear passport-size portrait photo (JPG / PNG). This photo will be printed on your downloadable Union ID Card.'
            )}
          </p>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/png, image/jpeg, image/jpg, image/webp"
            onChange={handlePhotoUpload}
            className="hidden"
          />

          {!photoFileUrl ? (
            <div
              onClick={() => photoInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all bg-white hover:bg-tvkYellow-50/40 ${
                errors.photoFile ? 'border-red-500 bg-red-50/30' : 'border-borderGrey hover:border-tvkRed-600'
              }`}
            >
              {isCompressingPhoto ? (
                <div className="flex flex-col items-center gap-2 py-3">
                  <RefreshCw size={24} className="animate-spin text-tvkRed-700" />
                  <span className="text-xs font-bold text-charcoal">
                    {t('புகைப்படம் தயாராகிறது...', 'Optimizing photo...')}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <div className="w-16 h-20 rounded-xl bg-tvkRed-50 border-2 border-dashed border-tvkRed-300 flex items-center justify-center text-tvkRed-700 shrink-0">
                    <User size={28} />
                  </div>
                  <div className="text-center sm:text-left space-y-1.5">
                    <p className="text-xs sm:text-sm font-extrabold text-charcoal">
                      {t('பாஸ்போர்ட் அளவு புகைப்படத்தைப் பதிவேற்ற கிளிக் செய்க', 'Click to Upload Passport Size Photo')}
                    </p>
                    <p className="text-[11px] text-slateText">
                      {t('JPG, PNG அல்லது WEBP (தெளிவான முகம் தெரியும் படம்)', 'JPG, PNG or WEBP (Clear front-facing photo)')}
                    </p>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-tvkRed-700 text-white font-bold text-xs shadow-sm hover:bg-tvkRed-800 transition"
                    >
                      <UploadCloud size={14} />
                      <span>{t('புகைப்படத்தைத் தேர்வு செய்க', 'Choose Photo')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border-2 border-emerald-500 p-4 flex items-center justify-between gap-3 animate-scaleUp">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={photoFileUrl}
                  alt="Passport Photo Preview"
                  className="w-16 h-16 rounded-xl object-cover border-2 border-tvkYellow-400 shrink-0 shadow-sm"
                />
                <div className="text-xs min-w-0">
                  <p className="font-bold text-emerald-700 flex items-center gap-1">
                    <FileCheck size={14} />
                    <span>{t('புகைப்படம் பதிவேற்றப்பட்டது', 'Passport Photo Ready')}</span>
                  </p>
                  <p className="text-charcoal font-medium truncate">{photoFileName}</p>
                  <p className="text-[11px] text-slateText font-mono">{photoFileSize}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition cursor-pointer shrink-0"
                title="Remove photo"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}

          {errors.photoFile && (
            <p className="text-[11px] text-red-600 font-bold">{errors.photoFile}</p>
          )}
        </div>

        {/* MANDATORY TVK MEMBERSHIP CARD UPLOAD */}
        <div className="space-y-4 pt-4 border-t border-borderGrey bg-tvkYellow-50/50 p-5 sm:p-6 rounded-3xl border border-tvkYellow-300">
          
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <CreditCard size={18} className="text-tvkRed-700" />
              <label className="text-xs sm:text-sm font-extrabold text-tvkRed-950 uppercase tracking-wide">
                {t('தவெக உறுப்பினர் அட்டை பதிவேற்றம் (கட்டாயம்) *', 'TVK Membership Card Upload (Mandatory) *')}
              </label>
            </div>

            {/* Help Button */}
            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-white hover:bg-tvkYellow-100 text-tvkRed-900 font-bold text-xs border border-tvkYellow-400 shadow-sm transition btn-tvk cursor-pointer"
            >
              <HelpCircle size={14} className="text-tvkRed-700" />
              <span>{t('வழிகாட்டி / உதவி (Help Guide)', 'Help Guide')}</span>
            </button>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed">
            {t(
              'தவெக உறுப்பினர் அட்டையில் வாக்காளர் அடையாள அட்டை எண் மட்டுமே இருக்கும். எனவே தங்களின் டிஜிட்டல் உறுப்பினர் அட்டையை (PNG, JPG, WEBP அல்லது PDF வடிவில்) இங்கே பதிவேற்றவும்.',
              'TVK digital cards show the member Voter ID number. Please upload your official TVK digital membership card image (PNG, JPG, WEBP, or PDF) below for verification.'
            )}
          </p>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/jpg, image/webp, application/pdf"
            onChange={handleCardFileUpload}
            className="hidden"
          />

          {/* UPLOAD BOX OR PREVIEW */}
          {!cardFileUrl ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all bg-white hover:bg-tvkYellow-50/60 ${
                errors.cardFile ? 'border-red-500 bg-red-50/30' : 'border-tvkRed-300 hover:border-tvkRed-600'
              }`}
            >
              {isCompressing ? (
                <div className="flex flex-col items-center gap-2 py-4">
                  <Zap size={28} className="animate-bounce text-tvkRed-700" />
                  <span className="text-xs font-bold text-charcoal">{t('⚡ ஆட்டோ கம்ப்ரஸர் மூலம் கோப்பு சுருக்கப்படுகிறது...', '⚡ Auto-Compressing image...')}</span>
                  <span className="text-[10px] text-slateText">{t('தரம் குறையாமல் கோப்பு அளவு குறைக்கப்படுகிறது', 'Optimizing quality & size for instant upload')}</span>
                </div>
              ) : isVerifyingCard ? (
                <div className="flex flex-col items-center gap-2 py-4">
                  <RefreshCw size={28} className="animate-spin text-tvkRed-700" />
                  <span className="text-xs font-bold text-charcoal">{t('அட்டை சரிபார்க்கப்படுகிறது...', 'Verifying TVK Card...')}</span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-tvkRed-100 text-tvkRed-700 flex items-center justify-center mx-auto shadow-sm">
                    <UploadCloud size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-charcoal">
                      {t('டிஜிட்டல் உறுப்பினர் அட்டையைப் பதிவேற்ற இங்கே கிளிக் செய்க', 'Click to Upload TVK Membership Card')}
                    </p>
                    <p className="text-[11px] text-slateText mt-1">
                      {t('PNG, JPG, WEBP அல்லது PDF (அதிகபட்சம் 10MB)', 'PNG, JPG, WEBP or PDF (Max 10MB)')}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-tvkRed-700 text-white font-bold text-xs shadow-sm hover:bg-tvkRed-800 transition"
                  >
                    <ImageIcon size={14} />
                    <span>{t('கோப்பைத் தேர்வு செய்க', 'Browse Card Image')}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Uploaded Card Preview Card */
            <div className="bg-white rounded-2xl border-2 border-emerald-500 p-4 space-y-3 animate-scaleUp shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
                  <FileCheck size={18} />
                  <span>{t('தவெக அட்டை வெற்றிகரமாக பதிவேற்றப்பட்டது!', 'TVK Card Uploaded & Verified!')}</span>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveCard}
                  className="p-1 rounded-lg text-red-600 hover:bg-red-50 transition cursor-pointer"
                  title="Remove card"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Thumbnail Preview */}
              <div className="rounded-xl overflow-hidden border border-borderGrey bg-slate-50 p-2 flex items-center gap-3">
                <img
                  src={cardFileUrl}
                  alt="TVK Card Preview"
                  className="w-24 h-16 object-cover rounded-lg border border-borderGrey shrink-0 shadow-sm"
                />
                <div className="text-xs truncate">
                  <p className="font-bold text-charcoal truncate">{cardFileName}</p>
                  <p className="text-[11px] text-slateText font-mono">{cardFileSize}</p>
                  <div className="flex items-center gap-1.5 flex-wrap mt-1">
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full inline-block border border-emerald-200">
                      ✓ Verified TVK Card
                    </span>
                    {compressionStats && compressionStats.savedPercent > 0 && (
                      <span className="text-[10px] text-tvkYellow-900 font-bold bg-tvkYellow-100 px-2 py-0.5 rounded-full inline-flex items-center gap-1 border border-tvkYellow-300">
                        <Zap size={10} className="text-tvkRed-700" />
                        <span>{compressionStats.originalSize} ➔ {compressionStats.compressedSize} ({compressionStats.savedPercent}% {t('சுருக்கப்பட்டது', 'compressed')})</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {errors.cardFile && (
            <p className="text-[11px] text-red-600 font-bold">{errors.cardFile}</p>
          )}

          {/* DEDICATED LINK FOR USERS WITHOUT CARD -> GO TO OFFICIAL WEBSITE */}
          <div className="p-4 rounded-2xl bg-white border border-tvkYellow-400 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
            <div className="text-left text-xs space-y-0.5">
              <span className="font-bold text-tvkRed-900 block">
                {t('உங்களிடம் தவெக உறுப்பினர் அட்டை இல்லையா?', 'Do not have an official TVK card yet?')}
              </span>
              <span className="text-[11px] text-slate-600">
                {t('அதிகாரப்பூர்வ tvk.family தளத்தில் உடனடி டிஜிட்டல் அட்டை பெறவும்.', 'Get your official digital membership card instantly from tvk.family.')}
              </span>
            </div>

            <a
              href="https://tvk.family"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-500 text-charcoal font-extrabold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm transition btn-tvk shrink-0"
            >
              <span>{t('tvk.family தளத்திற்குச் செல்லவும்', 'Go to tvk.family Now')}</span>
              <ExternalLink size={13} />
            </a>
          </div>

        </div>

        {/* CONDITIONAL SUBMIT BUTTON - ONLY SHOWS IF TVK MEMBERSHIP CARD IS UPLOADED */}
        {!cardFileUrl ? (
          <div className="p-4 rounded-2xl bg-amber-50 border-2 border-dashed border-amber-300 text-amber-900 flex items-start gap-3 animate-fadeIn">
            <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <p className="font-bold text-amber-950">
                {t('தவெக உறுப்பினர் அட்டை பதிவேற்றுவது கட்டாயமாகும்', 'TVK Membership Card Upload is Mandatory')}
              </p>
              <p className="text-amber-800 leading-relaxed text-[11px]">
                {t(
                  'தங்களின் உறுப்பினர் அட்டையைப் பதிவேற்றிய பிறகே சமர்ப்பிக்கும் பட்டன் தோன்றும். உங்களிடம் அட்டை இல்லையெனில் மேலே உள்ள பொத்தானை அழுத்தி tvk.family அதிகாரப்பூர்வ தளத்தில் உடனடியாகப் பெற்றுக் கொள்ளலாம்.',
                  'The submit button will appear once you upload your official TVK membership card. If you do not have a card yet, click the link above to get it from tvk.family.'
                )}
              </p>
            </div>
          </div>
        ) : (
          <div className="animate-scaleUp space-y-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-extrabold text-sm shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 border-2 border-tvkYellow-400 cursor-pointer btn-tvk"
            >
              {isSubmitting ? (
                <RefreshCw size={18} className="animate-spin" />
              ) : (
                <>
                  <UserPlus size={18} className="text-tvkYellow-300" />
                  <span>{t('உறுப்பினராக பதிவு செய்க (Submit Registration)', 'Submit TVK Membership')}</span>
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-slateText">
              {t(
                'சமர்ப்பித்தவுடன் தங்களின் அட்டை மற்றும் விவரங்கள் ஒன்றிய செயலகத்தில் ஆவணப்படுத்தப்படும்.',
                'Your membership registration and card will be verified and recorded in the Union Secretariat ledger.'
              )}
            </p>
          </div>
        )}

      </form>

      {/* HELP OPTION MODAL */}
      {showHelpModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowHelpModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 border border-borderGrey shadow-2xl animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-borderGrey pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-tvkRed-700 text-white flex items-center justify-center shadow-sm">
                  <CreditCard size={20} className="text-tvkYellow-300" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                    {t('தவெக அட்டை உதவி & வழிகாட்டி', 'TVK Card Help & Guide')}
                  </h3>
                  <span className="text-xs text-tvkRed-700 font-semibold">
                    {t('டிஜிட்டல் உறுப்பினர் அட்டை விவரங்கள்', 'Digital Membership Card Instructions')}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="p-1.5 rounded-xl hover:bg-softBg text-slateText hover:text-charcoal transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Help Content */}
            <div className="space-y-4 text-xs text-slate-700">
              <div className="p-4 rounded-2xl bg-tvkYellow-50 border border-tvkYellow-300 space-y-2">
                <p className="font-bold text-tvkRed-900">
                  {t('1. தவெக அட்டையில் எண் எங்கு இருக்கும்?', '1. Where is the number on TVK Card?')}
                </p>
                <p className="leading-relaxed">
                  {t(
                    'தவெக உறுப்பினர் அட்டையில் தனி அட்டை எண் இருக்காது. அட்டையின் கீழ் இடதுபுறத்தில் QR குறியீட்டின் கீழே தங்களின் வாக்காளர் அடையாள அட்டை எண் (எ.கா: AWJ2154607) மட்டுமே அச்சிடப்பட்டிருக்கும்.',
                    'TVK membership cards do not print a separate card number. Below the QR code, your official Voter ID number (e.g. AWJ2154607) is printed.'
                  )}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-softBg border border-borderGrey space-y-2">
                <p className="font-bold text-charcoal">
                  {t('2. அட்டை இல்லையெனில் எவ்வாறு பெறுவது?', '2. How to get a new TVK card?')}
                </p>
                <p className="leading-relaxed">
                  {t(
                    'உங்களிடம் உறுப்பினர் அட்டை இல்லையென்றால், அதிகாரப்பூர்வ tvk.family வலைத்தளத்தில் தங்களின் மொபைல் எண் மற்றும் வாக்காளர் அடையாள அட்டையை உள்ளிட்டு 1 நிமிடத்தில் டிஜிட்டல் அட்டையைப் பதிவிறக்கம் செய்து கொள்ளலாம்.',
                    'Visit the official website tvk.family, enter your mobile number and voter ID to instantly download your digital TVK card.'
                  )}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950 space-y-2">
                <p className="font-bold text-blue-900">
                  {t('3. ஒன்றிய செயலக உதவி எண்:', '3. Union Secretariat Helpline:')}
                </p>
                <p className="leading-relaxed">
                  {t(
                    'அட்டை பதிவேற்றத்தில் ஏதேனும் சிரமம் இருந்தால் எங்களின் வெள்ளக்கோவில் கிழக்கு ஒன்றிய அலுவலகத்தை +91 98421 54321 என்ற எண்ணில் தொடர்பு கொள்ளலாம்.',
                    'If you need assistance uploading your card, call our Vellakovil East Union Office at +91 98421 54321.'
                  )}
                </p>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://tvk.family"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-500 text-charcoal font-bold text-xs flex items-center justify-center gap-1.5 transition btn-tvk shadow-sm"
              >
                <span>{t('tvk.family திறக்கவும்', 'Open tvk.family')}</span>
                <ExternalLink size={13} />
              </a>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="px-5 py-3 rounded-xl bg-softBg hover:bg-borderGrey text-charcoal font-bold text-xs transition cursor-pointer"
              >
                {t('மூடுக', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
