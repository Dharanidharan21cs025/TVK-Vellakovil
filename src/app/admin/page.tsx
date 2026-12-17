'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Users, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Download, 
  Eye, 
  ShieldCheck, 
  LogOut, 
  Calendar, 
  Megaphone, 
  Plus, 
  ExternalLink,
  X,
  FileSpreadsheet,
  Layers,
  RefreshCw,
  Printer,
  AlertCircle,
  AlertTriangle,
  Building2,
  MapPin,
  Phone,
  PhoneCall,
  Edit3,
  Save,
  Trash2,
  Check,
  CreditCard,
  UserPlus,
  FileText,
  Image as ImageIcon,
  Globe,
  HeartHandshake,
  MessageSquare
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { 
  getStoredApplications, 
  saveApplication,
  updateApplication, 
  deleteApplication,
  getStoredAnnouncements, 
  saveAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  getStoredComplaints,
  saveComplaint,
  updateComplaint,
  deleteComplaint,
  getStoredActivities,
  saveActivity,
  updateActivity,
  deleteActivity,
  generateReferenceNumber,
  generateComplaintReferenceNumber
} from '@/data/storage';
import { Application, ApplicationStatus, AnnouncementItem, AdminUser, Complaint, ComplaintStatus, ActivityItem } from '@/types';
import { StatusBadge } from '@/components/StatusBadge';
import { MemberIdCard } from '@/components/MemberIdCard';
import { INITIAL_ADMIN_USERS } from '@/data/mockData';
import { TVK_WINGS_LIST } from '@/data/wings';
import { VELLAKOVIL_EAST_PANCHAYATS } from '@/data/panchayats';

function buildSmsHref(phone: string, body: string): string {
  const digits = phone.replace(/\D/g, '').slice(-10);
  const target = digits.length === 10 ? `+91${digits}` : digits || phone;
  return `sms:${target}?body=${encodeURIComponent(body)}`;
}

function buildMemberSmsBody(app: Application): string {
  const statusText =
    app.status === 'approved'
      ? 'Approved (ஒப்புதல் அளிக்கப்பட்டது)'
      : app.status === 'rejected'
      ? 'Rejected (நிராகரிக்கப்பட்டது)'
      : app.status === 'under_review'
      ? 'Under Review (பரிசீலனையில் உள்ளது)'
      : 'Submitted (பதிவு செய்யப்பட்டது)';

  return `Vanakkam ${app.fullName}, Welcome to TVK Vellakovil East Union! Ref: ${app.referenceNumber}, Wing: ${app.selectedWingNameTa} (${app.selectedWingNameEn}). Status: ${statusText}.`;
}

