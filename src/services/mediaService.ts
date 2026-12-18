/**
 * Website Media & Image Management Service
 * Currently persists custom image overrides in localStorage so Admin edits work immediately.
 * Structured with a Cloudinary-ready upload adapter for future cloud integration.
 */

export interface SiteMediaConfig {
  heroImage: string;
  loginImages: string[];
  bannerFarming: string;
  bannerTemple: string;
  bannerCulture: string;
  cloudinaryCloudName?: string;
  cloudinaryUploadPreset?: string;
}

const STORAGE_KEY = 'vkv_tvk_site_media_v1';

export const DEFAULT_SITE_MEDIA: SiteMediaConfig = {
  heroImage: '/images/thalapathy-vijay-hero.jpg',
  loginImages: [
    '/images/thalapathy-vijay-hero.jpg',
    '/images/thalapathy-vijay-official.jpg',
    '/images/thalapathy-vijay-portrait.jpg',
  ],
  bannerFarming: '/images/banner-farming.png',
  bannerTemple: '/images/banner-temple.png',
  bannerCulture: '/images/banner-village-culture.png',
  cloudinaryCloudName: '',
  cloudinaryUploadPreset: '',
};

export function getSiteMedia(): SiteMediaConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_MEDIA;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_MEDIA;
    return { ...DEFAULT_SITE_MEDIA, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SITE_MEDIA;
  }
}

export function saveSiteMedia(updates: Partial<SiteMediaConfig>): SiteMediaConfig {
  const current = getSiteMedia();
  const next = { ...current, ...updates };
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function resetSiteMedia(): SiteMediaConfig {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
  return DEFAULT_SITE_MEDIA;
}

/**
 * Future Cloudinary Upload Helper
 * When cloudinaryCloudName & cloudinaryUploadPreset are configured in Admin,
 * files can be uploaded directly to Cloudinary; otherwise falls back to local Data URL.
 */
export async function uploadMediaFile(file: File): Promise<{ url: string; source: 'cloudinary' | 'local' }> {
  const config = getSiteMedia();

  if (config.cloudinaryCloudName && config.cloudinaryUploadPreset) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', config.cloudinaryUploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudinaryCloudName}/image/upload`,
      { method: 'POST', body: formData }
    );

    if (response.ok) {
      const data = await response.json();
      if (data.secure_url) {
        return { url: data.secure_url, source: 'cloudinary' };
      }
    }
  }

  // Local fallback (Data URL) until Cloudinary is connected
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  return { url: dataUrl, source: 'local' };
}
