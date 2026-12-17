import { Application, ActivityItem, AnnouncementItem, GalleryItem, Complaint } from '@/types';
import {
  INITIAL_APPLICATIONS,
  INITIAL_ACTIVITIES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_GALLERY,
  INITIAL_COMPLAINTS,
} from './mockData';

const STORAGE_KEYS = {
  APPLICATIONS: 'vkv_tvk_applications_v2',
  ACTIVITIES: 'vkv_tvk_activities_v2',
  ANNOUNCEMENTS: 'vkv_tvk_announcements_v2',
  GALLERY: 'vkv_tvk_gallery_v2',
  COMPLAINTS: 'vkv_tvk_complaints_v2',
  ADMIN_AUTH: 'vkv_admin_session',
  REGISTRATION_DRAFT: 'vkv_member_draft_v2',
};

// Application storage functions
export function getStoredApplications(): Application[] {
  if (typeof window === 'undefined') return INITIAL_APPLICATIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(INITIAL_APPLICATIONS));
      return INITIAL_APPLICATIONS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(INITIAL_APPLICATIONS));
      return INITIAL_APPLICATIONS;
    }
    return parsed;
  } catch {
    return INITIAL_APPLICATIONS;
  }
}

export function saveApplication(newApp: Application): void {
  if (typeof window === 'undefined') return;
  const current = getStoredApplications();
  const updated = [newApp, ...current];
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
}

export function updateApplication(id: string, updates: Partial<Application>): Application | null {
  if (typeof window === 'undefined') return null;
  const current = getStoredApplications();
  const index = current.findIndex(app => app.id === id);
  if (index === -1) return null;
  
  const updatedApp = {
    ...current[index],
    ...updates,
  };
  current[index] = updatedApp;
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(current));
  return updatedApp;
}

export function deleteApplication(id: string): void {
  if (typeof window === 'undefined') return;
  const current = getStoredApplications();
  const updated = current.filter(app => app.id !== id);
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
}

export function findApplicationByRefAndPhone(refNumber: string, phone: string): Application | undefined {
  const current = getStoredApplications();
  const cleanRef = refNumber.trim().toUpperCase();
  const cleanPhone = phone.trim().replace(/\D/g, '').slice(-10);
  
  return current.find(app => {
    const appRef = app.referenceNumber.trim().toUpperCase();
    const appPhone = app.mobile.trim().replace(/\D/g, '').slice(-10);
    return appRef === cleanRef && appPhone === cleanPhone;
  });
}

export function findApplicationByRef(refNumber: string): Application | undefined {
  const current = getStoredApplications();
  const cleanRef = refNumber.trim().toUpperCase();
  if (!cleanRef) return undefined;
  return current.find(app => app.referenceNumber.trim().toUpperCase() === cleanRef);
}

// REAL LIVE REGISTRATION COUNT (No false inflated numbers)
export function getRegisteredMembersCount(): number {
  const apps = getStoredApplications();
  return apps.length;
}

// Recent registered volunteers / members for the home page
export function getRecentMembersList(limit = 6): Application[] {
  const apps = getStoredApplications();
  return apps.slice(0, limit);
}

// Activities storage
export function getStoredActivities(): ActivityItem[] {
  if (typeof window === 'undefined') return INITIAL_ACTIVITIES;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(INITIAL_ACTIVITIES));
      return INITIAL_ACTIVITIES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ACTIVITIES;
  }
}

export function saveActivity(act: ActivityItem): void {
  if (typeof window === 'undefined') return;
  const current = getStoredActivities();
  const updated = [act, ...current];
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(updated));
}

export function updateActivity(id: string, updates: Partial<ActivityItem>): ActivityItem | null {
  if (typeof window === 'undefined') return null;
  const current = getStoredActivities();
  const index = current.findIndex(a => a.id === id);
  if (index === -1) return null;
  const updatedItem = { ...current[index], ...updates };
  current[index] = updatedItem;
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(current));
  return updatedItem;
}

export function deleteActivity(id: string): void {
  if (typeof window === 'undefined') return;
  const current = getStoredActivities();
  const updated = current.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(updated));
}

// Announcements storage
export function getStoredAnnouncements(): AnnouncementItem[] {
  if (typeof window === 'undefined') return INITIAL_ANNOUNCEMENTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(INITIAL_ANNOUNCEMENTS));
      return INITIAL_ANNOUNCEMENTS;
    }
    const parsed: AnnouncementItem[] = JSON.parse(raw);
    // Ensure new upcoming events from INITIAL_ANNOUNCEMENTS are present
    const existingIds = new Set(parsed.map(a => a.id));
    const missing = INITIAL_ANNOUNCEMENTS.filter(init => !existingIds.has(init.id));
    if (missing.length > 0) {
      const merged = [...parsed, ...missing];
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(merged));
      return merged;
    }
    return parsed;
  } catch {
    return INITIAL_ANNOUNCEMENTS;
  }
}