function buildComplaintSmsBody(cmp: Complaint): string {
  const statusMap: Record<ComplaintStatus, string> = {
    submitted: 'Submitted (பதிவு செய்யப்பட்டது)',
    under_review: 'Under Review (பரிசீலனையில்)',
    field_inspection: 'Field Inspection (கள ஆய்வு)',
    action_taken: 'Action Forwarded (நடவடிக்கை எடுக்கப்பட்டது)',
    resolved: 'Resolved (தீர்வு காணப்பட்டது)',
  };

  const noteSuffix = cmp.adminNotes ? ` Note: ${cmp.adminNotes}` : '';
  return `Vanakkam ${cmp.name}, update on your TVK Vellakovil East complaint (${cmp.referenceNumber}): Status is now ${statusMap[cmp.status]}.${noteSuffix}`;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();

  // Admin Auth State
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Active module tab
  const [activeTab, setActiveTab] = useState<'applications' | 'complaints' | 'activities' | 'announcements'>('applications');

  // Applications data & filters
  const [applications, setApplications] = useState<Application[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [wingFilter, setWingFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');

  // Selected Application for Review / Edit Modal
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [isEditingApp, setIsEditingApp] = useState(false);
  const [appEditData, setAppEditData] = useState({
    fullName: '',
    fullNameTa: '',
    mobile: '',
    selectedWingId: '',
    panchayatOrWard: '',
    address: '',
    voterIdNumber: '',
    tvkMembershipNumber: '',
    status: 'approved' as ApplicationStatus,
    reviewNotes: '',
  });
  const [updatingAppSuccess, setUpdatingAppSuccess] = useState(false);

  // Add Member Modal State
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [newMember, setNewMember] = useState({
    fullName: '',
    mobile: '',
    selectedWingId: 'women-wing',
    panchayatId: 'velampalayam',
    wardNumber: 1,
    village: 'முருகம் பாளையம்',
    voterIdNumber: '',
    address: '',
    status: 'approved' as ApplicationStatus,
    reviewNotes: 'Admin enrolled.',
  });

  // Complaints state & filters
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [complaintSearch, setComplaintSearch] = useState('');
  const [complaintStatusFilter, setComplaintStatusFilter] = useState<'all' | ComplaintStatus>('all');
  const [complaintCatFilter, setComplaintCatFilter] = useState<string>('all');
  const [complaintTypeFilter, setComplaintTypeFilter] = useState<'all' | 'direct' | 'reappeal'>('all');
  
  // Selected Complaint for Inspect / Edit Modal
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isEditingComplaint, setIsEditingComplaint] = useState(false);
  const [complaintEditData, setComplaintEditData] = useState({
    name: '',
    phone: '',
    panchayat: '',
    location: '',
    category: 'roads' as Complaint['category'],
    description: '',
    status: 'submitted' as ComplaintStatus,
    assignedWing: '',
    adminNotes: '',
  });
  const [updatingComplaintSuccess, setUpdatingComplaintSuccess] = useState(false);

  // Add Complaint Modal State
  const [showAddComplaintModal, setShowAddComplaintModal] = useState(false);
  const [newComplaintForm, setNewComplaintForm] = useState({
    name: '',
    phone: '',
    panchayatId: 'velampalayam',
    wardNumber: 1,
    village: 'முருகம் பாளையம்',
    location: '',
    category: 'roads' as Complaint['category'],
    description: '',
    status: 'submitted' as ComplaintStatus,
    assignedWing: 'வெள்ளக்கோவில் கிழக்கு ஒன்றிய செயலகம்',
  });

  // Announcements
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [showAddAnnModal, setShowAddAnnModal] = useState(false);
  const [editingAnn, setEditingAnn] = useState<AnnouncementItem | null>(null);
  const [newAnn, setNewAnn] = useState({
    titleTa: '',
    titleEn: '',
    contentTa: '',
    contentEn: '',
    category: 'registration' as const,
    isFeatured: true,
  });

  // Activities (களப்பணிகள்) Management State
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [activitySearch, setActivitySearch] = useState('');
  const [activityCatFilter, setActivityCatFilter] = useState('all');
  const [showAddActivityModal, setShowAddActivityModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState<ActivityItem | null>(null);
  const [newActivityForm, setNewActivityForm] = useState({
    titleTa: '',
    titleEn: '',
    date: '2026-11-24',
    locationTa: 'வேலம்பாளையம் ஊராட்சி',
    locationEn: 'Velampalayam Panchayat',
    descriptionTa: '',
    descriptionEn: '',
    category: 'சமூக சேவை / Community Aid',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
    participantsCount: 25,
    wingTagTa: 'தொண்டரணி & இளைஞரணி',
    wingTagEn: 'Cadre & Youth Wing',
  });

  // Check authentication
  useEffect(() => {
    const sessionRaw = localStorage.getItem('vkv_admin_session');
    if (!sessionRaw) {
      router.push('/admin/login');
      return;
    }
    try {
      const parsed = JSON.parse(sessionRaw);
      setCurrentUser(parsed.user);
    } catch {
      router.push('/admin/login');
    }
    setAuthChecked(true);

    // Load data
    setApplications(getStoredApplications());
    setAnnouncements(getStoredAnnouncements());
    setComplaints(getStoredComplaints());
    setActivities(getStoredActivities());
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('vkv_admin_session');
    router.push('/admin/login');
  };

  const handleSwitchUser = (user: AdminUser) => {
    setCurrentUser(user);
    localStorage.setItem('vkv_admin_session', JSON.stringify({
      user,
      loginTime: new Date().toISOString(),
    }));
  };

  // Open Member Modal
  const handleOpenAppModal = (app: Application) => {
    setSelectedApp(app);
    setIsEditingApp(false);
    setUpdatingAppSuccess(false);
    setAppEditData({
      fullName: app.fullName,
      fullNameTa: app.fullNameTa || '',
      mobile: app.mobile,
      selectedWingId: app.selectedWingId,
      panchayatOrWard: app.panchayatOrWard,
      address: app.address,
      voterIdNumber: app.voterIdNumber || app.tvkMembershipNumber || '',
      tvkMembershipNumber: app.tvkMembershipNumber || app.voterIdNumber || '',
      status: app.status,
      reviewNotes: app.reviewNotes || '',
    });
  };

  // Save Member Edits
  const handleSaveMemberEdits = () => {
    if (!selectedApp || !currentUser) return;

    const wing = TVK_WINGS_LIST.find(w => w.id === appEditData.selectedWingId) || TVK_WINGS_LIST[0];
    const voterId = appEditData.voterIdNumber.trim() || appEditData.tvkMembershipNumber.trim();

    const updated = updateApplication(selectedApp.id, {
      fullName: appEditData.fullName.trim(),
      fullNameTa: appEditData.fullNameTa.trim() || undefined,
      mobile: appEditData.mobile.trim(),
      selectedWingId: wing.id,
      selectedWingNameTa: wing.nameTa,
      selectedWingNameEn: wing.nameEn,
      panchayatOrWard: appEditData.panchayatOrWard.trim(),
      address: appEditData.address.trim(),
      voterIdNumber: voterId || undefined,
      tvkMembershipNumber: voterId || undefined,
      status: appEditData.status,
      reviewNotes: appEditData.reviewNotes.trim() || undefined,
      reviewedBy: currentUser.name,
      reviewedAt: new Date().toISOString(),
      auditTrail: [
        ...(selectedApp.auditTrail || []),
        {
          action: `Member Details Updated by Admin (${currentUser.name})`,
          performedBy: `${currentUser.name} (${currentUser.titleTa})`,
          timestamp: new Date().toISOString(),
          note: `Status: ${appEditData.status}, Wing: ${wing.nameTa}`,
        },
      ],
    });

    if (updated) {
      setSelectedApp(updated);
      setApplications(getStoredApplications());
      setIsEditingApp(false);
      setUpdatingAppSuccess(true);
      setTimeout(() => setUpdatingAppSuccess(false), 3000);
    }
  };

  // Delete Member
  const handleDeleteMember = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (confirm(t('இந்த உறுப்பினரை நீக்க உறுதிப்படுத்துகிறீர்களா?', 'Are you sure you want to delete this member?'))) {
      deleteApplication(id);
      setApplications(getStoredApplications());
      if (selectedApp?.id === id) setSelectedApp(null);
    }
  };

  // Add Member Submit
  const handleAddMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.fullName.trim() || !newMember.mobile.trim()) return;

    const wing = TVK_WINGS_LIST.find(w => w.id === newMember.selectedWingId) || TVK_WINGS_LIST[0];
    const p = VELLAKOVIL_EAST_PANCHAYATS.find(item => item.id === newMember.panchayatId) || VELLAKOVIL_EAST_PANCHAYATS[0];
    const panchayatSummary = `${language === 'ta' ? p.nameTa : p.nameEn} • ${language === 'ta' ? `வார்டு ${newMember.wardNumber}` : `Ward ${newMember.wardNumber}`} • ${newMember.village}`;

    const createdApp: Application = {
      id: `tvk-${Date.now()}`,
      referenceNumber: generateReferenceNumber(),
      isTvkMember: true,
      selectedWingId: wing.id,
      selectedWingNameTa: wing.nameTa,
      selectedWingNameEn: wing.nameEn,
      fullName: newMember.fullName.trim(),
      mobile: newMember.mobile.trim(),
      address: newMember.address.trim() || `${newMember.village}, ${p.nameTa}`,
      panchayatOrWard: panchayatSummary,
      panchayatId: p.id,
      wardNumber: newMember.wardNumber,
      villageHamlet: newMember.village,
      voterIdNumber: newMember.voterIdNumber.trim().toUpperCase() || undefined,
      tvkMembershipNumber: newMember.voterIdNumber.trim().toUpperCase() || undefined,
      status: newMember.status,
      consentAgreed: true,
      submissionDate: new Date().toISOString(),
      reviewNotes: newMember.reviewNotes.trim() || 'Directly enrolled by Admin.',
      reviewedBy: currentUser?.name || 'Admin',
      reviewedAt: new Date().toISOString(),
      auditTrail: [
        {
          action: 'Directly Enrolled by Admin',
          performedBy: currentUser?.name || 'Admin',
          timestamp: new Date().toISOString(),
        },
      ],
    };

    saveApplication(createdApp);
    setApplications(getStoredApplications());
    setShowAddMemberModal(false);
    setNewMember({
      fullName: '',
      mobile: '',
      selectedWingId: 'women-wing',
      panchayatId: 'velampalayam',
      wardNumber: 1,
      village: 'முருகம் பாளையம்',
      voterIdNumber: '',
      address: '',
      status: 'approved',
      reviewNotes: 'Admin enrolled.',
    });
  };

  // Open Complaint Modal
  const handleOpenComplaintModal = (cmp: Complaint) => {
    setSelectedComplaint(cmp);
    setIsEditingComplaint(false);
    setUpdatingComplaintSuccess(false);
    setComplaintEditData({
      name: cmp.name,
      phone: cmp.phone,
      panchayat: cmp.panchayat,
      location: cmp.location,
      category: cmp.category,
      description: cmp.description,
      status: cmp.status,
      assignedWing: cmp.assignedWing || 'வெள்ளக்கோவில் கிழக்கு ஒன்றிய செயலகம்',
      adminNotes: cmp.adminNotes || '',
    });
  };

  // Save Complaint Edits
  const handleSaveComplaintEdits = () => {
    if (!selectedComplaint) return;

    const updated = updateComplaint(selectedComplaint.id, {
      name: complaintEditData.name.trim(),
      phone: complaintEditData.phone.trim(),
      panchayat: complaintEditData.panchayat.trim(),
      location: complaintEditData.location.trim(),
      category: complaintEditData.category,
      description: complaintEditData.description.trim(),
      status: complaintEditData.status,
      assignedWing: complaintEditData.assignedWing.trim(),
      adminNotes: complaintEditData.adminNotes.trim() || undefined,
      resolvedAt: complaintEditData.status === 'resolved' ? new Date().toISOString() : undefined,
    });

    if (updated) {
      setSelectedComplaint(updated);
      setComplaints(getStoredComplaints());
      setIsEditingComplaint(false);
      setUpdatingComplaintSuccess(true);
      setTimeout(() => setUpdatingComplaintSuccess(false), 3000);
    }
  };

  // Delete Complaint
  const handleDeleteComplaint = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (confirm(t('இந்த புகாரை நீக்க உறுதிப்படுத்துகிறீர்களா?', 'Are you sure you want to delete this complaint?'))) {
      deleteComplaint(id);
      setComplaints(getStoredComplaints());
      if (selectedComplaint?.id === id) setSelectedComplaint(null);
    }
  };

  // Add Complaint Submit
  const handleAddComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComplaintForm.name.trim() || !newComplaintForm.phone.trim() || !newComplaintForm.description.trim()) return;

    const p = VELLAKOVIL_EAST_PANCHAYATS.find(item => item.id === newComplaintForm.panchayatId) || VELLAKOVIL_EAST_PANCHAYATS[0];
    const panchayatSummary = `${language === 'ta' ? p.nameTa : p.nameEn} • ${language === 'ta' ? `வார்டு ${newComplaintForm.wardNumber}` : `Ward ${newComplaintForm.wardNumber}`} • ${newComplaintForm.village}`;

    const createdCmp: Complaint = {
      id: `cmp-${Date.now()}`,
      referenceNumber: generateComplaintReferenceNumber(),
      name: newComplaintForm.name.trim(),
      phone: newComplaintForm.phone.trim(),
      panchayat: panchayatSummary,
      panchayatId: p.id,
      wardNumber: newComplaintForm.wardNumber,
      villageHamlet: newComplaintForm.village,
      location: newComplaintForm.location.trim() || newComplaintForm.village,
      category: newComplaintForm.category,
      categoryLabelTa: newComplaintForm.category === 'roads' ? 'சாலை பராமரிப்பு' : newComplaintForm.category === 'water' ? 'குடிநீர் வசதி' : 'பொது சேவை',
      categoryLabelEn: 'Civic Service',
      description: newComplaintForm.description.trim(),
      status: newComplaintForm.status,
      submissionDate: new Date().toISOString(),
      assignedWing: newComplaintForm.assignedWing.trim(),
    };

    saveComplaint(createdCmp);
    setComplaints(getStoredComplaints());
    setShowAddComplaintModal(false);
    setNewComplaintForm({
      name: '',
      phone: '',
      panchayatId: 'velampalayam',
      wardNumber: 1,
      village: 'முருகம் பாளையம்',
      location: '',
      category: 'roads',
      description: '',
      status: 'submitted',
      assignedWing: 'வெள்ளக்கோவில் கிழக்கு ஒன்றிய செயலகம்',
    });
  };

  // Announcements Handlers
  const handleAddAnnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnn.titleTa.trim() || !newAnn.contentTa.trim()) return;

    const createdAnn: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      titleTa: newAnn.titleTa,
      titleEn: newAnn.titleEn || newAnn.titleTa,
      date: new Date().toISOString().slice(0, 10),
      contentTa: newAnn.contentTa,
      contentEn: newAnn.contentEn || newAnn.contentTa,
      category: newAnn.category,
      isFeatured: newAnn.isFeatured,
      published: true,
    };

    saveAnnouncement(createdAnn);
    setAnnouncements(getStoredAnnouncements());
    setShowAddAnnModal(false);
    setNewAnn({
      titleTa: '',
      titleEn: '',
      contentTa: '',
      contentEn: '',
      category: 'registration',
      isFeatured: true,
    });
  };

  const handleSaveEditAnnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAnn) return;

    updateAnnouncement(editingAnn.id, {
      titleTa: editingAnn.titleTa,
      titleEn: editingAnn.titleEn || editingAnn.titleTa,
      contentTa: editingAnn.contentTa,
      contentEn: editingAnn.contentEn || editingAnn.contentTa,
      category: editingAnn.category,
      isFeatured: editingAnn.isFeatured,
    });

    setAnnouncements(getStoredAnnouncements());
    setEditingAnn(null);
  };

  const handleDeleteAnn = (id: string) => {
    if (confirm(t('இந்த அறிவிப்பை நீக்க வேண்டுமா?', 'Are you sure you want to delete this announcement?'))) {
      deleteAnnouncement(id);
      setAnnouncements(getStoredAnnouncements());
    }
  };

  // Activities CRUD Handlers
  const handleAddActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivityForm.titleTa.trim()) return;

    const newAct: ActivityItem = {
      id: `act-${Date.now()}`,
      titleTa: newActivityForm.titleTa.trim(),
      titleEn: newActivityForm.titleEn.trim() || newActivityForm.titleTa.trim(),
      date: newActivityForm.date,
      locationTa: newActivityForm.locationTa.trim(),
      locationEn: newActivityForm.locationEn.trim() || newActivityForm.locationTa.trim(),
      descriptionTa: newActivityForm.descriptionTa.trim(),
      descriptionEn: newActivityForm.descriptionEn.trim() || newActivityForm.descriptionTa.trim(),
      category: newActivityForm.category,
      imageUrl: newActivityForm.imageUrl.trim() || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
      participantsCount: Number(newActivityForm.participantsCount) || 20,
      wingTagTa: newActivityForm.wingTagTa.trim(),
      wingTagEn: newActivityForm.wingTagEn.trim() || newActivityForm.wingTagTa.trim(),
    };

    saveActivity(newAct);
    setActivities(getStoredActivities());
    setShowAddActivityModal(false);
    setNewActivityForm({
      titleTa: '',
      titleEn: '',
      date: '2026-11-24',
      locationTa: 'வேலம்பாளையம் ஊராட்சி',
      locationEn: 'Velampalayam Panchayat',
      descriptionTa: '',
      descriptionEn: '',
      category: 'சமூக சேவை / Community Aid',
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
      participantsCount: 25,
      wingTagTa: 'தொண்டரணி & இளைஞரணி',
      wingTagEn: 'Cadre & Youth Wing',
    });
  };

  const handleSaveEditActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingActivity) return;

    updateActivity(editingActivity.id, {
      titleTa: editingActivity.titleTa,
      titleEn: editingActivity.titleEn || editingActivity.titleTa,
      date: editingActivity.date,
      locationTa: editingActivity.locationTa,
      locationEn: editingActivity.locationEn || editingActivity.locationTa,
      descriptionTa: editingActivity.descriptionTa,
      descriptionEn: editingActivity.descriptionEn || editingActivity.descriptionTa,
      category: editingActivity.category,
      imageUrl: editingActivity.imageUrl,
      participantsCount: Number(editingActivity.participantsCount) || 0,
      wingTagTa: editingActivity.wingTagTa,
      wingTagEn: editingActivity.wingTagEn || editingActivity.wingTagTa,
    });

    setActivities(getStoredActivities());
    setEditingActivity(null);
  };

  const handleDeleteActivity = (id: string) => {
    if (confirm(t('இந்த களப்பணியை நீக்க உறுதிப்படுத்துகிறீர்களா?', 'Are you sure you want to delete this activity?'))) {
      deleteActivity(id);
      setActivities(getStoredActivities());
    }
  };

  // Filter activities
  const filteredActivities = activities.filter(act => {
    const matchesCat = activityCatFilter === 'all' || act.category.includes(activityCatFilter);
    const q = activitySearch.toLowerCase();
    const matchesQuery = 
      act.titleTa.toLowerCase().includes(q) ||
      act.titleEn.toLowerCase().includes(q) ||
      act.locationTa.toLowerCase().includes(q) ||
      act.descriptionTa.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  // Filter complaints
  const filteredComplaints = complaints.filter(c => {
    const matchesStatus = complaintStatusFilter === 'all' || c.status === complaintStatusFilter;
    const matchesCat = complaintCatFilter === 'all' || c.category === complaintCatFilter;
    const matchesType = complaintTypeFilter === 'all' || (complaintTypeFilter === 'reappeal' ? !!c.isReappeal : !c.isReappeal);
    const q = complaintSearch.toLowerCase();
    const matchesQuery = 
      c.name.toLowerCase().includes(q) ||
      c.referenceNumber.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.location.toLowerCase().includes(q) ||
      c.panchayat.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      (c.reappealReason && c.reappealReason.toLowerCase().includes(q));
    return matchesStatus && matchesCat && matchesType && matchesQuery;
  });

  // Filter applications
  const filteredApps = applications.filter(app => {
    const matchesWing = wingFilter === 'all' || app.selectedWingId === wingFilter;
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesQuery = 
      app.fullName.toLowerCase().includes(q) ||
      app.referenceNumber.toLowerCase().includes(q) ||
      app.mobile.includes(q) ||
      app.panchayatOrWard.toLowerCase().includes(q) ||
      (app.voterIdNumber && app.voterIdNumber.toLowerCase().includes(q)) ||
      (app.tvkMembershipNumber && app.tvkMembershipNumber.toLowerCase().includes(q));
    return matchesWing && matchesStatus && matchesQuery;
  });

  // Calculate Metrics
  const totalCount = applications.length;
  const approvedCount = applications.filter(a => a.status === 'approved').length;
  const pendingCount = applications.filter(a => a.status === 'pending').length;
  const womenCount = applications.filter(a => a.selectedWingId === 'women-wing').length;
  const youthCount = applications.filter(a => a.selectedWingId === 'youth-wing').length;
  const itCount = applications.filter(a => a.selectedWingId === 'it-wing').length;

  // Complaints Metrics
  const totalComplaints = complaints.length;
  const submittedComplaintsCount = complaints.filter(c => c.status === 'submitted').length;
  const fieldInspectionCount = complaints.filter(c => c.status === 'field_inspection').length;
  const actionTakenCount = complaints.filter(c => c.status === 'action_taken').length;
  const resolvedComplaintsCount = complaints.filter(c => c.status === 'resolved').length;
  const reappealComplaintsCount = complaints.filter(c => !!c.isReappeal).length;
  const directComplaintsCount = complaints.filter(c => !c.isReappeal).length;

  // CSV Export
  const handleExportCSV = () => {
    if (activeTab === 'complaints') {
      const headers = ['Complaint Ref', 'Type', 'Re-Appeal Date', 'Re-Appeal Reason', 'Name', 'Phone', 'Panchayat', 'Location', 'Category', 'Description', 'Status', 'Date', 'Admin Remarks'];
      const rows = filteredComplaints.map(c => [
        `"${c.referenceNumber}"`,
        `"${c.isReappeal ? 'Re-Appeal' : 'Direct Complaint'}"`,
        `"${c.reappealDate || ''}"`,
        `"${(c.reappealReason || '').replace(/"/g, '""')}"`,
        `"${c.name.replace(/"/g, '""')}"`,
        `"${c.phone}"`,
        `"${c.panchayat.replace(/"/g, '""')}"`,
        `"${c.location.replace(/"/g, '""')}"`,
        `"${c.categoryLabelTa} (${c.categoryLabelEn})"`,
        `"${c.description.replace(/"/g, '""')}"`,
        `"${c.status}"`,
        `"${c.submissionDate}"`,
        `"${(c.adminNotes || '').replace(/"/g, '""')}"`,
      ]);
      const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `tvk_vellakovil_east_complaints_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    const headers = [
      'Reference Number',
      'Wing',
      'Full Name',
      'Mobile',
      'Panchayat / Ward / Hamlet',
      'Address',
      'Voter ID / Card',
      'Status',
      'Registration Date',
      'Reviewed By',
    ];

    const rows = filteredApps.map(app => [
      `"${app.referenceNumber}"`,
      `"${app.selectedWingNameTa}"`,
      `"${app.fullName.replace(/"/g, '""')}"`,
      `"${app.mobile}"`,
      `"${app.panchayatOrWard.replace(/"/g, '""')}"`,
      `"${app.address.replace(/"/g, '""')}"`,
      `"${app.voterIdNumber || app.tvkMembershipNumber || ''}"`,
      `"${app.status}"`,
      `"${app.submissionDate}"`,
      `"${app.reviewedBy || ''}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `tvk_vellakovil_east_members_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!authChecked || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <RefreshCw size={24} className="animate-spin text-tvkRed-700" />
      </div>
    );
  }

  const currentAddPanchayat = VELLAKOVIL_EAST_PANCHAYATS.find(p => p.id === newMember.panchayatId) || VELLAKOVIL_EAST_PANCHAYATS[0];
  const currentAddWard = currentAddPanchayat.wards.find(w => w.wardNumber === newMember.wardNumber) || currentAddPanchayat.wards[0];

  const currentAddCmpPanchayat = VELLAKOVIL_EAST_PANCHAYATS.find(p => p.id === newComplaintForm.panchayatId) || VELLAKOVIL_EAST_PANCHAYATS[0];
  const currentAddCmpWard = currentAddCmpPanchayat.wards.find(w => w.wardNumber === newComplaintForm.wardNumber) || currentAddCmpPanchayat.wards[0];

  return (
    <div className="bg-softBg min-h-screen pb-16 animate-fadeIn">
      
      {/* Top Admin Header Bar with TVK Colors */}
      <div className="bg-tvkRed-950 text-white border-b-2 border-tvkYellow-400 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-tvkRed-700 border border-tvkYellow-400 text-tvkYellow-300 flex items-center justify-center font-bold text-sm shadow-sm">
              வெ
            </div>
            <div>
              <span className="font-extrabold text-sm block font-tamil">
                தமிழக வெற்றிக் கழகம் — ஒன்றிய கட்டுப்பாட்டு அறை
              </span>
              <span className="text-[11px] text-tvkYellow-300 font-medium">
                வெள்ளக்கோவில் கிழக்கு ஒன்றியம் (வேலம்பாளையம் & வேலப்பநாயக்கன் வலசு)
              </span>
            </div>
          </div>

          {/* User profile & Action buttons */}
          <div className="flex items-center gap-3 text-xs flex-wrap">
            {/* DIRECT GO TO WEBSITE BUTTON */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-tvkYellow-400 hover:bg-tvkYellow-300 text-tvkRed-950 font-extrabold text-xs shadow-md transition btn-tvk"
            >
              <Globe size={14} />
              <span>{language === 'ta' ? 'பொது இணையதளம்' : 'Go to Website'}</span>
              <ExternalLink size={12} />
            </Link>

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'ta' ? 'en' : 'ta')}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition cursor-pointer"
            >
              {language === 'ta' ? 'ENGLISH' : 'தமிழ்'}
            </button>

            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15">
              <ShieldCheck size={14} className="text-tvkYellow-400" />
              <div>
                <span className="font-bold text-white block">{currentUser.name}</span>
                <span className="text-[10px] text-tvkYellow-300 font-mono">
                  {currentUser.titleTa} ({currentUser.role})
                </span>
              </div>
            </div>

            <select
              value={currentUser.id}
              onChange={(e) => {
                const target = INITIAL_ADMIN_USERS.find(u => u.id === e.target.value);
                if (target) handleSwitchUser(target);
              }}
              className="bg-tvkRed-900 text-white text-[11px] px-2.5 py-1.5 rounded-lg border border-white/20 outline-none"
              title="Switch role"
            >
              {INITIAL_ADMIN_USERS.map(u => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.role})
                </option>
              ))}
            </select>

            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-red-600/80 text-white transition btn-tvk cursor-pointer"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Module Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-borderGrey pb-4 flex-wrap gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 btn-tvk cursor-pointer ${
                activeTab === 'applications'
                  ? 'bg-tvkRed-700 text-white shadow-sm border border-tvkYellow-400'
                  : 'bg-white text-charcoal hover:bg-borderGrey border border-borderGrey'
              }`}
            >
              <Users size={16} />
              <span>{t('உறுப்பினர் பட்டியல் (Members)', 'Members List')}</span>
              <span className={`text-[11px] px-2 py-0.2 rounded-full ${activeTab === 'applications' ? 'bg-white/20 text-white' : 'bg-softBg'}`}>
                {totalCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('complaints')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 btn-tvk cursor-pointer ${
                activeTab === 'complaints'
                  ? 'bg-tvkRed-700 text-white shadow-sm border border-tvkYellow-400'
                  : 'bg-white text-charcoal hover:bg-borderGrey border border-borderGrey'
              }`}
            >
              <AlertCircle size={16} className={activeTab === 'complaints' ? 'text-tvkYellow-300' : 'text-tvkRed-600'} />
              <span>{t('பொதுமக்கள் புகார்கள் (Complaints)', 'Civic Complaints')}</span>
              <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full ${
                activeTab === 'complaints' ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-900'
              }`}>
                {complaints.length}
              </span>
            </button>

            {/* ACTIVITIES TAB */}
            <button
              onClick={() => setActiveTab('activities')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 btn-tvk cursor-pointer ${
                activeTab === 'activities'
                  ? 'bg-tvkRed-700 text-white shadow-sm border border-tvkYellow-400'
                  : 'bg-white text-charcoal hover:bg-borderGrey border border-borderGrey'
              }`}
            >
              <HeartHandshake size={16} />
              <span>{t('களப்பணிகள் (Activities)', 'Activities')}</span>
              <span className={`text-[11px] px-2 py-0.2 rounded-full ${activeTab === 'activities' ? 'bg-white/20 text-white' : 'bg-softBg'}`}>
                {activities.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('announcements')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 btn-tvk cursor-pointer ${
                activeTab === 'announcements'
                  ? 'bg-tvkRed-700 text-white shadow-sm border border-tvkYellow-400'
                  : 'bg-white text-charcoal hover:bg-borderGrey border border-borderGrey'
              }`}
            >
              <Megaphone size={16} />
              <span>{t('அறிவிப்புகள் பலகை', 'Announcements')}</span>
              <span className={`text-[11px] px-2 py-0.2 rounded-full ${activeTab === 'announcements' ? 'bg-white/20 text-white' : 'bg-softBg'}`}>
                {announcements.length}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-softBg text-charcoal font-bold text-xs border border-borderGrey shadow-subtle transition btn-tvk cursor-pointer"
            >
              <Download size={14} className="text-tvkRed-700" />
              <span>{t('CSV ஏற்றுமதி (Export)', 'Export to CSV')}</span>
            </button>
          </div>
        </div>

        {/* 1. APPLICATIONS / MEMBERS TAB */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            
            {/* Real Metrics Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-slateText uppercase">
                  {t('மொத்த உறுப்பினர்கள்', 'Total Members')}
                </span>
                <p className="text-2xl font-bold font-mono text-charcoal">{totalCount}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-emerald-700 uppercase">
                  {t('ஒப்புதல் பெற்றோர்', 'Approved')}
                </span>
                <p className="text-2xl font-bold font-mono text-emerald-700">{approvedCount}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-tvkRed-700 uppercase">
                  {t('மகளிரணி', 'Women Wing')}
                </span>
                <p className="text-2xl font-bold font-mono text-tvkRed-700">{womenCount}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-orange-600 uppercase">
                  {t('இளைஞரணி', 'Youth Wing')}
                </span>
                <p className="text-2xl font-bold font-mono text-orange-600">{youthCount}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-blue-700 uppercase">
                  {t('ஐடி அணி', 'IT Wing')}
                </span>
                <p className="text-2xl font-bold font-mono text-blue-700">{itCount}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-amber-600 uppercase">
                  {t('நிலுவையில் (Pending)', 'Pending')}
                </span>
                <p className="text-2xl font-bold font-mono text-amber-600">{pendingCount}</p>
              </div>
            </div>

            {/* Action Bar: Add Member Button + Filters */}
            <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle flex flex-col md:flex-row items-center justify-between gap-4">
              
              <div className="flex items-center gap-3 w-full md:w-auto">
                {/* ADD NEW MEMBER BUTTON */}
                <button
                  onClick={() => setShowAddMemberModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs shadow-sm transition border border-tvkYellow-400 btn-tvk cursor-pointer shrink-0"
                >
                  <Plus size={16} />
                  <span>{t('புதிய உறுப்பினர் சேர்க்க', 'Add New Member')}</span>
                </button>

                <div className="relative w-full md:w-72">
                  <Search size={16} className="absolute left-3.5 top-2.5 text-slateText" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('பெயர், குறிப்பு, வாக்காளர் எண், மொபைல்...', 'Search name, ref, voter ID, phone...')}
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-xs text-charcoal outline-none focus:ring-2 focus:ring-tvkRed-500/20"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                {/* Wing Filter */}
                <select
                  value={wingFilter}
                  onChange={(e) => setWingFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-borderGrey bg-white text-xs text-charcoal outline-none focus:border-tvkRed-700 font-semibold"
                >
                  <option value="all">{t('அனைத்து 28 அணிகள் (All Wings)', 'All 28 Wings')}</option>
                  {TVK_WINGS_LIST.map(w => (
                    <option key={w.id} value={w.id}>
                      #{w.number} {w.nameTa}
                    </option>
                  ))}
                </select>

                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-3 py-1.5 rounded-xl border border-borderGrey bg-white text-xs text-charcoal outline-none focus:border-tvkRed-700"
                >
                  <option value="all">{t('அனைத்து நிலைகளும் (All Statuses)', 'All Statuses')}</option>
                  <option value="approved">{t('ஒப்புதல் (Approved)', 'Approved')}</option>
                  <option value="pending">{t('நிலுவையில் (Pending)', 'Pending')}</option>
                  <option value="under_review">{t('பரிசீலனையில் (Under Review)', 'Under Review')}</option>
                  <option value="rejected">{t('நிராகரிக்கப்பட்டது (Rejected)', 'Rejected')}</option>
                </select>

                <span className="text-xs text-slateText ml-1">
                  {filteredApps.length} {t('பதிவுகள்', 'records')}
                </span>
              </div>
            </div>

            {/* Members Table */}
            <div className="bg-white rounded-3xl border border-borderGrey shadow-subtle overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-softBg border-b border-borderGrey text-slateText font-bold uppercase tracking-wider">
                      <th className="p-4">{t('குறிப்பு எண் & தேதி', 'Ref ID & Date')}</th>
                      <th className="p-4">{t('அணி', 'Selected Wing')}</th>
                      <th className="p-4">{t('உறுப்பினர் பெயர் & வாக்காளர் எண்', 'Member & Voter ID')}</th>
                      <th className="p-4">{t('மொபைல்', 'Mobile')}</th>
                      <th className="p-4">{t('பஞ்சாயத்து & குக்கிராமம்', 'Panchayat & Hamlet')}</th>
                      <th className="p-4">{t('தற்போதைய நிலை', 'Status')}</th>
                      <th className="p-4 text-right">{t('நடவடிக்கை (Edit/Del)', 'Actions')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderGrey">
                    {filteredApps.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slateText">
                          {t('பதிவுகள் ஏதும் காணப்படவில்லை.', 'No member records found.')}
                        </td>
                      </tr>
                    ) : (
                      filteredApps.map((app) => (
                        <tr 
                          key={app.id} 
                          className="hover:bg-tvkRed-50/40 transition cursor-pointer"
                          onClick={() => handleOpenAppModal(app)}
                        >
                          <td className="p-4 font-mono">
                            <span className="font-bold text-charcoal block">
                              {app.referenceNumber}
                            </span>
                            <span className="text-[11px] text-slateText">
                              {new Date(app.submissionDate).toLocaleDateString()}
                            </span>
                          </td>

                          <td className="p-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tvkRed-50 text-tvkRed-800 font-bold text-[11px] border border-tvkRed-200">
                              {app.selectedWingNameTa}
                            </span>
                          </td>

                          <td className="p-4">
                            <span className="font-bold text-charcoal block text-xs">
                              {app.fullName}
                            </span>
                            <span className="text-[11px] text-tvkRed-700 font-mono font-bold block">
                              {app.voterIdNumber || app.tvkMembershipNumber || '—'}
                            </span>
                          </td>

                          <td className="p-4">
                            <span className="text-charcoal block font-mono">{app.mobile}</span>
                          </td>

                          <td className="p-4 text-slateText max-w-[200px] truncate">
                            {app.panchayatOrWard}
                          </td>

                          <td className="p-4">
                            <StatusBadge status={app.status} size="sm" showTamil={false} />
                          </td>

                          <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                            <a
                              href={buildSmsHref(app.mobile, buildMemberSmsBody(app))}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-800 font-bold text-xs border border-emerald-200 transition btn-tvk cursor-pointer"
                              title={t('SMS அனுப்பு', 'Send SMS')}
                            >
                              <MessageSquare size={12} />
                              <span>{t('SMS', 'SMS')}</span>
                            </a>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenAppModal(app);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-softBg hover:bg-tvkRed-700 hover:text-white text-charcoal font-bold text-xs border border-borderGrey transition btn-tvk cursor-pointer"
                              title="Edit Member"
                            >
                              <Edit3 size={12} />
                              <span>{t('திருத்து', 'Edit')}</span>
                            </button>

                            <button
                              onClick={(e) => handleDeleteMember(app.id, e)}
                              className="inline-flex items-center p-1 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 transition cursor-pointer"
                              title="Delete Member"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* 2. COMPLAINTS & GRIEVANCES TAB */}
        {activeTab === 'complaints' && (
          <div className="space-y-6">
            
            {/* Complaints Real Metrics Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="bg-white p-3.5 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-slateText uppercase">
                  {t('மொத்த புகார்கள்', 'Total Complaints')}
                </span>
                <p className="text-2xl font-bold font-mono text-charcoal">{totalComplaints}</p>
              </div>

              <div className="bg-amber-50 p-3.5 rounded-2xl border-2 border-amber-400 shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-amber-900 uppercase flex items-center gap-1">
                  <RefreshCw size={12} className="text-amber-700" />
                  {t('மறுமுறையீடுகள்', 'Re-Appeals')}
                </span>
                <p className="text-2xl font-bold font-mono text-amber-900">{reappealComplaintsCount}</p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-blue-700 uppercase">
                  {t('புதியவை', 'New Submitted')}
                </span>
                <p className="text-2xl font-bold font-mono text-blue-700">{submittedComplaintsCount}</p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-purple-700 uppercase">
                  {t('கள ஆய்வு', 'Field Inspection')}
                </span>
                <p className="text-2xl font-bold font-mono text-purple-700">{fieldInspectionCount}</p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-indigo-700 uppercase">
                  {t('மனு அனுப்பியவை', 'Action Forwarded')}
                </span>
                <p className="text-2xl font-bold font-mono text-indigo-700">{actionTakenCount}</p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-borderGrey shadow-subtle space-y-1 card-tvk">
                <span className="text-[11px] font-bold text-emerald-700 uppercase">
                  {t('தீர்வு கண்டவை', 'Resolved')}
                </span>
                <p className="text-2xl font-bold font-mono text-emerald-700">{resolvedComplaintsCount}</p>
              </div>
            </div>

            {/* Filter and Search Bar + ADD COMPLAINT BUTTON */}
            <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle space-y-4">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                
                <div className="flex items-center gap-3 w-full md:w-auto">
                  {/* ADD COMPLAINT BUTTON */}
                  <button
                    onClick={() => setShowAddComplaintModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs shadow-sm transition border border-tvkYellow-400 btn-tvk cursor-pointer shrink-0"
                  >
                    <Plus size={16} />
                    <span>{t('புதிய புகார் பதிவு செய்க', 'Add Complaint')}</span>
                  </button>

                  {/* Search */}
                  <div className="relative w-full md:w-72">
                    <Search size={16} className="absolute left-3 top-2.5 text-slateText" />
                    <input
                      type="text"
                      value={complaintSearch}
                      onChange={(e) => setComplaintSearch(e.target.value)}
                      placeholder={t('புகார் எண், பெயர், மொபைல், இடம் தேட...', 'Search ref, name, phone, area...')}
                      className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700"
                    />
                  </div>
                </div>

                {/* Complaint vs Re-appeal Separate Filter Toggle */}
                <div className="flex items-center gap-1.5 bg-softBg p-1 rounded-xl border border-borderGrey">
                  <button
                    type="button"
                    onClick={() => setComplaintTypeFilter('all')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      complaintTypeFilter === 'all'
                        ? 'bg-tvkRed-700 text-white shadow-sm'
                        : 'text-charcoal hover:bg-borderGrey'
                    }`}
                  >
                    {t('அனைத்தும்', 'All')} ({complaints.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setComplaintTypeFilter('direct')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      complaintTypeFilter === 'direct'
                        ? 'bg-tvkRed-700 text-white shadow-sm'
                        : 'text-charcoal hover:bg-borderGrey'
                    }`}
                  >
                    {t('நேரடிப் புகார்கள்', 'Direct')} ({directComplaintsCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setComplaintTypeFilter('reappeal')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                      complaintTypeFilter === 'reappeal'
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'text-amber-900 bg-amber-100 hover:bg-amber-200'
                    }`}
                  >
                    <RefreshCw size={11} />
                    <span>{t('மறுமுறையீடுகள்', 'Re-Appeals')}</span>
                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-white text-amber-900 text-[10px] font-mono font-extrabold">
                      {reappealComplaintsCount}
                    </span>
                  </button>
                </div>

                {/* Category Filter */}
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <span className="text-xs text-slateText font-medium whitespace-nowrap">
                    {t('வகை:', 'Category:')}
                  </span>
                  <select
                    value={complaintCatFilter}
                    onChange={(e) => setComplaintCatFilter(e.target.value)}
                    className="w-full md:w-auto px-3 py-1.5 rounded-xl border border-borderGrey text-xs text-charcoal bg-white outline-none focus:border-tvkRed-700"
                  >
                    <option value="all">{t('அனைத்து வகைகள்', 'All Categories')}</option>
                    <option value="roads">{t('சாலை பராமரிப்பு', 'Roads')}</option>
                    <option value="water">{t('குடிநீர் வசதி', 'Drinking Water')}</option>
                    <option value="streetlights">{t('தெருவிளக்கு', 'Streetlights')}</option>
                    <option value="sanitation">{t('சாக்கடை / துப்புரவு', 'Drainage / Sanitation')}</option>
                    <option value="waterbodies">{t('நீர்நிலை பாதுகாப்பு', 'Waterbodies')}</option>
                    <option value="farmer_weaver">{t('விவசாய / நெசவாளர்', 'Farmer / Weaver')}</option>
                    <option value="general">{t('இதர பொதுநலன்', 'Other Civic')}</option>
                  </select>
                </div>

              </div>

              {/* Status Filter Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-borderGrey text-xs">
                <span className="text-slateText font-medium mr-1">{t('நிலை:', 'Status:')}</span>
                {(['all', 'submitted', 'under_review', 'field_inspection', 'action_taken', 'resolved'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setComplaintStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition btn-tvk cursor-pointer ${
                      complaintStatusFilter === st
                        ? 'bg-tvkRed-700 text-white shadow-sm border border-tvkYellow-400'
                        : 'bg-softBg text-charcoal hover:bg-borderGrey'
                    }`}
                  >
                    {st === 'all' ? t('அனைத்தும்', 'All') :
                     st === 'submitted' ? t('புதியவை', 'New Submitted') :
                     st === 'under_review' ? t('பரிசீலனை', 'Under Review') :
                     st === 'field_inspection' ? t('கள ஆய்வு', 'Field Inspection') :
                     st === 'action_taken' ? t('மனு அனுப்பப்பட்டது', 'Action Forwarded') :
                     t('தீர்வு', 'Resolved')}
                  </button>
                ))}
              </div>
            </div>

            {/* Complaints Data Table */}
            <div className="bg-white rounded-2xl border border-borderGrey shadow-subtle overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-softBg/80 border-b border-borderGrey text-slateText font-bold">
                      <th className="p-4">{t('புகார் எண்', 'Ref No.')}</th>
                      <th className="p-4">{t('வகை / முறையீடு', 'Type / Appeal')}</th>
                      <th className="p-4">{t('பொதுமக்கள் விவரம்', 'Complainant')}</th>
                      <th className="p-4">{t('பகுதி & இடம்', 'Area & Location')}</th>
                      <th className="p-4">{t('பிரச்சினை வகை', 'Category')}</th>
                      <th className="p-4">{t('விவரம்', 'Description')}</th>
                      <th className="p-4">{t('தேதி', 'Date')}</th>
                      <th className="p-4">{t('நிலை', 'Status')}</th>
                      <th className="p-4 text-right">{t('நடவடிக்கை (Edit/Del)', 'Actions')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderGrey">
                    {filteredComplaints.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="p-8 text-center text-slateText">
                          {t('புகார்கள் எதுவும் காணப்படவில்லை.', 'No complaints found matching criteria.')}
                        </td>
                      </tr>
                    ) : (
                      filteredComplaints.map((cmp) => (
                        <tr 
                          key={cmp.id}
                          onClick={() => handleOpenComplaintModal(cmp)}
                          className="hover:bg-softBg transition cursor-pointer"
                        >
                          <td className="p-4 font-mono font-bold text-tvkRed-800">
                            {cmp.referenceNumber}
                          </td>

                          {/* SEPARATE COLUMN FOR COMPLAINT VS RE-APPEAL */}
                          <td className="p-4">
                            {cmp.isReappeal ? (
                              <div className="space-y-1">
                                <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px] border border-amber-300 inline-flex items-center gap-1 shadow-sm">
                                  <RefreshCw size={11} className="text-amber-700 animate-spin" />
                                  <span>{t('🔄 மறுமுறையீடு', 'Re-Appeal')}</span>
                                </span>
                                {cmp.reappealDate && (
                                  <span className="block text-[10px] text-amber-800 font-mono font-semibold">
                                    {new Date(cmp.reappealDate).toLocaleDateString()}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 font-bold text-[10px] border border-blue-200">
                                {t('நேரடிப் புகார்', 'Direct Complaint')}
                              </span>
                            )}
                          </td>

                          <td className="p-4">
                            <span className="font-bold text-charcoal block">{cmp.name}</span>
                            <a 
                              href={`tel:${cmp.phone}`}
                              onClick={(e) => e.stopPropagation()}
                              className="text-[11px] font-mono text-tvkRed-700 hover:underline flex items-center gap-1"
                            >
                              <Phone size={10} />
                              {cmp.phone}
                            </a>
                          </td>

                          <td className="p-4 max-w-[200px]">
                            <span className="font-semibold text-charcoal block truncate">{cmp.panchayat}</span>
                            <span className="text-[11px] text-slateText block truncate">{cmp.location}</span>
                          </td>

                          <td className="p-4">
                            <span className="px-2.5 py-0.5 rounded-full bg-tvkYellow-100 text-tvkYellow-900 font-bold text-[10px]">
                              {language === 'ta' ? cmp.categoryLabelTa : cmp.categoryLabelEn}
                            </span>
                          </td>

                          <td className="p-4 max-w-[220px]">
                            <p className="line-clamp-2 text-slateText text-[11px] leading-relaxed">
                              {cmp.description}
                            </p>
                          </td>

                          <td className="p-4 font-mono text-slateText text-[11px]">
                            {new Date(cmp.submissionDate).toLocaleDateString()}
                          </td>

                          <td className="p-4">
                            {cmp.status === 'submitted' && (
                              <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-bold text-[10px]">
                                {t('புதியது', 'Submitted')}
                              </span>
                            )}
                            {cmp.status === 'under_review' && (
                              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">
                                {t('பரிசீலனை', 'Under Review')}
                              </span>
                            )}
                            {cmp.status === 'field_inspection' && (
                              <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 font-bold text-[10px]">
                                {t('கள ஆய்வு', 'Field Inspection')}
                              </span>
                            )}
                            {cmp.status === 'action_taken' && (
                              <span className="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 font-bold text-[10px]">
                                {t('மனு அனுப்பப்பட்டது', 'Action Forwarded')}
                              </span>
                            )}
                            {cmp.status === 'resolved' && (
                              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                {t('தீர்வு', 'Resolved')}
                              </span>
                            )}
                          </td>

                          <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                            <a
                              href={buildSmsHref(cmp.phone, buildComplaintSmsBody(cmp))}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-800 font-bold text-xs border border-emerald-200 transition btn-tvk cursor-pointer"
                              title={t('SMS அனுப்பு', 'Send SMS')}
                            >
                              <MessageSquare size={12} />
                              <span>{t('SMS', 'SMS')}</span>
                            </a>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenComplaintModal(cmp);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-softBg hover:bg-tvkRed-700 hover:text-white text-charcoal font-bold text-xs border border-borderGrey transition btn-tvk cursor-pointer"
                              title="Inspect Complaint"
                            >
                              <Edit3 size={12} />
                              <span>{t('திருத்து', 'Edit')}</span>
                            </button>

                            <button
                              onClick={(e) => handleDeleteComplaint(cmp.id, e)}
                              className="inline-flex items-center p-1 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 transition cursor-pointer"
                              title="Delete Complaint"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* 3. ACTIVITIES (களப்பணிகள்) MANAGEMENT TAB */}
        {activeTab === 'activities' && (
          <div className="space-y-6">
            
            {/* Header & Add Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-charcoal font-tamil flex items-center gap-2">
                  <HeartHandshake className="text-tvkRed-700" size={22} />
                  <span>{t('களப்பணிகள் & நற்பணிகள் மேலாண்மை', 'Manage Ground Activities')}</span>
                </h3>
                <p className="text-xs text-slateText">
                  {t(
                    'ஒன்றியத்தில் நடைபெற்ற நற்பணிகள், சமூக சேவைகள் மற்றும் விழிப்புணர்வு முகாம்களை சேர்க்கலாம், திருத்தலாம் அல்லது நீக்கலாம்.',
                    'Create, edit, or delete field activities displayed on the public website.'
                  )}
                </p>
              </div>

              <button
                onClick={() => setShowAddActivityModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs shadow-md transition border border-tvkYellow-400 btn-tvk cursor-pointer shrink-0"
              >
                <Plus size={16} />
                <span>{t('+ புதிய களப்பணி சேர்க்க', '+ Add New Activity')}</span>
              </button>
            </div>

            {/* Activities Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle">
                <span className="text-[11px] font-bold text-slateText uppercase block">
                  {t('மொத்த களப்பணிகள்', 'Total Activities')}
                </span>
                <span className="text-2xl font-extrabold text-charcoal font-mono">
                  {activities.length}
                </span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle">
                <span className="text-[11px] font-bold text-emerald-700 uppercase block">
                  {t('பங்கேற்ற தோழர்கள்', 'Total Participants')}
                </span>
                <span className="text-2xl font-extrabold text-emerald-700 font-mono">
                  {activities.reduce((sum, a) => sum + (a.participantsCount || 0), 0)}+
                </span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle">
                <span className="text-[11px] font-bold text-blue-700 uppercase block">
                  {t('சமூக சேவைகள்', 'Social Services')}
                </span>
                <span className="text-2xl font-extrabold text-blue-700 font-mono">
                  {activities.filter(a => a.category.includes('கல்வி') || a.category.includes('சேவை') || a.category.includes('Education')).length}
                </span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle">
                <span className="text-[11px] font-bold text-tvkYellow-900 uppercase block">
                  {t('சுற்றுச்சூழல் & ஏரி', 'Lake & Nature')}
                </span>
                <span className="text-2xl font-extrabold text-tvkYellow-900 font-mono">
                  {activities.filter(a => a.category.includes('நீர்நிலை') || a.category.includes('Lake') || a.category.includes('சுற்றுச்சூழல்')).length}
                </span>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white p-4 rounded-2xl border border-borderGrey shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search size={16} className="absolute left-3.5 top-3 text-slateText" />
                <input
                  type="text"
                  value={activitySearch}
                  onChange={(e) => setActivitySearch(e.target.value)}
                  placeholder={t('களப்பணி பெயர், இடம் அல்லது விபரம் தேடுக...', 'Search activity by title or location...')}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-borderGrey focus:border-tvkRed-700 text-xs text-charcoal outline-none bg-softBg"
                />
              </div>

              <select
                value={activityCatFilter}
                onChange={(e) => setActivityCatFilter(e.target.value)}
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl border border-borderGrey text-xs font-semibold text-charcoal outline-none bg-white"
              >
                <option value="all">{t('அனைத்து பிரிவுகளும்', 'All Categories')}</option>
                <option value="கல்வி">{t('கல்வி சேவை (Education)', 'Education')}</option>
                <option value="நீர்நிலை">{t('நீர்நிலை பாதுகாப்பு (Lake)', 'Lake Conservation')}</option>
                <option value="தொழிலாளர்">{t('தொழிலாளர் நலன் (Labour)', 'Labour Welfare')}</option>
                <option value="விளையாட்டு">{t('விளையாட்டு & உடற்பயிற்சி', 'Sports & Youth')}</option>
                <option value="சேவை">{t('சமூக நற்பணி (Community)', 'Community Service')}</option>
              </select>
            </div>

            {/* Activities List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredActivities.length === 0 ? (
                <div className="col-span-full bg-white p-10 text-center rounded-2xl border border-borderGrey text-slateText text-xs">
                  {t('களப்பணிகள் எதுவும் காணப்படவில்லை.', 'No activities found matching criteria.')}
                </div>
              ) : (
                filteredActivities.map((act) => (
                  <div
                    key={act.id}
                    className="bg-white rounded-2xl border border-borderGrey overflow-hidden shadow-subtle hover:shadow-md transition card-tvk flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Banner */}
                      <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                        <img
                          src={act.imageUrl}
                          alt={act.titleTa}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-tvkYellow-400 text-charcoal font-bold text-[10px] shadow-sm">
                            {act.category}
                          </span>
                        </div>

                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <span className="text-[11px] font-mono font-bold text-tvkYellow-300 flex items-center gap-1">
                            <Calendar size={12} />
                            {act.date}
                          </span>
                        </div>
                      </div>

                      {/* Content Area */}
                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-tvkRed-50 text-tvkRed-700 font-bold text-[10px] border border-tvkRed-200">
                            {act.wingTagTa}
                          </span>
                          <span className="text-slateText text-[11px] flex items-center gap-1 font-mono">
                            <Users size={12} className="text-tvkRed-700" />
                            {act.participantsCount || 20} {t('தோழர்கள்', 'volunteers')}
                          </span>
                        </div>

                        <h4 className="font-bold text-sm sm:text-base text-charcoal font-tamil line-clamp-2 leading-snug">
                          {act.titleTa}
                        </h4>

                        <p className="text-xs text-slateText line-clamp-2 leading-relaxed">
                          {act.descriptionTa}
                        </p>

                        <div className="text-[11px] text-slateText flex items-center gap-1 font-medium pt-1 border-t border-borderGrey">
                          <MapPin size={12} className="text-tvkRed-700 shrink-0" />
                          <span className="truncate">{act.locationTa}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="p-4 bg-softBg border-t border-borderGrey flex items-center justify-end gap-2">
                      <button
                        onClick={() => setEditingActivity(act)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-tvkRed-700 hover:text-white text-charcoal font-bold text-xs border border-borderGrey transition btn-tvk cursor-pointer"
                      >
                        <Edit3 size={13} className="text-tvkRed-700 hover:text-white" />
                        <span>{t('திருத்து', 'Edit')}</span>
                      </button>
                      <button
                        onClick={() => handleDeleteActivity(act.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-600 hover:text-white text-red-700 font-bold text-xs border border-red-200 transition btn-tvk cursor-pointer"
                      >
                        <Trash2 size={13} />
                        <span>{t('நீக்கு', 'Delete')}</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* 4. ANNOUNCEMENTS TAB */}
        {activeTab === 'announcements' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-charcoal font-tamil">
                  {t('அறிவிப்புகள் பலகை மேலாண்மை', 'Manage Announcements')}
                </h3>
                <p className="text-xs text-slateText">
                  {t('தளத்தின் முகப்பில் ஒளிரும் சுற்றறிக்கைகளை திருத்தலாம், புதிய அறிவிப்புகளை சேர்க்கலாம் அல்லது நீக்கலாம்.', 'Add, edit, or delete notices and announcements.')}
                </p>
              </div>

              <button
                onClick={() => setShowAddAnnModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs shadow-md transition border border-tvkYellow-400 btn-tvk cursor-pointer"
              >
                <Plus size={16} />
                <span>{t('புதிய அறிவிப்பு சேர்க்க', 'New Announcement')}</span>
              </button>
            </div>

            <div className="space-y-4">
              {announcements.map((ann) => (
                <div key={ann.id} className="bg-white p-6 rounded-2xl border border-borderGrey shadow-subtle flex flex-col sm:flex-row items-start justify-between gap-4 card-tvk">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      {ann.isFeatured && (
                        <span className="px-2 py-0.5 rounded bg-tvkYellow-400 text-charcoal font-bold text-[10px] uppercase border border-tvkYellow-500">
                          Featured
                        </span>
                      )}
                      <span className="text-xs text-slateText font-medium font-mono">{ann.date}</span>
                    </div>
                    <h4 className="font-bold text-base text-charcoal font-tamil">
                      {ann.titleTa}
                    </h4>
                    <p className="text-xs text-slateText leading-relaxed">
                      {ann.contentTa}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setEditingAnn(ann)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-softBg hover:bg-tvkRed-700 hover:text-white text-charcoal font-bold text-xs border border-borderGrey transition btn-tvk cursor-pointer"
                    >
                      <Edit3 size={13} className="text-tvkRed-700 hover:text-white" />
                      <span>{t('திருத்து', 'Edit')}</span>
                    </button>
                    <button
                      onClick={() => handleDeleteAnn(ann.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 hover:text-white text-red-700 font-bold text-xs border border-red-200 transition btn-tvk cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>{t('நீக்கு', 'Delete')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* MEMBER DETAIL / EDIT MODAL */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-borderGrey animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-tvkRed-950 p-6 text-white flex items-center justify-between sticky top-0 z-10 border-b-2 border-tvkYellow-400">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-tvkYellow-300">
                    {selectedApp.referenceNumber}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/20 font-bold">
                    {selectedApp.selectedWingNameTa}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-tamil">{selectedApp.fullName}</h3>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditingApp(!isEditingApp)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer btn-tvk ${
                    isEditingApp 
                      ? 'bg-tvkYellow-400 text-charcoal' 
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  <Edit3 size={13} />
                  <span>{isEditingApp ? t('பார்வை முறை', 'View Mode') : t('விவரங்களைத் திருத்து', 'Edit Member')}</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleDeleteMember(selectedApp.id, e)}
                  className="p-2 rounded-xl bg-red-600/30 hover:bg-red-600 text-white transition cursor-pointer"
                  title="Delete Member"
                >
                  <Trash2 size={16} />
                </button>

                <button
                  onClick={() => setSelectedApp(null)}
                  className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {updatingAppSuccess && (
              <div className="m-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 size={16} className="text-emerald-600" />
                <span>{t('உறுப்பினர் விவரங்கள் வெற்றிகரமாக சேமிக்கப்பட்டன!', 'Member details saved successfully!')}</span>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-6 text-xs sm:text-sm">
              
              {/* EDIT MODE */}
              {isEditingApp ? (
                <div className="space-y-4">
                  <div className="p-3 bg-tvkYellow-50 border border-tvkYellow-300 rounded-xl text-xs text-tvkRed-900 font-semibold flex items-center gap-2">
                    <Edit3 size={14} />
                    <span>{t('உறுப்பினர் தகவல்களைத் திருத்தி கீழே "மாற்றங்களைச் சேமி" அழுத்தவும்.', 'Edit member details and click Save Changes below.')}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('உறுப்பினர் பெயர் - ஆங்கிலம் (English Name)', 'Member Name (English)')} *
                      </label>
                      <input
                        type="text"
                        value={appEditData.fullName}
                        onChange={(e) => setAppEditData({ ...appEditData, fullName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-semibold text-charcoal outline-none focus:border-tvkRed-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('உறுப்பினர் பெயர் - தமிழ் (ID அட்டைக்கு)', 'Member Name (Tamil - for ID Card)')}
                      </label>
                      <input
                        type="text"
                        value={appEditData.fullNameTa}
                        onChange={(e) => setAppEditData({ ...appEditData, fullNameTa: e.target.value })}
                        placeholder="எ.கா. தரணிதரன் S"
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-semibold font-tamil text-charcoal outline-none focus:border-tvkRed-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('மொபைல் எண் (Mobile)', 'Mobile')} *
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        value={appEditData.mobile}
                        onChange={(e) => setAppEditData({ ...appEditData, mobile: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-mono font-semibold text-charcoal outline-none focus:border-tvkRed-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('அணி (Selected Wing)', 'Selected Wing')} *
                      </label>
                      <select
                        value={appEditData.selectedWingId}
                        onChange={(e) => setAppEditData({ ...appEditData, selectedWingId: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-semibold text-charcoal bg-white outline-none focus:border-tvkRed-700"
                      >
                        {TVK_WINGS_LIST.map((w) => (
                          <option key={w.id} value={w.id}>
                            #{w.number} {w.nameTa} ({w.nameEn})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('வாக்காளர் எண் (Voter ID No.)', 'Voter ID No.')}
                      </label>
                      <input
                        type="text"
                        value={appEditData.voterIdNumber}
                        onChange={(e) => setAppEditData({ ...appEditData, voterIdNumber: e.target.value, tvkMembershipNumber: e.target.value })}
                        placeholder="எ.கா. AWJ2154607"
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-mono font-bold text-tvkRed-800 outline-none focus:border-tvkRed-700"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('பஞ்சாயத்து, வார்டு & குக்கிராமம்', 'Panchayat, Ward & Hamlet')} *
                      </label>
                      <input
                        type="text"
                        value={appEditData.panchayatOrWard}
                        onChange={(e) => setAppEditData({ ...appEditData, panchayatOrWard: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs text-charcoal outline-none focus:border-tvkRed-700"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('முகவரி (Address)', 'Full Address')} *
                      </label>
                      <textarea
                        rows={2}
                        value={appEditData.address}
                        onChange={(e) => setAppEditData({ ...appEditData, address: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs text-charcoal outline-none focus:border-tvkRed-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('சேர்க்கை நிலை (Status)', 'Status')}
                      </label>
                      <select
                        value={appEditData.status}
                        onChange={(e) => setAppEditData({ ...appEditData, status: e.target.value as ApplicationStatus })}
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-bold text-charcoal bg-white outline-none focus:border-tvkRed-700"
                      >
                        <option value="approved">{t('ஒப்புதல் (Approved)', 'Approved')}</option>
                        <option value="under_review">{t('பரிசீலனையில் (Under Review)', 'Under Review')}</option>
                        <option value="pending">{t('நிலுவையில் (Pending)', 'Pending')}</option>
                        <option value="rejected">{t('நிராகரிக்கப்பட்டது (Rejected)', 'Rejected')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        {t('நிர்வாகக் குறிப்பு (Internal Review Note)', 'Internal Review Note')}
                      </label>
                      <input
                        type="text"
                        value={appEditData.reviewNotes}
                        onChange={(e) => setAppEditData({ ...appEditData, reviewNotes: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs text-charcoal outline-none focus:border-tvkRed-700"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-borderGrey">
                    <button
                      type="button"
                      onClick={() => setIsEditingApp(false)}
                      className="px-4 py-2.5 rounded-xl border border-borderGrey font-bold text-xs text-charcoal hover:bg-softBg transition btn-tvk cursor-pointer"
                    >
                      {t('ரத்து செய்க', 'Cancel')}
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveMemberEdits}
                      className="px-6 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md border border-tvkYellow-400 transition btn-tvk cursor-pointer"
                    >
                      <Save size={14} />
                      <span>{t('மாற்றங்களைச் சேமி', 'Save Changes')}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* VIEW MODE */
                <>
                  {/* Uploaded Card Image Inspection */}
                  {selectedApp.tvkCardFileUrl && (
                    <div className="p-4 rounded-2xl bg-tvkYellow-50/70 border border-tvkYellow-300 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-tvkRed-900 uppercase tracking-wide flex items-center gap-1.5">
                          <ImageIcon size={14} />
                          {t('பதிவேற்றப்பட்ட தவெக டிஜிட்டல் அட்டை', 'Uploaded TVK Digital Membership Card')}
                        </span>
                        <a
                          href={selectedApp.tvkCardFileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-tvkRed-700 hover:underline text-xs font-bold flex items-center gap-1"
                        >
                          <span>{t('முழு வடிவில் பார்க்க', 'View Full Card')}</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                      <div className="rounded-xl overflow-hidden border border-borderGrey max-h-60 flex items-center justify-center bg-white shadow-sm p-1">
                        <img
                          src={selectedApp.tvkCardFileUrl}
                          alt="TVK Card"
                          className="w-full h-full object-contain max-h-56 rounded-lg"
                        />
                      </div>
                    </div>
                  )}

                  <div className="border border-borderGrey rounded-2xl p-5 space-y-3 bg-softBg/50">
                    <div className="flex items-center justify-between border-b border-borderGrey pb-2">
                      <h4 className="font-bold text-charcoal uppercase tracking-wider text-xs">
                        {t('உறுப்பினர் சுயவிவரங்கள்', 'Member Particulars')}
                      </h4>
                      <button
                        onClick={() => setIsEditingApp(true)}
                        className="text-tvkRed-700 hover:underline font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 size={12} />
                        <span>{t('திருத்து', 'Edit')}</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <span className="text-slateText block text-[11px]">{t('மொபைல் எண்:', 'Mobile:')}</span>
                        <span className="font-bold text-charcoal font-mono">{selectedApp.mobile}</span>
                      </div>
                      <div>
                        <span className="text-slateText block text-[11px]">{t('அணி:', 'Wing:')}</span>
                        <span className="font-bold text-tvkRed-700">{selectedApp.selectedWingNameTa}</span>
                      </div>
                      <div>
                        <span className="text-slateText block text-[11px]">{t('வாக்காளர் எண்:', 'Voter ID No:')}</span>
                        <span className="font-mono font-bold text-tvkRed-800">
                          {selectedApp.voterIdNumber || selectedApp.tvkMembershipNumber || '—'}
                        </span>
                      </div>
                      {selectedApp.age && (
                        <div>
                          <span className="text-slateText block text-[11px]">{t('வயது & பிறந்த தேதி:', 'Age & DOB:')}</span>
                          <span className="font-bold text-charcoal">{selectedApp.age} yrs • {selectedApp.dob || '—'}</span>
                        </div>
                      )}
                      {selectedApp.gender && (
                        <div>
                          <span className="text-slateText block text-[11px]">{t('பாலினம்:', 'Gender:')}</span>
                          <span className="font-semibold text-charcoal">
                            {selectedApp.gender === 'male' ? t('ஆண்', 'Male') : selectedApp.gender === 'female' ? t('பெண்', 'Female') : t('மூன்றாம் பாலினத்தவர்', 'Transgender')}
                          </span>
                        </div>
                      )}
                      {selectedApp.guardianName && (
                        <div>
                          <span className="text-slateText block text-[11px]">{t('தந்தை/கணவர்/பாதுகாவலர்:', 'Father/Husband/Guardian:')}</span>
                          <span className="font-medium text-charcoal">{selectedApp.guardianName}</span>
                        </div>
                      )}
                      {selectedApp.occupation && (
                        <div>
                          <span className="text-slateText block text-[11px]">{t('தொழில்:', 'Occupation:')}</span>
                          <span className="font-medium text-charcoal">{selectedApp.occupation}</span>
                        </div>
                      )}
                      {selectedApp.place && (
                        <div>
                          <span className="text-slateText block text-[11px]">{t('ஊர் / பகுதி:', 'Place:')}</span>
                          <span className="font-medium text-charcoal">{selectedApp.place}</span>
                        </div>
                      )}
                      <div className="col-span-2 sm:col-span-3">
                        <span className="text-slateText block text-[11px]">{t('பஞ்சாயத்து / குக்கிராமம்:', 'Panchayat / Hamlet:')}</span>
                        <span className="font-bold text-charcoal">{selectedApp.panchayatOrWard}</span>
                      </div>
                      <div className="col-span-2 sm:col-span-3">
                        <span className="text-slateText block text-[11px]">{t('முகவரி:', 'Full Address:')}</span>
                        <span className="text-charcoal leading-relaxed">{selectedApp.address}</span>
                      </div>
                      {selectedApp.reviewNotes && (
                        <div className="col-span-2 sm:col-span-3 p-3 rounded-xl bg-tvkYellow-50/70 border border-tvkYellow-200">
                          <span className="text-slateText block text-[11px]">{t('நிர்வாகக் குறிப்பு:', 'Review Note:')}</span>
                          <span className="text-slate-800 font-medium">{selectedApp.reviewNotes}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Status Buttons */}
                  <div className="p-5 rounded-2xl bg-tvkYellow-50/70 border border-tvkYellow-300 space-y-3">
                    <h4 className="font-bold text-charcoal text-xs uppercase tracking-wider">
                      {t('விரைவு நிலை மாற்றம் (Quick Status Action)', 'Quick Status Action')}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          updateApplication(selectedApp.id, { status: 'approved' });
                          setSelectedApp({ ...selectedApp, status: 'approved' });
                          setApplications(getStoredApplications());
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-status-success hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition btn-tvk cursor-pointer"
                      >
                        <CheckCircle2 size={14} />
                        <span>{t('ஒப்புதல் அளி (Approve)', 'Approve')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          updateApplication(selectedApp.id, { status: 'under_review' });
                          setSelectedApp({ ...selectedApp, status: 'under_review' });
                          setApplications(getStoredApplications());
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition btn-tvk cursor-pointer"
                      >
                        <Clock size={14} />
                        <span>{t('பரிசீலனையில் வை (Under Review)', 'Under Review')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          updateApplication(selectedApp.id, { status: 'rejected' });
                          setSelectedApp({ ...selectedApp, status: 'rejected' });
                          setApplications(getStoredApplications());
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-status-error hover:bg-red-700 text-white font-bold text-xs shadow-sm transition btn-tvk cursor-pointer"
                      >
                        <XCircle size={14} />
                        <span>{t('நிராகரி (Reject)', 'Reject')}</span>
                      </button>

                      <a
                        href={buildSmsHref(selectedApp.mobile, buildMemberSmsBody(selectedApp))}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition btn-tvk cursor-pointer"
                      >
                        <MessageSquare size={14} />
                        <span>{t('SMS அனுப்பு (Send SMS)', 'Send SMS')}</span>
                      </a>
                    </div>
                  </div>

                  {/* Union ID Card Preview & Download */}
                  <div className="pt-2 border-t border-borderGrey">
                    <MemberIdCard member={selectedApp} compact />
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      )}

      {/* ADD MEMBER MODAL */}
      {showAddMemberModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowAddMemberModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 border border-borderGrey shadow-2xl max-h-[92vh] overflow-y-auto animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borderGrey pb-3">
              <div className="flex items-center gap-2">
                <UserPlus size={20} className="text-tvkRed-700" />
                <h3 className="text-lg font-bold text-charcoal font-tamil">
                  {t('புதிய உறுப்பினரை நேரடியாக சேர்க்க', 'Add New TVK Member')}
                </h3>
              </div>
              <button onClick={() => setShowAddMemberModal(false)} className="cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddMemberSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-bold mb-1">{t('முழுப் பெயர்', 'Full Name')} *</label>
                  <input
                    type="text"
                    required
                    value={newMember.fullName}
                    onChange={(e) => setNewMember({ ...newMember, fullName: e.target.value })}
                    placeholder="எ.கா. க. பாண்டியன்"
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">{t('மொபைல் எண்', 'Mobile')} *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={newMember.mobile}
                    onChange={(e) => setNewMember({ ...newMember, mobile: e.target.value })}
                    placeholder="9842100000"
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">{t('அணி', 'Select Wing')} *</label>
                  <select
                    value={newMember.selectedWingId}
                    onChange={(e) => setNewMember({ ...newMember, selectedWingId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 bg-white font-semibold"
                  >
                    {TVK_WINGS_LIST.map((w) => (
                      <option key={w.id} value={w.id}>
                        #{w.number} {w.nameTa}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1">{t('வாக்காளர் அடையாள எண்', 'Voter ID No.')}</label>
                  <input
                    type="text"
                    value={newMember.voterIdNumber}
                    onChange={(e) => setNewMember({ ...newMember, voterIdNumber: e.target.value })}
                    placeholder="எ.கா. AWJ2154607"
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 font-mono font-bold text-tvkRed-800"
                  />
                </div>

                {/* Panchayat */}
                <div>
                  <label className="block font-bold mb-1">{t('ஊராட்சி', 'Panchayat')} *</label>
                  <select
                    value={newMember.panchayatId}
                    onChange={(e) => {
                      const pId = e.target.value;
                      const p = VELLAKOVIL_EAST_PANCHAYATS.find(item => item.id === pId) || VELLAKOVIL_EAST_PANCHAYATS[0];
                      setNewMember({
                        ...newMember,
                        panchayatId: pId,
                        wardNumber: 1,
                        village: p.wards[0].villagesTa[0],
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 bg-white"
                  >
                    {VELLAKOVIL_EAST_PANCHAYATS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nameTa}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Ward */}
                <div>
                  <label className="block font-bold mb-1">{t('வார்டு', 'Ward')} *</label>
                  <select
                    value={newMember.wardNumber}
                    onChange={(e) => {
                      const wNum = Number(e.target.value);
                      const w = currentAddPanchayat.wards.find(item => item.wardNumber === wNum) || currentAddPanchayat.wards[0];
                      setNewMember({
                        ...newMember,
                        wardNumber: wNum,
                        village: w.villagesTa[0],
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 bg-white"
                  >
                    {currentAddPanchayat.wards.map((w) => (
                      <option key={w.wardNumber} value={w.wardNumber}>
                        வார்டு {w.wardNumber}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">{t('குக்கிராமம் / பகுதி', 'Hamlet')} *</label>
                  <select
                    value={newMember.village}
                    onChange={(e) => setNewMember({ ...newMember, village: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 bg-white font-semibold"
                  >
                    {currentAddWard.villagesTa.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">{t('தெரு / முகவரி', 'Address')}</label>
                  <input
                    type="text"
                    value={newMember.address}
                    onChange={(e) => setNewMember({ ...newMember, address: e.target.value })}
                    placeholder="தெரு, கதவு எண்..."
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-borderGrey">
                <button
                  type="button"
                  onClick={() => setShowAddMemberModal(false)}
                  className="px-4 py-2 rounded-xl border border-borderGrey text-charcoal font-medium btn-tvk cursor-pointer"
                >
                  {t('ரத்து', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold btn-tvk cursor-pointer border border-tvkYellow-400"
                >
                  {t('உறுப்பினரைச் சேர்க்க', 'Save Member')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* COMPLAINT INSPECTION / EDIT MODAL */}
      {selectedComplaint && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelectedComplaint(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 border border-borderGrey shadow-2xl max-h-[92vh] overflow-y-auto animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-borderGrey pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-extrabold text-tvkRed-800 text-sm">
                    {selectedComplaint.referenceNumber}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-tvkYellow-100 text-tvkYellow-900 font-bold text-[10px]">
                    {language === 'ta' ? selectedComplaint.categoryLabelTa : selectedComplaint.categoryLabelEn}
                  </span>
                </div>
                <h3 className={`text-xl font-bold text-charcoal ${language === 'ta' ? 'font-tamil' : 'font-english'}`}>
                  {t('பொதுமக்கள் புகார் ஆய்வு & திருத்து', 'Complaint Inspection & Edit')}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingComplaint(!isEditingComplaint)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer btn-tvk ${
                    isEditingComplaint 
                      ? 'bg-tvkYellow-400 text-charcoal' 
                      : 'bg-softBg hover:bg-borderGrey text-charcoal border border-borderGrey'
                  }`}
                >
                  <Edit3 size={13} />
                  <span>{isEditingComplaint ? t('பார்வை முறை', 'View') : t('புகாரைத் திருத்து', 'Edit Complaint')}</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleDeleteComplaint(selectedComplaint.id, e)}
                  className="p-1.5 rounded-xl bg-red-50 hover:bg-red-600 hover:text-white text-red-600 transition cursor-pointer"
                  title="Delete Complaint"
                >
                  <Trash2 size={16} />
                </button>

                <button
                  onClick={() => setSelectedComplaint(null)}
                  className="p-1.5 rounded-full hover:bg-softBg text-charcoal cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {updatingComplaintSuccess && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 size={16} className="text-emerald-600" />
                <span>{t('புகார் விவரங்கள் வெற்றிகரமாக சேமிக்கப்பட்டன!', 'Complaint updated and saved successfully!')}</span>
              </div>
            )}

            {/* EDIT COMPLAINT MODE */}
            {isEditingComplaint ? (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold mb-1">
                      {t('விண்ணப்பதாரர் பெயர் (Name)', 'Citizen Name')} *
                    </label>
                    <input
                      type="text"
                      value={complaintEditData.name}
                      onChange={(e) => setComplaintEditData({ ...complaintEditData, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-semibold text-charcoal outline-none focus:border-tvkRed-700"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-1">
                      {t('மொபைல் எண் (Phone)', 'Phone Number')} *
                    </label>
                    <input
                      type="tel"
                      value={complaintEditData.phone}
                      onChange={(e) => setComplaintEditData({ ...complaintEditData, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-mono font-semibold text-charcoal outline-none focus:border-tvkRed-700"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-1">
                      {t('பஞ்சாயத்து & வார்டு', 'Panchayat & Ward')} *
                    </label>
                    <input
                      type="text"
                      value={complaintEditData.panchayat}
                      onChange={(e) => setComplaintEditData({ ...complaintEditData, panchayat: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs text-charcoal outline-none focus:border-tvkRed-700"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-1">
                      {t('குறிப்பிட்ட இடம் / அடையாளம்', 'Location / Landmark')} *
                    </label>
                    <input
                      type="text"
                      value={complaintEditData.location}
                      onChange={(e) => setComplaintEditData({ ...complaintEditData, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs text-charcoal outline-none focus:border-tvkRed-700"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold mb-1">
                      {t('பிரச்சினையின் விவரம் (Description)', 'Description')} *
                    </label>
                    <textarea
                      rows={3}
                      value={complaintEditData.description}
                      onChange={(e) => setComplaintEditData({ ...complaintEditData, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs text-charcoal outline-none focus:border-tvkRed-700"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-1">
                      {t('தற்போதைய நிலை (Status)', 'Status')}
                    </label>
                    <select
                      value={complaintEditData.status}
                      onChange={(e) => setComplaintEditData({ ...complaintEditData, status: e.target.value as ComplaintStatus })}
                      className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs font-bold text-charcoal bg-white outline-none focus:border-tvkRed-700"
                    >
                      <option value="submitted">{t('புதியது (Submitted)', 'Submitted')}</option>
                      <option value="under_review">{t('பரிசீலனை (Under Review)', 'Under Review')}</option>
                      <option value="field_inspection">{t('கள ஆய்வு (Field Inspection)', 'Field Inspection')}</option>
                      <option value="action_taken">{t('மனு அனுப்பப்பட்டது (Action Forwarded)', 'Action Forwarded')}</option>
                      <option value="resolved">{t('தீர்வு (Resolved)', 'Resolved')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold mb-1">
                      {t('நடவடிக்கை எடுக்கும் பிரிவு (Assigned Desk)', 'Assigned Wing / Desk')}
                    </label>
                    <input
                      type="text"
                      value={complaintEditData.assignedWing}
                      onChange={(e) => setComplaintEditData({ ...complaintEditData, assignedWing: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs text-charcoal outline-none focus:border-tvkRed-700"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold mb-1">
                      {t('ஒன்றிய செயலக ஆய்வு அறிக்கை / குறிப்புகள்', 'Secretariat Inspection Remarks & Action Notes')}
                    </label>
                    <textarea
                      rows={3}
                      value={complaintEditData.adminNotes}
                      onChange={(e) => setComplaintEditData({ ...complaintEditData, adminNotes: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-borderGrey text-xs text-charcoal outline-none focus:border-tvkRed-700"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-borderGrey">
                  <button
                    type="button"
                    onClick={() => setIsEditingComplaint(false)}
                    className="px-4 py-2.5 rounded-xl border border-borderGrey font-bold text-xs text-charcoal hover:bg-softBg transition btn-tvk cursor-pointer"
                  >
                    {t('ரத்து செய்க', 'Cancel')}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveComplaintEdits}
                    className="px-6 py-2.5 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md border border-tvkYellow-400 transition btn-tvk cursor-pointer"
                  >
                    <Save size={14} />
                    <span>{t('மாற்றங்களைச் சேமி', 'Save Changes')}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* VIEW COMPLAINT MODE */
              <div className="space-y-5">
                {/* Re-Appeal Details Banner if applicable */}
                {selectedComplaint.isReappeal && (
                  <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 space-y-2 text-xs animate-scaleUp">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-amber-950 flex items-center gap-1.5 text-xs uppercase tracking-wide">
                        <RefreshCw size={14} className="text-amber-700 animate-spin" />
                        {t('🔄 இது 30-நாள் மறுமுறையீட்டு மனுவாகும் (Re-Appeal Petition)', 'Official 30-Day Re-Appeal Petition')}
                      </span>
                      {selectedComplaint.reappealDate && (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 font-mono font-bold text-[10px]">
                          {new Date(selectedComplaint.reappealDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    {selectedComplaint.reappealReason && (
                      <div className="p-3 rounded-xl bg-white border border-amber-300 text-amber-950">
                        <strong className="block text-amber-900 mb-1">{t('மறுமுறையீடு காரணம் / கள நிலவரம்:', 'Citizen Re-Appeal Note:')}</strong>
                        <p className="leading-relaxed text-[11px] font-medium">{selectedComplaint.reappealReason}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-softBg border border-borderGrey grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slateText block">{t('விண்ணப்பதாரர் பெயர்:', 'Complainant Name:')}</span>
                    <span className="font-bold text-charcoal text-sm">{selectedComplaint.name}</span>
                  </div>
                  <div>
                    <span className="text-slateText block">{t('மொபைல் எண்:', 'Mobile Number:')}</span>
                    <a
                      href={`tel:${selectedComplaint.phone}`}
                      className="font-mono font-bold text-tvkRed-700 text-sm hover:underline flex items-center gap-1"
                    >
                      <PhoneCall size={13} />
                      {selectedComplaint.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slateText block">{t('பஞ்சாயத்து / வார்டு:', 'Panchayat / Ward:')}</span>
                    <span className="font-semibold text-charcoal">{selectedComplaint.panchayat}</span>
                  </div>
                  <div>
                    <span className="text-slateText block">{t('குறிப்பிட்ட இடம் / அடையாளம்:', 'Exact Location / Landmark:')}</span>
                    <span className="font-semibold text-charcoal">{selectedComplaint.location}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-charcoal uppercase tracking-wider block">
                    {t('பிரச்சினையின் விவரம் (Resident Description):', 'Resident Grievance Description:')}
                  </span>
                  <div className="p-4 rounded-2xl bg-tvkYellow-50/60 border border-tvkYellow-200 text-xs sm:text-sm text-charcoal leading-relaxed whitespace-pre-wrap">
                    {selectedComplaint.description}
                  </div>
                </div>

                {selectedComplaint.adminNotes && (
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-tvkRed-900 uppercase tracking-wider block">
                      {t('ஒன்றிய செயலக ஆய்வு அறிக்கை:', 'Secretariat Inspection Remarks:')}
                    </span>
                    <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 leading-relaxed">
                      {selectedComplaint.adminNotes}
                    </div>
                  </div>
                )}

                {/* Quick Status Buttons */}
                <div className="space-y-2 pt-2 border-t border-borderGrey">
                  <span className="text-xs font-bold text-charcoal block mb-1">
                    {t('விரைவு நிலை மாற்றம்:', 'Quick Status Update:')}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(['under_review', 'field_inspection', 'action_taken', 'resolved'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          updateComplaint(selectedComplaint.id, {
                            status: st,
                            resolvedAt: st === 'resolved' ? new Date().toISOString() : undefined,
                          });
                          setSelectedComplaint({ ...selectedComplaint, status: st });
                          setComplaints(getStoredComplaints());
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer btn-tvk ${
                          selectedComplaint.status === st
                            ? 'bg-tvkRed-700 text-white'
                            : 'bg-softBg text-charcoal hover:bg-borderGrey border border-borderGrey'
                        }`}
                      >
                        {st === 'under_review' && <Clock size={12} />}
                        {st === 'field_inspection' && <MapPin size={12} />}
                        {st === 'action_taken' && <Building2 size={12} />}
                        {st === 'resolved' && <CheckCircle2 size={12} />}
                        <span>
                          {st === 'under_review' ? t('பரிசீலனை', 'Under Review') :
                           st === 'field_inspection' ? t('கள ஆய்வு', 'Field Inspection') :
                           st === 'action_taken' ? t('மனு அனுப்பப்பட்டது', 'Action Forwarded') :
                           t('தீர்வு', 'Resolved')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-borderGrey">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-4 py-2 rounded-xl bg-softBg hover:bg-borderGrey text-charcoal font-bold text-xs flex items-center gap-1.5 border border-borderGrey cursor-pointer btn-tvk"
                    >
                      <Printer size={14} />
                      <span>{t('அச்சிடுக', 'Print Sheet')}</span>
                    </button>

                    <a
                      href={buildSmsHref(selectedComplaint.phone, buildComplaintSmsBody(selectedComplaint))}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer btn-tvk"
                    >
                      <MessageSquare size={14} />
                      <span>{t('புகார்தாரருக்கு SMS அனுப்பு', 'Send SMS to Complainant')}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedComplaint(null)}
                    className="px-6 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold text-xs cursor-pointer btn-tvk"
                  >
                    {t('மூடுக', 'Close')}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ADD COMPLAINT MODAL */}
      {showAddComplaintModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowAddComplaintModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 border border-borderGrey shadow-2xl max-h-[92vh] overflow-y-auto animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borderGrey pb-3">
              <div className="flex items-center gap-2">
                <AlertCircle size={20} className="text-tvkRed-700" />
                <h3 className="text-lg font-bold text-charcoal font-tamil">
                  {t('புதிய பொதுமக்கள் புகார் பதிவு', 'Record New Civic Complaint')}
                </h3>
              </div>
              <button onClick={() => setShowAddComplaintModal(false)} className="cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddComplaintSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-bold mb-1">{t('விண்ணப்பதாரர் பெயர்', 'Name')} *</label>
                  <input
                    type="text"
                    required
                    value={newComplaintForm.name}
                    onChange={(e) => setNewComplaintForm({ ...newComplaintForm, name: e.target.value })}
                    placeholder="எ.கா. மு. கார்த்தி"
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">{t('மொபைல் எண்', 'Phone')} *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={newComplaintForm.phone}
                    onChange={(e) => setNewComplaintForm({ ...newComplaintForm, phone: e.target.value })}
                    placeholder="9842100000"
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">{t('ஊராட்சி', 'Panchayat')} *</label>
                  <select
                    value={newComplaintForm.panchayatId}
                    onChange={(e) => {
                      const pId = e.target.value;
                      const p = VELLAKOVIL_EAST_PANCHAYATS.find(item => item.id === pId) || VELLAKOVIL_EAST_PANCHAYATS[0];
                      setNewComplaintForm({
                        ...newComplaintForm,
                        panchayatId: pId,
                        wardNumber: 1,
                        village: p.wards[0].villagesTa[0],
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 bg-white"
                  >
                    {VELLAKOVIL_EAST_PANCHAYATS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nameTa}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1">{t('வார்டு', 'Ward')} *</label>
                  <select
                    value={newComplaintForm.wardNumber}
                    onChange={(e) => {
                      const wNum = Number(e.target.value);
                      const w = currentAddCmpPanchayat.wards.find(item => item.wardNumber === wNum) || currentAddCmpPanchayat.wards[0];
                      setNewComplaintForm({
                        ...newComplaintForm,
                        wardNumber: wNum,
                        village: w.villagesTa[0],
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 bg-white"
                  >
                    {currentAddCmpPanchayat.wards.map((w) => (
                      <option key={w.wardNumber} value={w.wardNumber}>
                        வார்டு {w.wardNumber}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">{t('குக்கிராமம் / பகுதி', 'Hamlet')} *</label>
                  <select
                    value={newComplaintForm.village}
                    onChange={(e) => setNewComplaintForm({ ...newComplaintForm, village: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 bg-white"
                  >
                    {currentAddCmpWard.villagesTa.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1">{t('குறிப்பிட்ட இடம் / அடையாளம்', 'Location')} *</label>
                  <input
                    type="text"
                    value={newComplaintForm.location}
                    onChange={(e) => setNewComplaintForm({ ...newComplaintForm, location: e.target.value })}
                    placeholder="தெரு / கோவில் அருகில்..."
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">{t('பிரச்சினை வகை', 'Category')}</label>
                  <select
                    value={newComplaintForm.category}
                    onChange={(e) => setNewComplaintForm({ ...newComplaintForm, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700 bg-white"
                  >
                    <option value="roads">{t('சாலை பராமரிப்பு', 'Roads')}</option>
                    <option value="water">{t('குடிநீர் வசதி', 'Drinking Water')}</option>
                    <option value="streetlights">{t('தெருவிளக்கு', 'Streetlights')}</option>
                    <option value="sanitation">{t('சாக்கடை / துப்புரவு', 'Drainage / Sanitation')}</option>
                    <option value="waterbodies">{t('நீர்நிலை பாதுகாப்பு', 'Waterbodies')}</option>
                    <option value="farmer_weaver">{t('விவசாய / நெசவாளர்', 'Farmer / Weaver')}</option>
                    <option value="general">{t('இதர பொதுநலன்', 'Other')}</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">{t('பிரச்சினையின் விவரம்', 'Description')} *</label>
                  <textarea
                    required
                    rows={3}
                    value={newComplaintForm.description}
                    onChange={(e) => setNewComplaintForm({ ...newComplaintForm, description: e.target.value })}
                    placeholder="பிரச்சினையின் முழு விவரம்..."
                    className="w-full px-3 py-2 rounded-xl border border-borderGrey outline-none focus:border-tvkRed-700"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-borderGrey">
                <button
                  type="button"
                  onClick={() => setShowAddComplaintModal(false)}
                  className="px-4 py-2 rounded-xl border border-borderGrey text-charcoal font-medium btn-tvk cursor-pointer"
                >
                  {t('ரத்து', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold btn-tvk cursor-pointer border border-tvkYellow-400"
                >
                  {t('புகாரைப் பதிவு செய்க', 'Save Complaint')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD ANNOUNCEMENT MODAL */}
      {showAddAnnModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowAddAnnModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 border border-borderGrey shadow-2xl animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borderGrey pb-3">
              <h3 className="text-lg font-bold text-charcoal font-tamil">
                {t('புதிய அறிவிப்பு சேர்க்க', 'New Notice')}
              </h3>
              <button onClick={() => setShowAddAnnModal(false)} className="cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddAnnSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">அறிவிப்பு தலைப்பு (தமிழ்) *</label>
                <input
                  type="text"
                  required
                  value={newAnn.titleTa}
                  onChange={(e) => setNewAnn({ ...newAnn, titleTa: e.target.value })}
                  placeholder="சுற்றறிக்கை தலைப்பு..."
                  className="w-full px-3 py-2 rounded-xl border border-borderGrey text-sm"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">விவரம் (Content) *</label>
                <textarea
                  required
                  rows={3}
                  value={newAnn.contentTa}
                  onChange={(e) => setNewAnn({ ...newAnn, contentTa: e.target.value })}
                  placeholder="அறிவிப்பின் முழு விவரம்..."
                  className="w-full px-3 py-2 rounded-xl border border-borderGrey text-sm"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddAnnModal(false)}
                  className="px-4 py-2 rounded-xl border border-borderGrey text-charcoal font-medium btn-tvk cursor-pointer"
                >
                  {t('ரத்து செய்க', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-tvkRed-700 text-white font-bold btn-tvk cursor-pointer"
                >
                  {t('வெளியிடுக', 'Publish Notice')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ANNOUNCEMENT MODAL */}
      {editingAnn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setEditingAnn(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 border border-borderGrey shadow-2xl animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borderGrey pb-3">
              <h3 className="text-lg font-bold text-charcoal font-tamil">
                {t('அறிவிப்பைத் திருத்து', 'Edit Notice')}
              </h3>
              <button onClick={() => setEditingAnn(null)} className="cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEditAnnSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">அறிவிப்பு தலைப்பு (தமிழ்) *</label>
                <input
                  type="text"
                  required
                  value={editingAnn.titleTa}
                  onChange={(e) => setEditingAnn({ ...editingAnn, titleTa: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-borderGrey text-sm"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">அறிவிப்பு விவரம் (Content) *</label>
                <textarea
                  required
                  rows={4}
                  value={editingAnn.contentTa}
                  onChange={(e) => setEditingAnn({ ...editingAnn, contentTa: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-borderGrey text-sm"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingAnn(null)}
                  className="px-4 py-2 rounded-xl border border-borderGrey text-charcoal font-medium btn-tvk cursor-pointer"
                >
                  {t('ரத்து செய்க', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-tvkRed-700 text-white font-bold btn-tvk cursor-pointer"
                >
                  {t('சேமிக்க', 'Save Notice')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD ACTIVITY MODAL */}
      {showAddActivityModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowAddActivityModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 border border-borderGrey shadow-2xl animate-scaleUp max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borderGrey pb-3">
              <h3 className="text-lg font-bold text-charcoal font-tamil flex items-center gap-2">
                <HeartHandshake className="text-tvkRed-700" size={20} />
                <span>{t('புதிய களப்பணி பதிவு செய்க', 'Add New Activity')}</span>
              </h3>
              <button onClick={() => setShowAddActivityModal(false)} className="cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddActivitySubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('களப்பணி தலைப்பு (தமிழ்) *', 'Activity Title (Tamil) *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={newActivityForm.titleTa}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, titleTa: e.target.value })}
                    placeholder="எ.கா. வேலம்பாளையம் ஏரி கரையோர தூய்மைப்பணி"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs font-tamil outline-none focus:border-tvkRed-700"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('தலைப்பு (ஆங்கிலம்)', 'Activity Title (English)')}
                  </label>
                  <input
                    type="text"
                    value={newActivityForm.titleEn}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, titleEn: e.target.value })}
                    placeholder="e.g. Velampalayam Lake Bund Cleanliness Mission"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('நடைபெற்ற தேதி *', 'Date *')}
                  </label>
                  <input
                    type="date"
                    required
                    value={newActivityForm.date}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('பிரிவு (Category) *', 'Category *')}
                  </label>
                  <select
                    value={newActivityForm.category}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 bg-white"
                  >
                    <option value="சமூக சேவை / Community Aid">சமூக சேவை / Community Aid</option>
                    <option value="கல்வி சேவை / Education">கல்வி சேவை / Education</option>
                    <option value="நீர்நிலை பாதுகாப்பு / Lake Conservation">நீர்நிலை பாதுகாப்பு / Lake Conservation</option>
                    <option value="சுற்றுச்சூழல் / Environment">சுற்றுச்சூழல் / Environment</option>
                    <option value="தொழிலாளர் நலன் / Worker Welfare">தொழிலாளர் நலன் / Worker Welfare</option>
                    <option value="விளையாட்டு / Youth Sports">விளையாட்டு / Youth Sports</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('இடம் (தமிழ்) *', 'Location (Tamil) *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={newActivityForm.locationTa}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, locationTa: e.target.value })}
                    placeholder="எ.கா. வேலம்பாளையம் ஊராட்சி ஒன்றிய பள்ளி"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-tamil"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('இணைந்த அணி (Wing Tag)', 'Wing Tag')}
                  </label>
                  <input
                    type="text"
                    value={newActivityForm.wingTagTa}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, wingTagTa: e.target.value })}
                    placeholder="எ.கா. தொண்டரணி & இளைஞரணி"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-tamil"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('பங்கேற்ற தோழர்கள் எண்ணிக்கை', 'Participants Count')}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={newActivityForm.participantsCount}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, participantsCount: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('புகைப்பட இணைப்பு (Image URL)', 'Image URL')}
                  </label>
                  <input
                    type="url"
                    value={newActivityForm.imageUrl}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, imageUrl: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('களப்பணி விளக்கம் (தமிழ்) *', 'Description (Tamil) *')}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newActivityForm.descriptionTa}
                    onChange={(e) => setNewActivityForm({ ...newActivityForm, descriptionTa: e.target.value })}
                    placeholder="களப்பணியின் முழுமையான விபரம்..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-tamil"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-borderGrey">
                <button
                  type="button"
                  onClick={() => setShowAddActivityModal(false)}
                  className="px-4 py-2 rounded-xl border border-borderGrey text-charcoal font-medium btn-tvk cursor-pointer"
                >
                  {t('ரத்து', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold btn-tvk cursor-pointer border border-tvkYellow-400"
                >
                  {t('களப்பணியைப் பதிவு செய்க', 'Publish Activity')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ACTIVITY MODAL */}
      {editingActivity && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setEditingActivity(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 border border-borderGrey shadow-2xl animate-scaleUp max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borderGrey pb-3">
              <h3 className="text-lg font-bold text-charcoal font-tamil flex items-center gap-2">
                <Edit3 className="text-tvkRed-700" size={20} />
                <span>{t('களப்பணியைத் திருத்து', 'Edit Activity')}</span>
              </h3>
              <button onClick={() => setEditingActivity(null)} className="cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEditActivitySubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('களப்பணி தலைப்பு (தமிழ்) *', 'Activity Title (Tamil) *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={editingActivity.titleTa}
                    onChange={(e) => setEditingActivity({ ...editingActivity, titleTa: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs font-tamil outline-none focus:border-tvkRed-700"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('தலைப்பு (ஆங்கிலம்)', 'Activity Title (English)')}
                  </label>
                  <input
                    type="text"
                    value={editingActivity.titleEn}
                    onChange={(e) => setEditingActivity({ ...editingActivity, titleEn: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('தேதி *', 'Date *')}
                  </label>
                  <input
                    type="date"
                    required
                    value={editingActivity.date}
                    onChange={(e) => setEditingActivity({ ...editingActivity, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('பிரிவு *', 'Category *')}
                  </label>
                  <select
                    value={editingActivity.category}
                    onChange={(e) => setEditingActivity({ ...editingActivity, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 bg-white"
                  >
                    <option value="சமூக சேவை / Community Aid">சமூக சேவை / Community Aid</option>
                    <option value="கல்வி சேவை / Education">கல்வி சேவை / Education</option>
                    <option value="நீர்நிலை பாதுகாப்பு / Lake Conservation">நீர்நிலை பாதுகாப்பு / Lake Conservation</option>
                    <option value="சுற்றுச்சூழல் / Environment">சுற்றுச்சூழல் / Environment</option>
                    <option value="தொழிலாளர் நலன் / Worker Welfare">தொழிலாளர் நலன் / Worker Welfare</option>
                    <option value="விளையாட்டு / Youth Sports">விளையாட்டு / Youth Sports</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('இடம் (தமிழ்) *', 'Location (Tamil) *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={editingActivity.locationTa}
                    onChange={(e) => setEditingActivity({ ...editingActivity, locationTa: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-tamil"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('இணைந்த அணி', 'Wing Tag')}
                  </label>
                  <input
                    type="text"
                    value={editingActivity.wingTagTa || ''}
                    onChange={(e) => setEditingActivity({ ...editingActivity, wingTagTa: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-tamil"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('பங்கேற்ற தோழர்கள் எண்ணிக்கை', 'Participants Count')}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={editingActivity.participantsCount || 20}
                    onChange={(e) => setEditingActivity({ ...editingActivity, participantsCount: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('புகைப்பட இணைப்பு (Image URL)', 'Image URL')}
                  </label>
                  <input
                    type="url"
                    value={editingActivity.imageUrl}
                    onChange={(e) => setEditingActivity({ ...editingActivity, imageUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1 text-charcoal">
                    {t('களப்பணி விளக்கம் (தமிழ்) *', 'Description (Tamil) *')}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={editingActivity.descriptionTa}
                    onChange={(e) => setEditingActivity({ ...editingActivity, descriptionTa: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderGrey text-xs outline-none focus:border-tvkRed-700 font-tamil"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-borderGrey">
                <button
                  type="button"
                  onClick={() => setEditingActivity(null)}
                  className="px-4 py-2 rounded-xl border border-borderGrey text-charcoal font-medium btn-tvk cursor-pointer"
                >
                  {t('ரத்து', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-tvkRed-700 hover:bg-tvkRed-800 text-white font-bold btn-tvk cursor-pointer border border-tvkYellow-400"
                >
                  {t('மாற்றங்களைச் சேமிக்க', 'Save Changes')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}