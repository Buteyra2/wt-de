import { createClient, User, Session } from '@supabase/supabase-js';

// Safe environment variable retrieval (normalizes /rest/v1/ if pasted from Data API)
const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseUrl = rawSupabaseUrl
  .replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '');
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl.startsWith('https://')
);

// Initialize Supabase client
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

// ==============================================================================
// AUTHENTICATION HELPERS (Passwordless Magic Link & OTP)
// ==============================================================================

/**
 * Sign in or sign up via Passwordless Magic Link / Email OTP
 */
export async function signInWithEmailOtp(email: string) {
  if (!supabase) {
    return {
      error: new Error('Supabase yapılandırılmamış. Lütfen VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY tanımlayın.'),
    };
  }

  const { data, error } = await supabase.auth.signInWithOtp({
    email: email.trim().toLowerCase(),
    options: {
      emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
    },
  });

  return { data, error };
}

/**
 * Verify Email OTP Token (if user inputs 6-digit verification code)
 */
export async function verifyEmailOtp(email: string, token: string) {
  if (!supabase) {
    return { error: new Error('Supabase yapılandırılmamış.') };
  }

  const { data, error } = await supabase.auth.verifyOtp({
    email: email.trim().toLowerCase(),
    token: token.trim(),
    type: 'email',
  });

  return { data, error };
}

/**
 * Sign out user securely
 */
export async function signOutUser() {
  if (!supabase) return { error: null };
  const { error } = await supabase.auth.signOut();
  return { error };
}

/**
 * Get current session user
 */
export async function getCurrentUser(): Promise<User | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user || null;
}

// ==============================================================================
// STORAGE HELPERS (Profile Photo Upload with Validation & Strict Isolation)
// ==============================================================================

export interface UploadAvatarResult {
  url?: string;
  filePath?: string;
  error?: string;
}

/**
 * Validate and upload profile avatar to Supabase Storage
 */
export async function uploadProfileAvatar(
  file: File,
  userId: string
): Promise<UploadAvatarResult> {
  // 1. Validate File Size (Max 2.5 MB)
  const MAX_SIZE_BYTES = 2.5 * 1024 * 1024;
  if (file.size > MAX_SIZE_BYTES) {
    return { error: 'Dosya boyutu çok büyük. Lütfen 2.5 MB altında bir fotoğraf seçin.' };
  }

  // 2. Validate MIME Type (JPG, PNG, WEBP)
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    return { error: 'Desteklenmeyen dosya türü. Yalnızca JPG, PNG veya WEBP yükleyebilirsiniz.' };
  }

  // If Supabase is not configured, generate a local Data URL for seamless offline usage
  if (!supabase) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({ url: reader.result as string, filePath: 'local-avatar' });
      };
      reader.onerror = () => {
        resolve({ error: 'Görsel işlenirken bir hata oluştu.' });
      };
      reader.readAsDataURL(file);
    });
  }

  try {
    const fileExt = file.name.split('.').pop() || 'webp';
    // User-isolated directory path: `${userId}/avatar-${timestamp}.${ext}`
    const filePath = `${userId}/avatar-${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('profile-photos')
      .upload(filePath, file, {
        upsert: true,
        contentType: file.type,
      });

    if (uploadError) {
      // If bucket does not exist or network error, fallback to data URL with friendly notice
      console.warn('Storage upload error:', uploadError.message);
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          resolve({
            url: reader.result as string,
            filePath,
            error: `Storage uyarısı (${uploadError.message}). Görsel yerel olarak kaydedildi.`
          });
        };
        reader.readAsDataURL(file);
      });
    }

    // Get signed URL (valid for 1 year) or public URL if bucket is configured
    const { data: signedData, error: signError } = await supabase.storage
      .from('profile-photos')
      .createSignedUrl(filePath, 60 * 60 * 24 * 365); // 1 year

    if (signError || !signedData?.signedUrl) {
      const { data: publicData } = supabase.storage
        .from('profile-photos')
        .getPublicUrl(filePath);
      return { url: publicData.publicUrl, filePath };
    }

    return { url: signedData.signedUrl, filePath };
  } catch (err: any) {
    return { error: err?.message || 'Fotoğraf yüklenemedi.' };
  }
}

// ==============================================================================
// DATA PRIVACY, EXPORT & BACKUP HELPERS (Section 18 & 19)
// ==============================================================================

/**
 * Export all user data as a JSON file for local backup
 */
export function exportAllUserDataAsJson(userData: Record<string, any>) {
  const dateStr = new Date().toISOString().split('T')[0];
  const payload = {
    app: 'Mindora',
    exportedAt: new Date().toISOString(),
    version: '2.0.0',
    data: userData,
  };

  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(payload, null, 2)
  )}`;

  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute('download', `mindora-yedek-${dateStr}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