export function saveAnnouncement(ann: AnnouncementItem): void {
  if (typeof window === 'undefined') return;
  const current = getStoredAnnouncements();
  const updated = [ann, ...current];
  localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(updated));
}

export function updateAnnouncement(id: string, updates: Partial<AnnouncementItem>): AnnouncementItem | null {
  if (typeof window === 'undefined') return null;
  const current = getStoredAnnouncements();
  const index = current.findIndex(a => a.id === id);
  if (index === -1) return null;
  const updatedItem = { ...current[index], ...updates };
  current[index] = updatedItem;
  localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(current));
  return updatedItem;
}

export function deleteAnnouncement(id: string): void {
  if (typeof window === 'undefined') return;
  const current = getStoredAnnouncements();
  const updated = current.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(updated));
}

// Gallery storage
export function getStoredGallery(): GalleryItem[] {
  if (typeof window === 'undefined') return INITIAL_GALLERY;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GALLERY);
    return raw ? JSON.parse(raw) : INITIAL_GALLERY;
  } catch {
    return INITIAL_GALLERY;
  }
}

// Draft saving
export function saveRegistrationDraft(data: Record<string, any>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.REGISTRATION_DRAFT, JSON.stringify({ data, savedAt: new Date().toISOString() }));
}

export function getRegistrationDraft(): Record<string, any> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.REGISTRATION_DRAFT);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.data || null;
  } catch {
    return null;
  }
}

export function clearRegistrationDraft(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.REGISTRATION_DRAFT);
}

// Generate reference number
export function generateReferenceNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `TVK-VKV-${year}-${random}`;
}

// Complaint storage functions
export function getStoredComplaints(): Complaint[] {
  if (typeof window === 'undefined') return INITIAL_COMPLAINTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPLAINTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(INITIAL_COMPLAINTS));
      return INITIAL_COMPLAINTS;
    }
    const parsed: Complaint[] = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(INITIAL_COMPLAINTS));
      return INITIAL_COMPLAINTS;
    }
    // Ensure initial demo complaints have reappeal data merged if not already set
    const existingIds = new Set(parsed.map(c => c.id));
    const missing = INITIAL_COMPLAINTS.filter(init => !existingIds.has(init.id));
    if (missing.length > 0) {
      const merged = [...parsed, ...missing];
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(merged));
      return merged;
    }
    return parsed;
  } catch {
    return INITIAL_COMPLAINTS;
  }
}

export function saveComplaint(newCmp: Complaint): void {
  if (typeof window === 'undefined') return;
  const current = getStoredComplaints();
  const updated = [newCmp, ...current];
  localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(updated));
}

export function updateComplaint(id: string, updates: Partial<Complaint>): Complaint | null {
  if (typeof window === 'undefined') return null;
  const current = getStoredComplaints();
  const index = current.findIndex(c => c.id === id);
  if (index === -1) return null;
  
  const updated = {
    ...current[index],
    ...updates,
  };
  current[index] = updated;
  localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(current));
  return updated;
}

export function deleteComplaint(id: string): void {
  if (typeof window === 'undefined') return;
  const current = getStoredComplaints();
  const updated = current.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(updated));
}

export function findComplaintByRefAndPhone(refNumber: string, phone: string): Complaint | undefined {
  const list = getStoredComplaints();
  const cleanPhone = phone.replace(/\D/g, '');
  const cleanRef = refNumber.trim().toUpperCase();

  // If both provided, match both
  if (cleanRef && cleanPhone) {
    const bothMatch = list.find(c => {
      const cPhone = c.phone.replace(/\D/g, '');
      const cRef = c.referenceNumber.trim().toUpperCase();
      return (cRef === cleanRef || cRef.includes(cleanRef)) && (cPhone === cleanPhone || cPhone.endsWith(cleanPhone) || cleanPhone.endsWith(cPhone));
    });
    if (bothMatch) return bothMatch;
  }

  // If ref provided, find by ref
  if (cleanRef) {
    const refMatch = list.find(c => {
      const cRef = c.referenceNumber.trim().toUpperCase();
      return cRef === cleanRef || cRef.includes(cleanRef);
    });
    if (refMatch) return refMatch;
  }

  // If phone provided, find by phone
  if (cleanPhone) {
    const phoneMatch = list.find(c => {
      const cPhone = c.phone.replace(/\D/g, '');
      return cPhone === cleanPhone || cPhone.endsWith(cleanPhone) || cleanPhone.endsWith(cPhone);
    });
    if (phoneMatch) return phoneMatch;
  }

  return undefined;
}

export function searchAllComplaintsByPhone(phone: string): Complaint[] {
  const list = getStoredComplaints();
  const cleanPhone = phone.replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length < 5) return [];

  return list.filter(c => {
    const cPhone = c.phone.replace(/\D/g, '');
    return cPhone === cleanPhone || cPhone.endsWith(cleanPhone) || cleanPhone.endsWith(cPhone);
  });
}

export function generateComplaintReferenceNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `TVK-CMP-${year}-${random}`;
}
