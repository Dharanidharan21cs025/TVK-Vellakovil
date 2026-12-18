'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  AlertCircle,
  Megaphone,
  Image as ImageIcon,
  Activity,
  LogOut,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Trash2,
  Plus,
  UploadCloud,
  Cloud,
  Menu,
  X,
  Eye,
  ExternalLink,
  RefreshCw,
  FileText,
  Save,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { SiteLogo } from '@/components/ui/SiteLogo';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { StatusBadge } from '@/components/StatusBadge';
import {
  getStoredApplications,
  updateApplication,
  deleteApplication,
  getStoredComplaints,
  updateComplaint,
  deleteComplaint,
  getStoredAnnouncements,
  saveAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  getStoredActivities,
  saveActivity,
  deleteActivity,
} from '@/data/storage';
import {
  getSiteMedia,
  saveSiteMedia,
  resetSiteMedia,
  uploadMediaFile,
  SiteMediaConfig,
} from '@/services/mediaService';
import { TVK_WINGS_LIST } from '@/data/wings';
import {
  Application,
  ApplicationStatus,
  Complaint,
  ComplaintStatus,
  AnnouncementItem,
  ActivityItem,
  AdminUser,
} from '@/types';

type AdminTab = 'overview' | 'members' | 'complaints' | 'announcements' | 'media' | 'activities';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();

  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Data States
  const [applications, setApplications] = useState<Application[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [siteMedia, setSiteMedia] = useState<SiteMediaConfig>(getSiteMedia());

  // Member Filters & Modal
  const [memberSearch, setMemberSearch] = useState('');
  const [memberStatusFilter, setMemberStatusFilter] = useState('');
  const [memberWingFilter, setMemberWingFilter] = useState('');
  const [selectedMember, setSelectedMember] = useState<Application | null>(null);
  const [reviewNote, setReviewNote] = useState('');

  // Complaint Filters & Modal
  const [complaintSearch, setComplaintSearch] = useState('');
  const [complaintStatusFilter, setComplaintStatusFilter] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [complaintNote, setComplaintNote] = useState('');
  const [complaintNewStatus, setComplaintNewStatus] = useState<ComplaintStatus>('under_review');

  // New Announcement Form
  const [newAnn, setNewAnn] = useState({
    titleTa: '',
    titleEn: '',
    contentTa: '',
    contentEn: '',
    category: 'general' as AnnouncementItem['category'],
    isFeatured: false,
  });

  // New Activity Form
  const [newAct, setNewAct] = useState({
    titleTa: '',
    titleEn: '',
    locationTa: '',
    locationEn: '',
    descriptionTa: '',
    descriptionEn: '',
    imageUrl: '/images/tamilnadu-farming.jpg',
  });

  // Media Upload State
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    const raw = localStorage.getItem('vkv_admin_session');
    if (!raw) {
      router.push('/admin/login');
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      setAdminUser(parsed.user);
    } catch {
      router.push('/admin/login');
      return;
    }
    refreshAll();
  }, [router]);

  const refreshAll = () => {
    setApplications(getStoredApplications());
    setComplaints(getStoredComplaints());
    setAnnouncements(getStoredAnnouncements());
    setActivities(getStoredActivities());
    setSiteMedia(getSiteMedia());
  };

  const handleLogout = () => {
    localStorage.removeItem('vkv_admin_session');
    router.push('/admin/login');
  };

  // Member Actions
  const handleMemberStatus = (id: string, status: ApplicationStatus) => {
    const updated = updateApplication(id, {
      status,
      reviewNotes: reviewNote || undefined,
      reviewedBy: adminUser?.name || 'Admin',
      reviewedAt: new Date().toISOString(),
    });
    if (updated) {
      setApplications(getStoredApplications());
      setSelectedMember(updated);
      showToast(t('உறுப்பினர் நிலை புதுப்பிக்கப்பட்டது', 'Member status updated'));
    }
  };

  const handleDeleteMember = (id: string) => {
    deleteApplication(id);
    setApplications(getStoredApplications());
    setSelectedMember(null);
    showToast(t('உறுப்பினர் பதிவு நீக்கப்பட்டது', 'Member record deleted'));
  };

  // Complaint Actions
  const handleUpdateComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint) return;
    const updated = updateComplaint(selectedComplaint.id, {
      status: complaintNewStatus,
      adminNotes: complaintNote,
      resolvedAt: complaintNewStatus === 'resolved' ? new Date().toISOString() : undefined,
    });
    if (updated) {
      setComplaints(getStoredComplaints());
      setSelectedComplaint(updated);
      showToast(t('புகார் நிலை புதுப்பிக்கப்பட்டது', 'Complaint status updated'));
    }
  };

  const handleDeleteComplaint = (id: string) => {
    deleteComplaint(id);
    setComplaints(getStoredComplaints());
    setSelectedComplaint(null);
    showToast(t('புகார் நீக்கப்பட்டது', 'Complaint deleted'));
  };

  // Announcement Actions
  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnn.titleTa.trim() && !newAnn.titleEn.trim()) return;
    const item: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      titleTa: newAnn.titleTa || newAnn.titleEn,
      titleEn: newAnn.titleEn || newAnn.titleTa,
      contentTa: newAnn.contentTa || newAnn.contentEn,
      contentEn: newAnn.contentEn || newAnn.contentTa,
      date: new Date().toISOString().split('T')[0],
      category: newAnn.category,
      isFeatured: newAnn.isFeatured,
      published: true,
    };
    saveAnnouncement(item);
    setAnnouncements(getStoredAnnouncements());
    setNewAnn({ titleTa: '', titleEn: '', contentTa: '', contentEn: '', category: 'general', isFeatured: false });
    showToast(t('புதிய அறிவிப்பு வெளியிடப்பட்டது', 'Announcement published'));
  };

  // Media Upload Handler
  const handleMediaUpload = async (
    field: 'heroImage' | 'bannerFarming' | 'bannerTemple' | 'bannerCulture',
    file: File
  ) => {
    setUploadingField(field);
    try {
      const { url, source } = await uploadMediaFile(file);
      const updated = saveSiteMedia({ [field]: url });
      setSiteMedia(updated);
      showToast(
        source === 'cloudinary'
          ? t('Cloudinary-ல் படம் பதிவேற்றப்பட்டது', 'Image uploaded to Cloudinary')
          : t('படம் புதுப்பிக்கப்பட்டது', 'Image updated locally')
      );
    } catch {
      showToast(t('படம் பதிவேற்றுவதில் பிழை', 'Failed to upload image'));
    } finally {
      setUploadingField(null);
    }
  };

  // Activity Actions
  const handleCreateActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAct.titleEn.trim() && !newAct.titleTa.trim()) return;
    const item: ActivityItem = {
      id: `act-${Date.now()}`,
      titleTa: newAct.titleTa || newAct.titleEn,
      titleEn: newAct.titleEn || newAct.titleTa,
      locationTa: newAct.locationTa || newAct.locationEn,
      locationEn: newAct.locationEn || newAct.locationTa,
      descriptionTa: newAct.descriptionTa || newAct.descriptionEn,
      descriptionEn: newAct.descriptionEn || newAct.descriptionTa,
      date: new Date().toISOString().split('T')[0],
      category: 'community',
      imageUrl: newAct.imageUrl || '/images/tamilnadu-farming.jpg',
    };
    saveActivity(item);
    setActivities(getStoredActivities());
    setNewAct({
      titleTa: '',
      titleEn: '',
      locationTa: '',
      locationEn: '',
      descriptionTa: '',
      descriptionEn: '',
      imageUrl: '/images/tamilnadu-farming.jpg',
    });
    showToast(t('களப்பணி சேர்க்கப்பட்டது', 'Activity added'));
  };

  // Filtered Lists
  const filteredMembers = applications.filter((app) => {
    const q = memberSearch.toLowerCase();
    const matchesQ =
      !q ||
      app.fullName.toLowerCase().includes(q) ||
      (app.fullNameTa && app.fullNameTa.toLowerCase().includes(q)) ||
      app.referenceNumber.toLowerCase().includes(q) ||
      app.mobile.includes(q);
    const matchesStatus = !memberStatusFilter || app.status === memberStatusFilter;
    const matchesWing = !memberWingFilter || app.selectedWingId === memberWingFilter;
    return matchesQ && matchesStatus && matchesWing;
  });

  const filteredComplaints = complaints.filter((cmp) => {
    const q = complaintSearch.toLowerCase();
    const matchesQ =
      !q ||
      cmp.name.toLowerCase().includes(q) ||
      cmp.referenceNumber.toLowerCase().includes(q) ||
      cmp.phone.includes(q) ||
      cmp.location.toLowerCase().includes(q);
    const matchesStatus = !complaintStatusFilter || cmp.status === complaintStatusFilter;
    return matchesQ && matchesStatus;
  });

  const navItems: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: t('முகப்பு சுருக்கம்', 'Overview'), icon: LayoutDashboard },
    { id: 'members', label: t('உறுப்பினர்கள்', 'Members'), icon: Users },
    { id: 'complaints', label: t('புகார்கள்', 'Complaints'), icon: AlertCircle },
    { id: 'announcements', label: t('அறிவிப்புகள்', 'Announcements'), icon: Megaphone },
    { id: 'media', label: t('படங்கள் & Cloudinary', 'Website Images'), icon: ImageIcon },
    { id: 'activities', label: t('களப்பணிகள்', 'Activities'), icon: Activity },
  ];

  if (!adminUser) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center text-sm text-zinc-500">
        {t('ஏற்றப்படுகிறது...', 'Loading admin portal...')}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white px-4 py-3 flex items-center justify-between shadow-subtle sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <SiteLogo size="sm" />
          <span className="font-semibold text-sm text-zinc-900">
            {t('நிர்வாக பலகை', 'Admin Portal')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage(language === 'ta' ? 'en' : 'ta')}
            className="px-3 py-1 rounded-xl bg-zinc-100 text-xs font-medium text-zinc-800"
          >
            {language === 'ta' ? 'EN' : 'தமிழ்'}
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl bg-tvkRed-50 text-tvkRed-700"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white shadow-card flex flex-col justify-between p-5 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SiteLogo size="md" />
              <div>
                <h2 className="text-sm font-semibold text-zinc-900">
                  {t('தவெக நிர்வாகம்', 'TVK Admin')}
                </h2>
                <p className="text-xs text-tvkRed-700 font-medium">
                  {t('வெள்ளக்கோவில் கிழக்கு', 'Vellakovil East')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-xl bg-zinc-100 text-zinc-600"
            >
              <X size={16} />
            </button>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-tvkRed-700 text-white shadow-redGlow'
                      : 'text-zinc-600 hover:bg-tvkRed-50 hover:text-tvkRed-700'
                  }`}
                >
                  <Icon size={17} className={active ? 'text-tvkYellow-400' : ''} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-4">
          <div className="flex items-center justify-between bg-zinc-100 p-1 rounded-xl text-xs">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`flex-1 py-1.5 rounded-xl font-medium transition cursor-pointer ${
                language === 'en' ? 'bg-tvkRed-700 text-white' : 'text-zinc-600'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              className={`flex-1 py-1.5 rounded-xl font-medium transition cursor-pointer font-tamil ${
                language === 'ta' ? 'bg-tvkRed-700 text-white' : 'text-zinc-600'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-300 text-tvkRed-950 text-xs font-medium transition"
          >
            <ExternalLink size={14} />
            <span>{t('பொது இணையதளம்', 'View Public Site')}</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-100 hover:bg-tvkRed-50 text-zinc-700 hover:text-tvkRed-700 text-xs font-medium transition cursor-pointer"
          >
            <LogOut size={14} />
            <span>{t('வெளியேறு', 'Sign Out')}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-8 overflow-x-hidden">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-900">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
            <p className="text-sm text-zinc-500">
              {t('வரவேற்கிறோம்,', 'Welcome,')} {adminUser.name}
            </p>
          </div>
          <button
            type="button"
            onClick={refreshAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white shadow-subtle hover:bg-tvkYellow-50 text-xs font-medium text-zinc-700 transition cursor-pointer w-fit"
          >
            <RefreshCw size={14} className="text-tvkRed-700" />
            <span>{t('புதுப்பி', 'Refresh Data')}</span>
          </button>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              <div className="glass-card rounded-xl p-6 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center">
                  <Users size={20} />
                </div>
                <p className="text-xs text-zinc-500 font-medium">
                  {t('மொத்த உறுப்பினர்கள்', 'Total Members')}
                </p>
                <p className="text-3xl font-semibold text-zinc-900">{applications.length}</p>
                <p className="text-xs text-emerald-700">
                  {applications.filter((a) => a.status === 'approved').length}{' '}
                  {t('ஒப்புதல் பெற்றவர்கள்', 'Approved')}
                </p>
              </div>

              <div className="glass-card rounded-xl p-6 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-tvkYellow-100 text-tvkRed-800 flex items-center justify-center">
                  <AlertCircle size={20} />
                </div>
                <p className="text-xs text-zinc-500 font-medium">
                  {t('பொதுமக்கள் புகார்கள்', 'Civic Complaints')}
                </p>
                <p className="text-3xl font-semibold text-zinc-900">{complaints.length}</p>
                <p className="text-xs text-tvkRed-700">
                  {complaints.filter((c) => c.status !== 'resolved').length}{' '}
                  {t('நிலுவையில்', 'Open / Active')}
                </p>
              </div>

              <div className="glass-card rounded-xl p-6 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-tvkRed-50 text-tvkRed-700 flex items-center justify-center">
                  <Megaphone size={20} />
                </div>
                <p className="text-xs text-zinc-500 font-medium">
                  {t('அறிவிப்புகள்', 'Announcements')}
                </p>
                <p className="text-3xl font-semibold text-zinc-900">{announcements.length}</p>
                <p className="text-xs text-zinc-500">
                  {announcements.filter((a) => a.published).length} {t('வெளியிடப்பட்டவை', 'Published')}
                </p>
              </div>

              <div className="glass-card rounded-xl p-6 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-tvkYellow-100 text-tvkRed-800 flex items-center justify-center">
                  <Activity size={20} />
                </div>
                <p className="text-xs text-zinc-500 font-medium">
                  {t('களப்பணிகள்', 'Ground Activities')}
                </p>
                <p className="text-3xl font-semibold text-zinc-900">{activities.length}</p>
                <p className="text-xs text-zinc-500">
                  {t('28 அணிகள்', 'Across 28 Wings')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MEMBERS TAB */}
        {activeTab === 'members' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="glass-card rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="relative">
                <Search size={16} className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  placeholder={t('பெயர் / எண் தேடு...', 'Search name or ref...')}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-50 text-sm outline-none"
                />
              </div>

              <CustomSelect
                value={memberStatusFilter}
                onChange={setMemberStatusFilter}
                options={[
                  { value: '', label: t('அனைத்து நிலைகளும்', 'All Statuses') },
                  { value: 'pending', label: t('நிலுவையில்', 'Pending') },
                  { value: 'under_review', label: t('பரிசீலனையில்', 'Under Review') },
                  { value: 'approved', label: t('ஒப்புதல்', 'Approved') },
                  { value: 'rejected', label: t('நிராகரிக்கப்பட்டது', 'Rejected') },
                ]}
                placeholder={t('நிலையைத் தேர்ந்தெடுக்கவும்', 'Select Status')}
              />

              <CustomSelect
                value={memberWingFilter}
                onChange={setMemberWingFilter}
                searchable
                options={[
                  { value: '', label: t('அனைத்து அணிகளும்', 'All 28 Wings') },
                  ...TVK_WINGS_LIST.map((w) => ({
                    value: w.id,
                    label: `#${w.number} ${language === 'ta' ? w.nameTa : w.nameEn}`,
                  })),
                ]}
                placeholder={t('அணியைத் தேர்ந்தெடுக்கவும்', 'Select Wing')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredMembers.map((app) => (
                <div key={app.id} className="glass-card rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-medium text-tvkRed-700">{app.referenceNumber}</span>
                        <h3 className="text-base font-semibold text-zinc-900">
                          {language === 'ta' ? app.fullNameTa || app.fullName : app.fullName}
                        </h3>
                        <p className="text-xs text-zinc-500">
                          {language === 'ta' ? app.selectedWingNameTa : app.selectedWingNameEn}
                        </p>
                      </div>
                      <StatusBadge status={app.status} size="sm" showTamil={language === 'ta'} />
                    </div>
                    <div className="text-xs text-zinc-600 space-y-1">
                      <p>{app.mobile}</p>
                      <p className="truncate">{app.panchayatOrWard}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMember(app);
                        setReviewNote(app.reviewNotes || '');
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye size={14} />
                      <span>{t('பார்வையிடு', 'Review')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMember(app.id)}
                      className="p-2.5 rounded-xl bg-zinc-100 hover:bg-tvkRed-50 text-zinc-500 hover:text-tvkRed-700 cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COMPLAINTS TAB */}
        {activeTab === 'complaints' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="glass-card rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <Search size={16} className="text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={complaintSearch}
                  onChange={(e) => setComplaintSearch(e.target.value)}
                  placeholder={t('புகார் எண் / பெயர் தேடு...', 'Search complaint ref or name...')}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-50 text-sm outline-none"
                />
              </div>

              <CustomSelect
                value={complaintStatusFilter}
                onChange={setComplaintStatusFilter}
                options={[
                  { value: '', label: t('அனைத்து நிலைகளும்', 'All Statuses') },
                  { value: 'submitted', label: t('சமர்ப்பிக்கப்பட்டது', 'Submitted') },
                  { value: 'under_review', label: t('பரிசீலனையில்', 'Under Review') },
                  { value: 'field_inspection', label: t('கள ஆய்வு', 'Field Inspection') },
                  { value: 'action_taken', label: t('நடவடிக்கை எடுக்கப்பட்டது', 'Action Taken') },
                  { value: 'resolved', label: t('தீர்வு காணப்பட்டது', 'Resolved') },
                ]}
                placeholder={t('புகார் நிலையைத் தேர்ந்தெடுக்கவும்', 'Select Complaint Status')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredComplaints.map((cmp) => (
                <div key={cmp.id} className="glass-card rounded-xl p-6 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-medium text-tvkRed-700">{cmp.referenceNumber}</span>
                      <h3 className="text-base font-semibold text-zinc-900">{cmp.name}</h3>
                      <p className="text-xs text-zinc-500">
                        {language === 'ta' ? cmp.categoryLabelTa : cmp.categoryLabelEn} • {cmp.panchayat}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-xl bg-tvkYellow-100 text-tvkRed-800 text-xs font-medium">
                      {cmp.status}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600 line-clamp-2">{cmp.description}</p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedComplaint(cmp);
                        setComplaintNewStatus(cmp.status);
                        setComplaintNote(cmp.adminNotes || '');
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white text-xs font-medium cursor-pointer"
                    >
                      {t('நடவடிக்கை எடு', 'Process Complaint')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteComplaint(cmp.id)}
                      className="p-2.5 rounded-xl bg-zinc-100 hover:bg-tvkRed-50 text-zinc-500 hover:text-tvkRed-700 cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANNOUNCEMENTS TAB */}
        {activeTab === 'announcements' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            <div className="lg:col-span-5">
              <form onSubmit={handleCreateAnnouncement} className="glass-card rounded-xl p-6 space-y-4">
                <h3 className="text-base font-semibold text-zinc-900 flex items-center gap-2">
                  <Plus size={18} className="text-tvkRed-700" />
                  <span>{t('புதிய அறிவிப்பு உருவாக்கு', 'Create Announcement')}</span>
                </h3>

                <input
                  type="text"
                  value={newAnn.titleEn}
                  onChange={(e) => setNewAnn({ ...newAnn, titleEn: e.target.value })}
                  placeholder={t('தலைப்பு (ஆங்கிலம்)', 'Title (English)')}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
                />
                <input
                  type="text"
                  value={newAnn.titleTa}
                  onChange={(e) => setNewAnn({ ...newAnn, titleTa: e.target.value })}
                  placeholder={t('தலைப்பு (தமிழ்)', 'Title (Tamil)')}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none font-tamil"
                />
                <CustomSelect
                  value={newAnn.category}
                  onChange={(val) =>
                    setNewAnn({ ...newAnn, category: val as AnnouncementItem['category'] })
                  }
                  options={[
                    { value: 'general', label: t('பொது', 'General') },
                    { value: 'registration', label: t('உறுப்பினர் சேர்க்கை', 'Registration') },
                    { value: 'urgent', label: t('அவசரம்', 'Urgent') },
                    { value: 'event', label: t('நிகழ்வு', 'Event') },
                  ]}
                  placeholder={t('வகை தேர்வு', 'Select Category')}
                />
                <textarea
                  rows={3}
                  value={newAnn.contentEn}
                  onChange={(e) => setNewAnn({ ...newAnn, contentEn: e.target.value })}
                  placeholder={t('விவரம் (ஆங்கிலம்)', 'Content (English)')}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
                />
                <textarea
                  rows={3}
                  value={newAnn.contentTa}
                  onChange={(e) => setNewAnn({ ...newAnn, contentTa: e.target.value })}
                  placeholder={t('விவரம் (தமிழ்)', 'Content (Tamil)')}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none font-tamil"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white text-sm font-medium shadow-redGlow cursor-pointer"
                >
                  {t('அறிவிப்பை வெளியிடு', 'Publish Announcement')}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {announcements.map((ann) => (
                <div key={ann.id} className="glass-card rounded-xl p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-xl bg-tvkYellow-100 text-tvkRed-800 text-xs font-medium">
                        {ann.category}
                      </span>
                      <span className="text-xs text-zinc-400">{ann.date}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-zinc-900">
                      {language === 'ta' ? ann.titleTa : ann.titleEn}
                    </h4>
                    <p className="text-xs text-zinc-600 line-clamp-2">
                      {language === 'ta' ? ann.contentTa : ann.contentEn}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        updateAnnouncement(ann.id, { published: !ann.published });
                        setAnnouncements(getStoredAnnouncements());
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${
                        ann.published
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-zinc-100 text-zinc-500'
                      }`}
                    >
                      {ann.published ? t('வெளியிடப்பட்டது', 'Live') : t('மறைக்கப்பட்டது', 'Hidden')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteAnnouncement(ann.id);
                        setAnnouncements(getStoredAnnouncements());
                      }}
                      className="p-2 rounded-xl bg-zinc-100 hover:bg-tvkRed-50 text-zinc-500 hover:text-tvkRed-700 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WEBSITE IMAGES & CLOUDINARY TAB */}
        {activeTab === 'media' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="glass-card rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2.5">
                  <Cloud size={20} className="text-tvkRed-700" />
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900">
                      {t('Cloudinary இணைப்பு அமைப்பு', 'Cloudinary Storage Configuration')}
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {t(
                        'எதிர்காலத்தில் Cloudinary இணைக்க Cloud Name மற்றும் Upload Preset-ஐ இங்கே சேமிக்கலாம்.',
                        'Configure your Cloudinary Cloud Name and unsigned Upload Preset for cloud image hosting.'
                      )}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const reset = resetSiteMedia();
                    setSiteMedia(reset);
                    showToast(t('இயல்புநிலை படங்கள் மீட்டமைக்கப்பட்டன', 'Reset to default images'));
                  }}
                  className="px-4 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-xs font-medium text-zinc-700 cursor-pointer"
                >
                  {t('இயல்புநிலைக்கு மீட்டமை', 'Reset Defaults')}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={siteMedia.cloudinaryCloudName || ''}
                  onChange={(e) =>
                    setSiteMedia({ ...siteMedia, cloudinaryCloudName: e.target.value })
                  }
                  placeholder={t('Cloudinary Cloud Name', 'Cloudinary Cloud Name')}
                  className="px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
                />
                <input
                  type="text"
                  value={siteMedia.cloudinaryUploadPreset || ''}
                  onChange={(e) =>
                    setSiteMedia({ ...siteMedia, cloudinaryUploadPreset: e.target.value })
                  }
                  placeholder={t('Upload Preset', 'Unsigned Upload Preset')}
                  className="px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  saveSiteMedia(siteMedia);
                  showToast(t('அமைப்பு சேமிக்கப்பட்டது', 'Cloudinary settings saved'));
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tvkRed-700 text-white text-xs font-medium cursor-pointer"
              >
                <Save size={14} />
                <span>{t('அமைப்பைச் சேமி', 'Save Configuration')}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(
                [
                  { key: 'bannerTemple', label: t('திருக்கோயில் பேனர் படம்', 'Temple Banner Image') },
                  { key: 'bannerFarming', label: t('வேளாண்மை பேனர் படம்', 'Farming Banner Image') },
                  { key: 'bannerCulture', label: t('கிராமிய கலாச்சாரப் படம்', 'Village Culture Banner') },
                ] as const
              ).map((item) => (
                <div key={item.key} className="glass-card rounded-xl overflow-hidden flex flex-col justify-between">
                  <div className="h-44 bg-zinc-100 relative">
                    <img
                      src={siteMedia[item.key]}
                      alt={item.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <h4 className="text-sm font-semibold text-zinc-900">{item.label}</h4>
                    <label className="w-full py-2.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-300 text-tvkRed-950 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer">
                      <UploadCloud size={15} />
                      <span>
                        {uploadingField === item.key
                          ? t('பதிவேற்றுகிறது...', 'Uploading...')
                          : t('புதிய படம் பதிவேற்று', 'Upload New Image')}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleMediaUpload(item.key, file);
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ACTIVITIES TAB */}
        {activeTab === 'activities' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            <div className="lg:col-span-5">
              <form onSubmit={handleCreateActivity} className="glass-card rounded-xl p-6 space-y-4">
                <h3 className="text-base font-semibold text-zinc-900 flex items-center gap-2">
                  <Plus size={18} className="text-tvkRed-700" />
                  <span>{t('புதிய களப்பணி சேர்', 'Add Ground Activity')}</span>
                </h3>
                <input
                  type="text"
                  value={newAct.titleEn}
                  onChange={(e) => setNewAct({ ...newAct, titleEn: e.target.value })}
                  placeholder={t('தலைப்பு (ஆங்கிலம்)', 'Activity Title (English)')}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
                />
                <input
                  type="text"
                  value={newAct.titleTa}
                  onChange={(e) => setNewAct({ ...newAct, titleTa: e.target.value })}
                  placeholder={t('தலைப்பு (தமிழ்)', 'Activity Title (Tamil)')}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none font-tamil"
                />
                <input
                  type="text"
                  value={newAct.locationEn}
                  onChange={(e) => setNewAct({ ...newAct, locationEn: e.target.value })}
                  placeholder={t('இடம்', 'Location')}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
                />
                <textarea
                  rows={3}
                  value={newAct.descriptionEn}
                  onChange={(e) => setNewAct({ ...newAct, descriptionEn: e.target.value })}
                  placeholder={t('விவரம்', 'Description')}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white text-sm font-medium shadow-redGlow cursor-pointer"
                >
                  {t('களப்பணியைச் சேமி', 'Save Activity')}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {activities.map((act) => (
                <div key={act.id} className="glass-card rounded-xl p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={act.imageUrl}
                      alt={act.titleEn}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-zinc-900 truncate">
                        {language === 'ta' ? act.titleTa : act.titleEn}
                      </h4>
                      <p className="text-xs text-zinc-500">
                        {language === 'ta' ? act.locationTa : act.locationEn} • {act.date}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteActivity(act.id);
                      setActivities(getStoredActivities());
                    }}
                    className="p-2.5 rounded-xl bg-zinc-100 hover:bg-tvkRed-50 text-zinc-500 hover:text-tvkRed-700 cursor-pointer shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* MEMBER REVIEW MODAL */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-none flex items-center justify-center p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-cardHover animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-medium text-tvkRed-700">{selectedMember.referenceNumber}</span>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {language === 'ta' ? selectedMember.fullNameTa || selectedMember.fullName : selectedMember.fullName}
                </h3>
                <p className="text-xs text-zinc-500">{selectedMember.mobile}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="p-2 rounded-xl bg-zinc-100 text-zinc-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="text-xs text-zinc-600 space-y-1.5 bg-zinc-50 p-4 rounded-xl">
              <p>{selectedMember.panchayatOrWard}</p>
              <p>{language === 'ta' ? selectedMember.selectedWingNameTa : selectedMember.selectedWingNameEn}</p>
              <p>{selectedMember.address}</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                {t('நிர்வாகி குறிப்பு', 'Admin Review Note')}
              </label>
              <textarea
                rows={2}
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                placeholder="abc..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleMemberStatus(selectedMember.id, 'approved')}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 size={14} />
                <span>{t('ஒப்புதல்', 'Approve')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleMemberStatus(selectedMember.id, 'under_review')}
                className="flex-1 py-2.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-300 text-tvkRed-950 text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Clock size={14} />
                <span>{t('பரிசீலனை', 'Review')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleMemberStatus(selectedMember.id, 'rejected')}
                className="flex-1 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <XCircle size={14} />
                <span>{t('நிராகரி', 'Reject')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMPLAINT PROCESS MODAL */}
      {selectedComplaint && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-none flex items-center justify-center p-4"
          onClick={() => setSelectedComplaint(null)}
        >
          <form
            onSubmit={handleUpdateComplaint}
            className="bg-white rounded-xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-cardHover animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-medium text-tvkRed-700">{selectedComplaint.referenceNumber}</span>
                <h3 className="text-lg font-semibold text-zinc-900">{selectedComplaint.name}</h3>
                <p className="text-xs text-zinc-500">{selectedComplaint.phone}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedComplaint(null)}
                className="p-2 rounded-xl bg-zinc-100 text-zinc-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-zinc-600 bg-zinc-50 p-4 rounded-xl">
              {selectedComplaint.description}
            </p>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                {t('புகார் நிலை', 'Complaint Status')}
              </label>
              <CustomSelect
                value={complaintNewStatus}
                onChange={(val) => setComplaintNewStatus(val as ComplaintStatus)}
                options={[
                  { value: 'submitted', label: t('சமர்ப்பிக்கப்பட்டது', 'Submitted') },
                  { value: 'under_review', label: t('பரிசீலனையில்', 'Under Review') },
                  { value: 'field_inspection', label: t('கள ஆய்வு', 'Field Inspection') },
                  { value: 'action_taken', label: t('நடவடிக்கை எடுக்கப்பட்டது', 'Action Taken') },
                  { value: 'resolved', label: t('தீர்வு காணப்பட்டது', 'Resolved') },
                ]}
                placeholder={t('நிலையைத் தேர்ந்தெடுக்கவும்', 'Select Status')}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                {t('தீர்வு குறிப்பு', 'Resolution Note')}
              </label>
              <textarea
                rows={3}
                value={complaintNote}
                onChange={(e) => setComplaintNote(e.target.value)}
                placeholder="abc..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white text-sm font-medium shadow-redGlow cursor-pointer"
            >
              {t('புதுப்பிப்பைச் சேமி', 'Save Update')}
            </button>
          </form>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-tvkRed-700 text-white px-5 py-3 rounded-xl shadow-cardHover flex items-center gap-2 text-xs font-medium animate-fadeIn">
          <CheckCircle2 size={16} className="text-tvkYellow-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
