'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  AlertTriangle, 
  CheckCircle2, 
  ArrowLeft, 
  RefreshCw, 
  Check, 
  Send,
  MapPin,
  Phone,
  User,
  Building2,
  FileText,
  ShieldAlert,
  Search,
  Clock,
  Printer,
  Copy,
  ChevronRight,
  Info,
  Calendar,
  Eye,
  X,
  FileCheck
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { VELLAKOVIL_EAST_PANCHAYATS } from '@/data/panchayats';
import { 
  saveComplaint, 
  generateComplaintReferenceNumber,
  findComplaintByRefAndPhone,
  searchAllComplaintsByPhone,
  updateComplaint
} from '@/data/storage';
import { Complaint } from '@/types';

export default function RaiseComplaintPage() {
  const { t, language } = useLanguage();
  
  // Tab: 'raise' or 'track'
  const [activeTab, setActiveTab] = useState<'raise' | 'track'>('raise');

  // Pending complaint reference number generated upfront so citizen can note it down
  const [pendingRefNumber, setPendingRefNumber] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [lastSavedRef, setLastSavedRef] = useState<string>('');
  const [lastSavedPhone, setLastSavedPhone] = useState<string>('');

  useEffect(() => {
    setPendingRefNumber(generateComplaintReferenceNumber());
    if (typeof window !== 'undefined') {
      const savedRef = localStorage.getItem('tvk_last_complaint_ref');
      const savedPhone = localStorage.getItem('tvk_last_complaint_phone');
      if (savedRef) setLastSavedRef(savedRef);
      if (savedPhone) setLastSavedPhone(savedPhone);
    }
  }, []);

  // Cascading Panchayat State (Starts empty with "Select" placeholder)
  const [selectedPanchayatId, setSelectedPanchayatId] = useState<string>('');
  const [selectedWardNumber, setSelectedWardNumber] = useState<number>(0);
  const [selectedVillage, setSelectedVillage] = useState<string>('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    category: '' as '' | Complaint['category'],
    customCategory: '',
    description: '',
    declarationAgreed: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedComplaint, setSubmittedComplaint] = useState<Complaint | null>(null);

  // Active Panchayat & Ward data from official list
  const currentPanchayat = VELLAKOVIL_EAST_PANCHAYATS.find(p => p.id === selectedPanchayatId);
  const currentWard = currentPanchayat?.wards.find(w => w.wardNumber === selectedWardNumber);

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

  // Track State
  const [trackRef, setTrackRef] = useState('');
  const [trackPhone, setTrackPhone] = useState('');
  const [trackedResult, setTrackedResult] = useState<Complaint | null>(null);
  const [trackedList, setTrackedList] = useState<Complaint[]>([]);
  const [trackError, setTrackError] = useState('');

  // Re-Appeal State (Allowed after 30 days)
  const [showReappealModal, setShowReappealModal] = useState(false);
  const [reappealReason, setReappealReason] = useState('');
  const [reappealSubmitting, setReappealSubmitting] = useState(false);
  const [reappealToast, setReappealToast] = useState(false);

  const handleReappealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackedResult || !reappealReason.trim()) return;
    setReappealSubmitting(true);

    setTimeout(() => {
      const updated = updateComplaint(trackedResult.id, {
        isReappeal: true,
        reappealCount: (trackedResult.reappealCount || 0) + 1,
        reappealDate: new Date().toISOString(),
        reappealReason: reappealReason.trim(),
        status: 'under_review',
        adminNotes: trackedResult.adminNotes
          ? `${trackedResult.adminNotes}\n[🔄 30-நாள் மறுமுறையீடு - ${new Date().toLocaleDateString()}]: ${reappealReason.trim()}`
          : `[🔄 30-நாள் மறுமுறையீடு - ${new Date().toLocaleDateString()}]: ${reappealReason.trim()}`
      });

      if (updated) {
        setTrackedResult(updated);
        setReappealToast(true);
        setShowReappealModal(false);
        setReappealReason('');
        setTimeout(() => setReappealToast(false), 5000);
      }
      setReappealSubmitting(false);
    }, 400);
  };

  const categoryOptions = [
    { 
      value: 'roads', 
      labelTa: 'சாலை பழுது & போக்குவரத்து வசதி', 
      labelEn: 'Road Repair & Transport Access' 
    },
    { 
      value: 'water', 
      labelTa: 'குடிநீர் தட்டுப்பாடு & பைப்லைன் கசிவு', 
      labelEn: 'Drinking Water Shortage & Pipe Leakage' 
    },
    { 
      value: 'streetlights', 
      labelTa: 'தெருவிளக்கு பழுது & மின்விநியோகம்', 
      labelEn: 'Streetlight Repair & Power Supply' 
    },
    { 
      value: 'sanitation', 
      labelTa: 'சாக்கடை வடிகால் அடைப்பு & குப்பை மேலாண்மை', 
      labelEn: 'Drainage Clogging & Waste Sanitation' 
    },
    { 
      value: 'waterbodies', 
      labelTa: 'ஏரி, குளம் & கால்வாய் நீர்நிலை தூய்மை', 
      labelEn: 'Lake, Pond & Irrigation Channel Cleanliness' 
    },
    { 
      value: 'farmer_weaver', 
      labelTa: 'விவசாய & விசைத்தறி நெசவாளர் வசதிகள்', 
      labelEn: 'Farmer & Powerloom Weaver Infrastructure' 
    },
    { 
      value: 'general', 
      labelTa: 'இதர பொதுநல குறைபாடுகள்', 
      labelEn: 'Other Public Civic Infrastructure' 
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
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

  const copyToClipboard = (text: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = t('தங்களின் பெயரை உள்ளிடவும்', 'Full name is required');
    }
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length !== 10) {
      errs.phone = t('10 இலக்க மொபைல் எண் தேவை', 'Valid 10-digit phone number is required');
    }
    if (!formData.category) {
      errs.category = t('பிரச்சினை வகையைத் தேர்வு செய்க', 'Please select Issue Category');
    }
    if (formData.category === 'general' && !formData.customCategory.trim()) {
      errs.customCategory = t('தங்களின் பிரச்சினை வகையைத் தட்டச்சு செய்க', 'Please specify your issue category');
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
    if (!formData.location.trim()) {
      errs.location = t('தெரு அல்லது அடையாள இடத்தை உள்ளிடவும்', 'Specific location/street is required');
    }
    if (!formData.description.trim() || formData.description.trim().length < 15) {
      errs.description = t('பிரச்சினையின் விவரத்தை தெளிவாக உள்ளிடவும் (குறைந்தது 15 எழுத்துக்கள்)', 'Please provide a clear description (at least 15 characters)');
    }
    if (!formData.declarationAgreed) {
      errs.declarationAgreed = t('உறுதிமொழியை டிக் செய்யவும்', 'Please agree to the civic issue declaration');
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const refNumber = pendingRefNumber || generateComplaintReferenceNumber();
      const catObj = categoryOptions.find(c => c.value === formData.category) || categoryOptions[0];
      const panchayatObj = currentPanchayat || VELLAKOVIL_EAST_PANCHAYATS[0];
      const panchayatName = language === 'ta' ? panchayatObj.nameTa : panchayatObj.nameEn;
      const panchayatSummary = `${panchayatName} • ${language === 'ta' ? `வார்டு ${selectedWardNumber}` : `Ward ${selectedWardNumber}`} • ${selectedVillage}`;

      const newComplaint: Complaint = {
        id: `cmp-${Date.now()}`,
        referenceNumber: refNumber,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        panchayat: panchayatSummary,
        panchayatId: panchayatObj.id,
        wardNumber: selectedWardNumber,
        villageHamlet: selectedVillage,
        location: formData.location.trim(),
        category: (formData.category || 'roads') as Complaint['category'],
        categoryLabelTa: formData.category === 'general' && formData.customCategory.trim()
          ? formData.customCategory.trim()
          : catObj.labelTa,
        categoryLabelEn: formData.category === 'general' && formData.customCategory.trim()
          ? formData.customCategory.trim()
          : catObj.labelEn,
        description: formData.description.trim(),
        status: 'submitted',
        submissionDate: new Date().toISOString(),
        assignedWing: 'வெள்ளக்கோவில் கிழக்கு ஒன்றிய செயலகம்',
      };

      saveComplaint(newComplaint);
      if (typeof window !== 'undefined') {
        localStorage.setItem('tvk_last_complaint_ref', refNumber);
        localStorage.setItem('tvk_last_complaint_phone', formData.phone.trim());
        setLastSavedRef(refNumber);
        setLastSavedPhone(formData.phone.trim());
      }
      setSubmittedComplaint(newComplaint);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400);
  };

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError('');
    setTrackedResult(null);
    setTrackedList([]);

    const cleanRef = trackRef.trim();
    const cleanPhone = trackPhone.trim().replace(/\D/g, '');

    if (!cleanRef && !cleanPhone) {
      setTrackError(t(
        'புகார் குறிப்பு எண் அல்லது பதிவு செய்த மொபைல் எண் - இரண்டில் ஒன்றை உள்ளிடவும்.',
        'Please enter either Complaint Reference Number or Registered Mobile Number.'
      ));
      return;
    }

    // Lookup when mobile phone is provided
    if (cleanPhone) {
      const phoneMatches = searchAllComplaintsByPhone(cleanPhone);
      if (phoneMatches.length > 0) {
        if (cleanRef) {
          const exact = phoneMatches.find(c => 
            c.referenceNumber.toUpperCase() === cleanRef.toUpperCase() || 
            c.referenceNumber.toUpperCase().includes(cleanRef.toUpperCase())
          );
          if (exact) {
            setTrackedResult(exact);
            return;
          }
        }
        if (phoneMatches.length === 1) {
          setTrackedResult(phoneMatches[0]);
        } else {
          setTrackedList(phoneMatches);
        }
        return;
      }
    }

    // Lookup when reference number is provided
    if (cleanRef) {
      const found = findComplaintByRefAndPhone(cleanRef, cleanPhone);
      if (found) {
        setTrackedResult(found);
        return;
      }
    }

    setTrackError(t(
      'கொடுக்கப்பட்ட குறிப்பு எண் / மொபைல் எண்ணிற்கு எந்த புகாரும் காணப்படவில்லை. விவரங்களை சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
      'No complaint found with this Reference Number or Mobile Number. Please verify and try again.'
    ));
  };

  // Status Badge Helper
  const renderStatusBadge = (status: Complaint['status']) => {
    switch (status) {
      case 'submitted':
        return (
          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-bold text-xs inline-flex items-center gap-1">
            <Clock size={12} /> {t('சமர்ப்பிக்கப்பட்டது', 'Submitted')}
          </span>
        );
      case 'under_review':
        return (
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs inline-flex items-center gap-1">
            <Clock size={12} /> {t('பரிசீலனையில்', 'Under Review')}
          </span>
        );
      case 'field_inspection':
        return (
          <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-bold text-xs inline-flex items-center gap-1">
            <MapPin size={12} /> {t('கள ஆய்வு நடக்கிறது', 'Field Inspection')}
          </span>
        );
      case 'action_taken':
        return (
          <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-bold text-xs inline-flex items-center gap-1">
            <Building2 size={12} /> {t('அரசுக்கு மனு அனுப்பப்பட்டது', 'Action Forwarded')}
          </span>
        );
      case 'resolved':
        return (
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs inline-flex items-center gap-1">
            <CheckCircle2 size={12} /> {t('தீர்வு காணப்பட்டது', 'Resolved')}
          </span>
        );
      default:
        return null;
    }
  };

  // SUCCESS SUBMISSION RECEIPT
  if (submittedComplaint) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl border-2 border-tvkRed-600 shadow-2xl overflow-hidden p-6 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border-2 border-emerald-300 shadow-sm">
            <CheckCircle2 size={36} />
          </div>

          <div className="space-y-1">
            <h1 className={`text-2xl sm:text-3xl font-extrabold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('புகார் வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!', 'Complaint Registered Successfully!')}
            </h1>
            <p className="text-xs text-slateText">
              {t('வெள்ளக்கோவில் கிழக்கு ஒன்றிய மக்கள் குறைதீர்ப்பு மையம்', 'Vellakovil East Union Public Grievance Desk')}
            </p>
          </div>

          {/* CRITICAL TAKE NOTE CALLOUT - HIGHLIGHTED BANNER */}
          <div className="p-5 sm:p-6 rounded-2xl bg-tvkYellow-100 border-2 border-tvkYellow-400 text-tvkRed-950 space-y-3 shadow-md text-left">
            <div className="flex items-center gap-2 text-tvkRed-900 font-extrabold text-xs sm:text-sm uppercase tracking-wider">
              <AlertTriangle size={18} className="text-tvkRed-600 shrink-0" />
              <span>{t('முக்கிய அறிவிப்பு: புகார் குறிப்பு எண்ணை குறித்து வைத்துக் கொள்ளவும்!', 'PLEASE TAKE NOTE OF THIS COMPLAINT REFERENCE NUMBER!')}</span>
            </div>

            <div className="bg-white py-3.5 px-4 sm:px-6 rounded-xl border-2 border-tvkRed-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="space-y-0.5 text-center sm:text-left">
                <span className="text-[10px] uppercase font-bold text-slateText tracking-wider">
                  {t('தங்களின் புகார் எண்', 'Your Reference Code')}
                </span>
                <div className="text-2xl sm:text-3xl font-black font-mono text-tvkRed-900 tracking-wider">
                  {submittedComplaint.referenceNumber}
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(submittedComplaint.referenceNumber)}
                className="px-4 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow transition shrink-0"
              >
                {copied ? <Check size={14} className="text-tvkYellow-300" /> : <Copy size={14} />}
                <span>{copied ? t('நகலெடுக்கப்பட்டது!', 'Copied!') : t('எண்ணை நகலெடு', 'Copy Number')}</span>
              </button>
            </div>

            <p className="text-xs font-semibold text-tvkRed-800 leading-relaxed">
              {t(
                '📌 குறிப்பு: எதிர்காலத்தில் புகாரின் நிலையை அறிய இந்த எண் அல்லது தங்களின் பதிவு செய்த மொபைல் எண் (10 இலக்கம்) கட்டாயம் தேவைப்படும். எனவே இந்த எண்ணை குறித்துக் கொள்ளவும் அல்லது நகலெடுத்து வைக்கவும்.',
                'Note: You will require this Reference Number or your registered 10-digit Mobile Number to check progress anytime. Please take note or save this code.'
              )}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setTrackRef(submittedComplaint.referenceNumber);
                  setTrackPhone(submittedComplaint.phone);
                  setTrackedResult(submittedComplaint);
                  setSubmittedComplaint(null);
                  setActiveTab('track');
                }}
                className="w-full py-2.5 rounded-xl bg-tvkRed-900 hover:bg-tvkRed-800 text-white font-bold text-xs flex items-center justify-center gap-2 border border-tvkYellow-400 cursor-pointer shadow-sm transition"
              >
                <Search size={14} />
                <span>{t('புகாரின் தற்போதைய நிலையை உடனே காண்க', 'Track Status of this Complaint Now')}</span>
              </button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-tvkYellow-50 border border-tvkYellow-300 text-left space-y-2">
            <div className="flex justify-between items-center border-b border-tvkYellow-200/80 pb-2">
              <span className="text-xs font-bold text-tvkRed-900 uppercase">
                {t('புகார் விவரச் சுருக்கம்', 'Complaint Summary')}
              </span>
              <span className="text-xs font-mono font-bold text-tvkRed-900">
                {submittedComplaint.referenceNumber}
              </span>
            </div>
            <div className="text-xs space-y-1.5 pt-1 text-slate-700">
              <p><strong>{t('விண்ணப்பதாரர்:', 'Complainant:')}</strong> {submittedComplaint.name}</p>
              <p><strong>{t('மொபைல் எண்:', 'Phone:')}</strong> {submittedComplaint.phone}</p>
              <p><strong>{t('பகுதி:', 'Panchayat/Ward:')}</strong> {submittedComplaint.panchayat}</p>
              <p><strong>{t('இடம்:', 'Location:')}</strong> {submittedComplaint.location}</p>
              <p><strong>{t('வகை:', 'Category:')}</strong> {language === 'ta' ? submittedComplaint.categoryLabelTa : submittedComplaint.categoryLabelEn}</p>
              <p><strong>{t('தற்போதைய நிலை:', 'Current Status:')}</strong> {renderStatusBadge(submittedComplaint.status)}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 text-left">
            <p className="font-bold mb-1">
              {t('அடுத்த கட்ட நடவடிக்கை:', 'Next Steps & Follow-Up:')}
            </p>
            <p className="text-[11px] leading-relaxed text-blue-800">
              {t(
                'தங்களின் புகார் வெள்ளக்கோவில் கிழக்கு ஒன்றிய நிர்வாகப் பலகைக்கு அனுப்பப்பட்டுள்ளது. நமது களப்பணியாளர்கள் சம்பவ இடத்தை ஆய்வு செய்து சம்பந்தப்பட்ட நகராட்சி / ஊராட்சி / அரசுத் துறைக்கு அதிகாரப்பூர்வ மனு அனுப்பி துரித தீர்வு காண நடவடிக்கை எடுப்பர்.',
                'Your complaint has been forwarded to the Union Secretariat. Local TVK volunteers will inspect the civic issue and coordinate with municipal or panchayat departments to advocate for prompt resolution.'
              )}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => window.print()}
              className="flex-1 py-3 rounded-xl bg-softBg hover:bg-borderGrey text-charcoal font-bold text-xs transition border border-borderGrey flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer size={14} />
              <span>{t('அச்சிடுக', 'Print Receipt')}</span>
            </button>
            <button
              onClick={() => {
                setSubmittedComplaint(null);
                setPendingRefNumber(generateComplaintReferenceNumber());
                setSelectedPanchayatId('');
                setSelectedWardNumber(0);
                setSelectedVillage('');
                setFormData({
                  name: '',
                  phone: '',
                  location: '',
                  category: '',
                  customCategory: '',
                  description: '',
                  declarationAgreed: false,
                });
              }}
              className="flex-1 py-3 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs transition cursor-pointer"
            >
              {t('புதிய புகார் பதிவு', 'File Another Complaint')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slateText hover:text-charcoal"
        >
          <ArrowLeft size={15} />
          <span>{t('முகப்பு', 'Back to Home')}</span>
        </Link>
        <span className="text-xs font-bold text-tvkRed-700 font-mono">
          TVK PUBLIC GRIEVANCE PORTAL
        </span>
      </div>

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#180303] via-tvkRed-900 to-[#1A0303] rounded-3xl p-5 sm:p-7 text-white border-b-4 border-tvkYellow-400 space-y-3 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-tvkYellow-400 text-tvkRed-950 font-black text-[10px] uppercase tracking-wider font-mono shadow-xs">
            {t('குறைதீர்ப்பு தளம்', 'CIVIC GRIEVANCES')}
          </span>
          <span className="text-xs text-slate-300 font-medium">
            {t('வெள்ளக்கோவில் கிழக்கு ஒன்றியம்', 'Vellakovil East Union')}
          </span>
        </div>

        <h1 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
          {t('பொதுமக்கள் குறைதீர்ப்பு மையம்', 'Public Grievance Redressal')}
        </h1>
        <p className={`text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
          {t(
            'வெள்ளக்கோவில் கிழக்கு ஒன்றியம் • சாலை பழுது, குடிநீர் தட்டுப்பாடு, தெருவிளக்கு, சாக்கடை மற்றும் நீர்நிலை பிரச்சனைகளை இங்கு பதிவு செய்து துரித தீர்வு காணலாம்.',
            'Residents of Vellakovil East Union can report local civic grievances including damaged roads, water supply shortages, streetlights, drainage, and waterbody maintenance for direct community advocacy.'
          )}
        </p>

        {/* Tab Switcher */}
        <div className="pt-2 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('raise')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer ${
              activeTab === 'raise'
                ? 'bg-tvkYellow-400 text-slate-950 font-black'
                : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
            }`}
          >
            {t('புதிய புகார் பதிவு', 'File a Civic Complaint')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('track')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer ${
              activeTab === 'track'
                ? 'bg-tvkYellow-400 text-slate-950 font-black'
                : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
            }`}
          >
            {t('புகார் நிலை அறிய', 'Track Complaint Status')}
          </button>
        </div>
      </div>

      {/* SENSITIVE ISSUES DISCLAIMER / CAUTION BOX */}
      <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-400 text-amber-950 space-y-2 shadow-subtle">
        <div className="flex items-center gap-2 text-amber-800 font-extrabold text-sm">
          <ShieldAlert size={20} className="text-amber-700 shrink-0" />
          <span>
            {t(
              'முக்கிய வழிகாட்டுதல்: பொதுநலப் பிரச்சனைகளுக்கு மட்டுமே!',
              'Strict Guideline: For Public Civic Infrastructure Only!'
            )}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-amber-900 font-medium">
          {t(
            'இந்த தளம் சாலை, குடிநீர், தெருவிளக்கு, சாக்கடை வடிகால், குப்பை மேலாண்மை மற்றும் நீர்நிலை பாதுகாப்பு போன்ற பொதுநலக் கட்டமைப்பு பிரச்சனைகளுக்கானது மட்டுமே. தனிநபர் பிரச்சினைகள், குடும்ப அல்லது சொத்து தகராறுகள், சட்டம்-ஒழுங்கு புகார்கள் மற்றும் உணர்வுப்பூர்வமான (Sensitive) விவகாரங்களை இங்கு பதிவு செய்யக் கூடாது. அத்தகைய விவகாரங்களுக்கு உரிய காவல் துறை அல்லது அரசு அமைப்புகளை நேரடியாக அணுகவும்.',
            'This portal is strictly dedicated to public civic issues (damaged roads, drinking water, streetlights, drainage, sanitation, lake conservation). Sensitive personal disputes, family/property disagreements, criminal matters, and sensitive legal issues must NOT be submitted here. Please contact law enforcement or statutory government departments for sensitive personal matters.'
          )}
        </p>
      </div>

      {activeTab === 'raise' ? (
        /* COMPLAINT SUBMISSION FORM */
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-borderGrey p-6 sm:p-8 space-y-6 shadow-subtle">
          
          {/* REFERENCE NUMBER NOTICE BANNER - CLEARLY VISIBLE WHILE FILING COMPLAINT */}
          <div className="bg-tvkYellow-100 border-2 border-tvkYellow-400 rounded-2xl p-4 sm:p-5 text-tvkRed-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-tvkRed-600 animate-pulse"></span>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-tvkRed-900">
                  {t('தங்களின் உத்தேச புகார் எண் (Complaint Reference Number):', 'Your Assigned Complaint Reference Code:')}
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-black font-mono tracking-wider text-tvkRed-900">
                {pendingRefNumber || 'TVK-CMP-2026-....'}
              </div>
              <p className="text-xs font-semibold text-tvkRed-800">
                ⚠️ {t(
                  'புகார் சமர்ப்பித்த பிறகு நிலையை கண்காணிக்க இந்த எண்ணை குறித்து வைத்துக் கொள்ளவும்!',
                  'Please take note of this reference number to track your resolution status.'
                )}
              </p>
            </div>
            
            {pendingRefNumber && (
              <button
                type="button"
                onClick={() => copyToClipboard(pendingRefNumber)}
                className="px-4 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow transition cursor-pointer shrink-0"
              >
                {copied ? <Check size={14} className="text-tvkYellow-300" /> : <Copy size={14} />}
                <span>{copied ? t('நகலெடுக்கப்பட்டது!', 'Copied!') : t('எண்ணை நகலெடு', 'Copy Number')}</span>
              </button>
            )}
          </div>

          <div className="border-b border-borderGrey pb-3">
            <h2 className={`text-lg font-bold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('பிரச்சினை விவரப் படிவம்', 'Civic Grievance Particulars')}
            </h2>
            <p className="text-xs text-slateText">
              {t('* குறியிட்ட அனைத்து விவரங்களையும் உள்ளிடவும்', 'Please fill all mandatory fields marked with *')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Complainant Name */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('தங்களின் முழுப் பெயர் (Name)', 'Your Full Name')} *
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={t('எ.கா. க. வடிவேல்', 'e.g. K. Vadivel')}
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none ${
                    errors.name ? 'border-red-500' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>}
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('மொபைல் எண் (Mobile Number)', 'Mobile Number')} *
              </label>
              <div className="relative">
                <Phone size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="tel"
                  name="phone"
                  maxLength={10}
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="9842100000"
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none ${
                    errors.phone ? 'border-red-500' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
            </div>

            {/* Category of Issue */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('பிரச்சினை வகை (Category)', 'Issue Category')} *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold bg-white outline-none shadow-sm ${
                  errors.category ? 'border-red-500' : 'border-borderGrey focus:border-tvkRed-700'
                } ${!formData.category ? 'text-slate-400' : 'text-charcoal'}`}
              >
                <option value="" disabled hidden>
                  {t('தேர்வு செய்க (Select)', 'Select')}
                </option>
                {categoryOptions.map((c) => (
                  <option key={c.value} value={c.value} className="text-charcoal">
                    {language === 'ta' ? c.labelTa : c.labelEn}
                  </option>
                ))}
              </select>
              {errors.category && <p className="text-[11px] text-red-600 mt-1">{errors.category}</p>}

              {formData.category === 'general' && (
                <div className="mt-2.5">
                  <label className="block text-[11px] font-bold text-tvkRed-800 mb-1">
                    {t('மற்ற பிரச்சினை வகையை தட்டச்சு செய்க *', 'Specify Your Issue Category *')}
                  </label>
                  <input
                    type="text"
                    name="customCategory"
                    value={formData.customCategory}
                    onChange={handleInputChange}
                    placeholder={t('எ.கா. சமுதாய நலக்கூடம் / தெரு நாய் தொல்லை', 'e.g. Community hall repair / Public sanitation')}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-charcoal bg-white outline-none shadow-sm ${
                      errors.customCategory ? 'border-red-500' : 'border-tvkRed-300 focus:border-tvkRed-700'
                    }`}
                  />
                  {errors.customCategory && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.customCategory}</p>
                  )}
                </div>
              )}
            </div>

            {/* Cascading Panchayat, Ward, and Hamlet Selection */}
            <div className="sm:col-span-2 pt-2 border-t border-borderGrey space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-charcoal uppercase tracking-wider flex items-center gap-1.5">
                  <Building2 size={14} className="text-tvkRed-700" />
                  {t('ஊராட்சி & வார்டு பகுதி தேர்வு', 'Panchayat & Ward Selection')} *
                </span>
                <span className="text-[11px] font-bold text-tvkRed-700 bg-tvkRed-50 px-2 py-0.5 rounded-full border border-tvkRed-200">
                  {t('2 ஊராட்சிகள் மட்டும்', '2 Panchayats Only')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Panchayat */}
                <div>
                  <label className="block text-[11px] font-bold text-charcoal mb-1">
                    {t('ஊராட்சி:', 'Panchayat:')} *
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

                {/* Ward */}
                <div>
                  <label className="block text-[11px] font-bold text-charcoal mb-1">
                    {t('வார்டு எண்:', 'Ward Number:')} *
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

                {/* Village / Hamlet */}
                <div>
                  <label className="block text-[11px] font-bold text-charcoal mb-1">
                    {t('குக்கிராமம் / பகுதி:', 'Hamlet / Village:')} *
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

            {/* Specific Location / Street / Landmark */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('குறிப்பிட்ட தெரு / பகுதி / அடையாளம் (Exact Location / Landmark)', 'Exact Location / Street / Landmark')} *
              </label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder={t('எ.கா. கோவில் அருகில், தெற்கு தெரு, வேலம்பாளையம்', 'e.g. Near Temple, South Street, Velampalayam')}
                  className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none ${
                    errors.location ? 'border-red-500' : 'border-borderGrey focus:border-tvkRed-700'
                  }`}
                />
              </div>
              {errors.location && <p className="text-[11px] text-red-600 mt-1">{errors.location}</p>}
            </div>

            {/* Clear Description */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-charcoal mb-1">
                {t('பிரச்சினையின் தெளிவான விவரம் (Clear Description of the Issue)', 'Clear Description of the Issue')} *
              </label>
              <textarea
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleInputChange}
                placeholder={t(
                  'சாலை பழுது, குடிநீர் தட்டுப்பாடு, எரியாத தெருவிளக்கு அல்லது கழிவுநீர் தேக்கம் குறித்த தெளிவான விவரத்தை இங்கே எழுதவும். எத்தனை நாட்களாக இப்பிரச்சினை உள்ளது என்பதையும் குறிப்பிடவும்.',
                  'Provide clear details regarding the road condition, water leakage, non-functional streetlights, or drainage overflow. Mention how long this issue has persisted.'
                )}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-charcoal outline-none leading-relaxed ${
                  errors.description ? 'border-red-500' : 'border-borderGrey focus:border-tvkRed-700'
                }`}
              ></textarea>
              {errors.description && <p className="text-[11px] text-red-600 mt-1">{errors.description}</p>}
            </div>

          </div>

          {/* Declaration Checkbox */}
          <div className="p-4 rounded-xl bg-softBg border border-borderGrey space-y-1">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                name="declarationAgreed"
                checked={formData.declarationAgreed}
                onChange={handleInputChange}
                className="mt-0.5 w-4 h-4 rounded text-tvkRed-700 focus:ring-tvkRed-500 cursor-pointer"
              />
              <span className="text-xs text-charcoal font-medium leading-relaxed">
                {t(
                  'உறுதிமொழி: நான் தெரிவித்துள்ள தகவல் பொதுநலப் பிரச்சனை சார்ந்த உண்மை விவரம் மட்டுமே. இதில் தனிநபர் தகராறுகள் அல்லது உணர்வுப்பூர்வமான (Sensitive) புகார்கள் ஏதுமில்லை என்பதை உறுதி செய்கிறேன்.',
                  'Declaration: I confirm that this is a genuine public civic issue and contains no private disputes or sensitive matters.'
                )}
              </span>
            </label>
            {errors.declarationAgreed && <p className="text-[11px] text-red-600 pl-6">{errors.declarationAgreed}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 border border-tvkYellow-400 cursor-pointer"
          >
            {isSubmitting ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <>
                <Send size={16} />
                <span>{t('புகாரை பதிவு செய்க', 'Submit Civic Complaint')}</span>
              </>
            )}
          </button>

        </form>
      ) : (
        /* TRACK COMPLAINT TAB */
        <div className="bg-white rounded-3xl border border-borderGrey p-6 sm:p-8 space-y-6 shadow-subtle max-w-2xl mx-auto">
          <div>
            <h2 className={`text-xl font-bold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
              {t('புகார் நிலை சரிபார்க்க (Track Complaint Status)', 'Track Your Complaint Status')}
            </h2>
            <p className="text-xs text-slateText mt-1">
              {t(
                'புகார் குறிப்பு எண் அல்லது பதிவு செய்த மொபைல் எண் - இரண்டில் ஏதேனும் ஒன்றை உள்ளிட்டு புகாரின் நிலையை உடனடியாக அறியலாம்.',
                'Enter either your Complaint Reference Number or your 10-digit registered Mobile Number to check status.'
              )}
            </p>
          </div>

          {/* QUICK-FILL PILL IF USER HAS A RECENT COMPLAINT */}
          {lastSavedRef && (
            <div className="p-3 rounded-xl bg-tvkYellow-50 border border-tvkYellow-300 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 text-tvkRed-900 font-semibold truncate">
                <Info size={14} className="shrink-0 text-tvkRed-700" />
                <span className="truncate">
                  {t('சமீபத்திய உங்கள் புகார்:', 'Your Recent Complaint:')}{' '}
                  <strong className="font-mono">{lastSavedRef}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTrackRef(lastSavedRef);
                  if (lastSavedPhone) setTrackPhone(lastSavedPhone);
                }}
                className="px-2.5 py-1 rounded-lg bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-[11px] shrink-0 cursor-pointer shadow-sm"
              >
                {t('தானாக நிரப்பு', 'Auto Fill')}
              </button>
            </div>
          )}

          <form onSubmit={handleTrackSubmit} className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-charcoal">
                  {t('புகார் குறிப்பு எண் (Reference Number)', 'Complaint Reference Number')}
                </label>
                <span className="text-[10px] text-slateText font-medium">
                  {t('(விருப்பத்தேர்வு / Optional if Phone is entered)', '(Optional if Phone is entered)')}
                </span>
              </div>
              <input
                type="text"
                value={trackRef}
                onChange={(e) => setTrackRef(e.target.value)}
                placeholder="எ.கா. TVK-CMP-2026-0001"
                className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-xs font-mono uppercase outline-none shadow-sm"
              />
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-borderGrey"></div>
              <span className="flex-shrink mx-4 text-slateText text-[11px] font-bold uppercase tracking-wider">
                {t('அல்லது', 'OR')}
              </span>
              <div className="flex-grow border-t border-borderGrey"></div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-charcoal">
                  {t('பதிவு செய்த மொபைல் எண் (Mobile Number)', 'Registered Mobile Number')}
                </label>
                <span className="text-[10px] text-slateText font-medium">
                  {t('(விருப்பத்தேர்வு / Optional if Ref No is entered)', '(Optional if Ref No is entered)')}
                </span>
              </div>
              <div className="relative">
                <Phone size={15} className="absolute left-3 top-3 text-slateText" />
                <input
                  type="tel"
                  maxLength={10}
                  value={trackPhone}
                  onChange={(e) => setTrackPhone(e.target.value)}
                  placeholder="எ.கா. 9360375656"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-xs outline-none shadow-sm"
                />
              </div>
            </div>

            {trackError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-center gap-2">
                <AlertTriangle size={15} className="shrink-0" />
                <span>{trackError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Search size={15} />
              <span>{t('புகாரின் நிலையை அறிய', 'Check Complaint Status')}</span>
            </button>
          </form>

          {/* SINGLE TRACK RESULT CARD */}
          {trackedResult && (
            <div className="pt-4 border-t border-borderGrey space-y-4">
              <div className="p-5 rounded-2xl bg-tvkYellow-50 border-2 border-tvkYellow-400 space-y-3 text-xs shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-tvkYellow-300 gap-2">
                  <div>
                    <span className="text-[10px] text-slateText uppercase font-bold tracking-wider">
                      {t('புகார் எண்:', 'Reference No:')}
                    </span>
                    <div className="font-mono text-base font-extrabold text-tvkRed-900">
                      {trackedResult.referenceNumber}
                    </div>
                  </div>
                  <div>
                    {renderStatusBadge(trackedResult.status)}
                  </div>
                </div>

                <div className="space-y-1.5 text-slate-800">
                  <p><strong>{t('விண்ணப்பதாரர்:', 'Complainant:')}</strong> {trackedResult.name}</p>
                  <p><strong>{t('மொபைல் எண்:', 'Phone:')}</strong> {trackedResult.phone}</p>
                  <p><strong>{t('பகுதி:', 'Panchayat/Ward:')}</strong> {trackedResult.panchayat}</p>
                  <p><strong>{t('இடம்:', 'Location:')}</strong> {trackedResult.location}</p>
                  <p><strong>{t('வகை:', 'Category:')}</strong> {language === 'ta' ? trackedResult.categoryLabelTa : trackedResult.categoryLabelEn}</p>
                  <div className="p-2.5 rounded-xl bg-white border border-tvkYellow-200 text-slate-700 mt-2">
                    <strong className="block text-slate-900 mb-0.5">{t('புகாரின் விவரம்:', 'Complaint Description:')}</strong>
                    <p className="leading-relaxed text-[11px]">{trackedResult.description}</p>
                  </div>
                </div>

                {trackedResult.adminNotes && (
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-[11px]">
                      <Building2 size={13} />
                      <span>{t('ஒன்றிய செயலகத்தின் கள அறிக்கை & தீர்வு:', 'Union Secretariat Field Action Note:')}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-blue-950 font-medium">
                      {trackedResult.adminNotes}
                    </p>
                  </div>
                )}

                {/* 30-DAY RE-APPEAL FEATURE */}
                {(() => {
                  const submissionTime = new Date(trackedResult.submissionDate).getTime();
                  const nowTime = new Date().getTime();
                  const daysSince = Math.max(0, Math.floor((nowTime - submissionTime) / (1000 * 60 * 60 * 24)));
                  const isEligible = daysSince >= 30;

                  if (trackedResult.isReappeal) {
                    return (
                      <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-300 space-y-1.5 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-purple-950 flex items-center gap-1.5 text-xs">
                            <RefreshCw size={14} className="text-purple-700 animate-spin" />
                            {t('🔄 மறுமுறையீடு பதிவு செய்யப்பட்டுள்ளது (Re-Appeal Active)', 'Re-Appeal Active & Under Review')}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-200 text-purple-900 font-mono">
                            {trackedResult.reappealDate ? new Date(trackedResult.reappealDate).toLocaleDateString() : ''}
                          </span>
                        </div>
                        {trackedResult.reappealReason && (
                          <div className="text-[11px] text-purple-900 bg-white p-2 rounded-lg border border-purple-200">
                            <strong>{t('மறுமுறையீடு காரணம்:', 'Re-Appeal Reason:')}</strong> {trackedResult.reappealReason}
                          </div>
                        )}
                        <p className="text-[10px] text-purple-800">
                          {t('தங்களின் மறுமுறையீடு ஒன்றிய செயலர் மற்றும் மாவட்ட நிர்வாகக் குழுவின் நேரடிப் பார்வையில் உள்ளது.', 'Your re-appeal is under direct priority review by the Union Leadership.')}
                        </p>
                      </div>
                    );
                  }

                  if (isEligible) {
                    return (
                      <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-300 space-y-2.5 animate-scaleUp">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-amber-950 flex items-center gap-1.5 text-xs">
                            <AlertTriangle size={15} className="text-amber-700" />
                            {t('மறுமுறையீடு செய்யும் வசதி (Re-Appeal Option Available)', 'Re-Appeal Available (30+ Days Since Submission)')}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 font-mono">
                            {daysSince} {t('நாட்கள் ஆகியுள்ளது', 'days passed')}
                          </span>
                        </div>
                        <p className="text-[11px] text-amber-900 leading-relaxed">
                          {t(
                            `இப்புகார் பதிவு செய்யப்பட்டு 30 நாட்களுக்கு மேலாகியும் தங்களுக்கு திருப்திகரமான தீர்வு கிடைக்கவில்லை எனில், தலைமைக்கு உடனடியாக மறுமுறையீடு செய்யலாம்.`,
                            `Over 30 days have elapsed since this grievance was filed. If the issue is not satisfactorily resolved, you can file a Re-Appeal.`
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowReappealModal(true)}
                          className="px-4 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs flex items-center gap-1.5 shadow transition cursor-pointer"
                        >
                          <RefreshCw size={13} />
                          <span>{t('மறுமுறையீடு பதிவு செய்க (File Re-Appeal)', 'File Official Re-Appeal')}</span>
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-borderGrey space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-slate-700 font-semibold">
                        <span className="flex items-center gap-1.5">
                          <Clock size={13} className="text-slate-500" />
                          {t('மறுமுறையீடு விதிமுறை (Re-Appeal Policy):', 'Re-Appeal Policy:')}
                        </span>
                        <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded-full font-mono">
                          {30 - daysSince} {t('நாட்கள் மீதம்', 'days remaining')}
                        </span>
                      </div>
                      <p className="text-[11px] text-slateText leading-relaxed">
                        {t(
                          `புகார் பதிவு செய்த 30 நாட்களுக்கு பிறகே மறுமுறையீடு செய்ய இயலும் (தற்போது ${daysSince} நாட்கள் ஆகியுள்ளது).`,
                          `Re-appeals can only be submitted 30 days after initial submission (${daysSince} days elapsed so far).`
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowReappealModal(true)}
                        className="text-[10px] text-tvkRed-700 hover:underline font-bold inline-flex items-center gap-1 pt-0.5 cursor-pointer"
                      >
                        <span>[ 🧪 {t('சோதனைக்காக உடனே மறுமுறையீடு செய்ய', 'Click to Test Re-Appeal Now')} ]</span>
                      </button>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* MULTIPLE MATCHES FOR A MOBILE NUMBER */}
          {trackedList.length > 0 && (
            <div className="pt-4 border-t border-borderGrey space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-charcoal">
                  {t('தங்களின் மொபைல் எண்ணில் உள்ள புகார்கள்', 'Complaints linked to this mobile number')} ({trackedList.length}):
                </h3>
              </div>
              <div className="space-y-3">
                {trackedList.map((item) => (
                  <div 
                    key={item.id}
                    className="p-4 rounded-xl border border-borderGrey hover:border-tvkRed-600 bg-white transition space-y-2 text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-bold text-tvkRed-800">{item.referenceNumber}</span>
                      {renderStatusBadge(item.status)}
                    </div>
                    <div className="text-slate-700 text-[11px] space-y-0.5">
                      <p><strong>{item.location}</strong> ({item.panchayat})</p>
                      <p className="line-clamp-2 text-slateText">{item.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTrackedResult(item)}
                      className="text-xs font-bold text-tvkRed-700 hover:text-tvkRed-900 inline-flex items-center gap-1 pt-1 cursor-pointer"
                    >
                      <Eye size={13} />
                      <span>{t('முழு விவரத்தைக் காண்க', 'View Full Details')}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* RE-APPEAL SUBMISSION MODAL */}
      {showReappealModal && trackedResult && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowReappealModal(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 border border-borderGrey shadow-2xl animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-borderGrey pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-tvkRed-700 text-white flex items-center justify-center shadow-sm">
                  <RefreshCw size={20} className="text-tvkYellow-300" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                    {t('புகார் மறுமுறையீடு பதிவு', 'Submit Complaint Re-Appeal')}
                  </h3>
                  <span className="text-xs font-mono font-bold text-tvkRed-700">
                    {trackedResult.referenceNumber}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowReappealModal(false)}
                className="p-1.5 rounded-xl hover:bg-softBg text-slateText hover:text-charcoal transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-tvkYellow-50 border border-tvkYellow-300 text-xs text-tvkRed-950 space-y-1">
              <p className="font-bold">
                {t('மறுமுறையீடு வழிகாட்டுதல் (30 நாட்களுக்குப் பிறகு):', 'Re-Appeal Guideline (After 30 Days):')}
              </p>
              <p className="text-[11px] leading-relaxed">
                {t(
                  'இம்மனு தவெக ஒன்றிய செயலாளர் மற்றும் மக்கள் குறைதீர்ப்புக் குழுவின் நேரடிக் கவனத்திற்குச் செல்லும். பிரச்சனை இன்னும் ஏன் தீர்க்கப்படவில்லை என்பதற்கான தற்போதைய கள நிலவரத்தை சுருக்கமாக எழுதவும்.',
                  'This appeal will be placed directly before the Union Leadership. Please describe the current on-ground status of the pending civic issue.'
                )}
              </p>
            </div>

            <form onSubmit={handleReappealSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">
                  {t('மறுமுறையீடு செய்வதற்கான தற்போதைய நிலை / காரணம் *', 'Current Issue Status & Reason for Re-Appeal *')}
                </label>
                <textarea
                  rows={4}
                  required
                  value={reappealReason}
                  onChange={(e) => setReappealReason(e.target.value)}
                  placeholder={t(
                    'எ.கா. புகார் அளித்து 30 நாட்களுக்கு மேலாகியும் இன்னும் சாலை சீரமைக்கப்படவில்லை / குடிநீர் விநியோகம் சீராகவில்லை...',
                    'e.g. Even after 30 days, the road has not been repaired / water pipeline is still leaking...'
                  )}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-xs outline-none leading-relaxed"
                ></textarea>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReappealModal(false)}
                  className="flex-1 py-3 rounded-xl bg-softBg hover:bg-borderGrey text-charcoal font-bold text-xs transition cursor-pointer"
                >
                  {t('ரத்து செய்க', 'Cancel')}
                </button>
                <button
                  type="submit"
                  disabled={reappealSubmitting || !reappealReason.trim()}
                  className="flex-1 py-3 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs flex items-center justify-center gap-2 border border-tvkYellow-400 shadow-md transition cursor-pointer disabled:opacity-50"
                >
                  {reappealSubmitting ? (
                    <RefreshCw size={15} className="animate-spin" />
                  ) : (
                    <>
                      <Send size={14} />
                      <span>{t('மறுமுறையீடு சமர்ப்பி', 'Submit Re-Appeal')}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOAST ON SUCCESSFUL RE-APPEAL */}
      {reappealToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-slideIn">
          <FileCheck size={20} className="text-tvkYellow-300" />
          <div className="text-xs">
            <p className="font-bold">{t('மறுமுறையீடு வெற்றிகரமாகப் பெறப்பட்டது!', 'Re-Appeal Submitted Successfully!')}</p>
            <p className="text-[11px] opacity-90">{t('ஒன்றிய தலைமையின் துரித ஆய்வுக்கு அனுப்பப்பட்டுள்ளது.', 'Forwarded for priority review.')}</p>
          </div>
        </div>
      )}

    </div>
  );
}
