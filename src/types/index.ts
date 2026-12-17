export type ApplicationStatus = 'pending' | 'under_review' | 'approved' | 'rejected';

export interface Application {
  id: string;
  referenceNumber: string; // e.g. TVK-VKV-2026-0012
  isTvkMember: boolean; // "Do you want to join as TVK member?"
  fullName: string;
  fullNameTa?: string; // Tamil name printed on Union ID Card
  age?: number;
  dob?: string;
  gender?: 'male' | 'female' | 'transgender';
  bloodGroup?: string;
  place?: string;
  occupation?: string;
  guardianName?: string; // Father / Husband / Guardian Name
  panchayatOrWard: string;
  panchayatId?: string;
  wardNumber?: number;
  villageHamlet?: string;
  selectedWingId: string; // one of the 28 wings
  selectedWingNameTa: string;
  selectedWingNameEn: string;
  mobile: string;
  email?: string;
  address: string;
  voterIdNumber?: string; // e.g. AWJ2154607 from official TVK Membership Card
  tvkMembershipNumber?: string;
  tvkCardFileUrl?: string;
  tvkCardFileName?: string;
  photoFileUrl?: string;
  photoFileName?: string;
  status: ApplicationStatus;
  consentAgreed: boolean;
  submissionDate: string;
  reviewNotes?: string;
  rejectionReason?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  auditTrail: {
    action: string;
    performedBy: string;
    timestamp: string;
    note?: string;
  }[];
}

export interface ActivityItem {
  id: string;
  titleTa: string;
  titleEn: string;
  date: string;
  locationTa: string;
  locationEn: string;
  descriptionTa: string;
  descriptionEn: string;
  category: string;
  imageUrl: string;
  participantsCount?: number;
  wingTagTa?: string;
  wingTagEn?: string;
}

export interface AnnouncementItem {
  id: string;
  titleTa: string;
  titleEn: string;
  date: string;
  contentTa: string;
  contentEn: string;
  category: 'general' | 'registration' | 'urgent' | 'event';
  isFeatured: boolean;
  published: boolean;
  isUpcomingEvent?: boolean;
  eventDate?: string;
  eventTime?: string;
  eventVenueTa?: string;
  eventVenueEn?: string;
  organizingWingTa?: string;
  organizingWingEn?: string;
}

export interface GalleryItem {
  id: string;
  titleTa: string;
  titleEn: string;
  date: string;
  category: string;
  imageUrl: string;
  captionTa: string;
  captionEn: string;
}

export type UserRole = 'super_admin' | 'union_secretary' | 'reviewer';

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  titleTa: string;
  titleEn: string;
}

export type ComplaintStatus = 'submitted' | 'under_review' | 'field_inspection' | 'action_taken' | 'resolved';

export interface Complaint {
  id: string;
  referenceNumber: string; // e.g. TVK-CMP-2026-0012
  name: string;
  phone: string;
  panchayat: string;
  panchayatId?: string;
  wardNumber?: number;
  villageHamlet?: string;
  location: string;
  category: 'roads' | 'water' | 'sanitation' | 'streetlights' | 'waterbodies' | 'farmer_weaver' | 'general';
  categoryLabelTa: string;
  categoryLabelEn: string;
  description: string;
  status: ComplaintStatus;
  submissionDate: string;
  adminNotes?: string;
  assignedWing?: string;
  resolvedAt?: string;

  // Re-appeal fields
  isReappeal?: boolean;
  reappealCount?: number;
  reappealDate?: string;
  reappealReason?: string;
  reappealStatus?: 'pending' | 'reviewed' | 'resolved';
}
