/**
 * Client HTTP centralisé de l'API Ami Secret.
 * Gère l'URL de base, le jeton d'auth, la sérialisation JSON et la
 * normalisation des erreurs en `ApiError`.
 */

import i18n from '@/i18n';

const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';

/** Adresse absolue d'une ressource servie par l'API (ex. photo de profil). */
export function apiAsset(path: string | null | undefined): string | null {
  if (!path) return null;
  return path.startsWith('/') ? `${API_URL}${path}` : path;
}

/** true si le lien est une adresse web http(s) — les autres (javascript:…) ne sont jamais rendus cliquables. */
export function isWebLink(url: string | null | undefined): url is string {
  return !!url && /^https?:\/\/\S+$/i.test(url.trim());
}

export interface ApiErrorDetail {
  path: string;
  message: string;
}

export class ApiError extends Error {
  status: number;
  details?: ApiErrorDetail[];

  constructor(message: string, status: number, details?: ApiErrorDetail[]) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  // Pour un FormData, on laisse le navigateur poser le Content-Type
  // (multipart/form-data avec sa boundary) — ne pas le forcer en JSON.
  const isFormData = options.body instanceof FormData;
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      // L'API traduit ses messages (erreurs, validation) selon cette langue.
      'Accept-Language': i18n.language === 'en' ? 'en' : 'fr',
      ...options.headers,
    },
  });

  const json = await res.json().catch(() => null);

  if (!res.ok) {
    const message = json?.message ?? i18n.t('errors.generic');
    throw new ApiError(message, res.status, json?.details);
  }

  return (json?.data ?? null) as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path, { method: 'GET' }),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  del: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'DELETE', body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'DELETE', body: body ? JSON.stringify(body) : undefined }),
  postForm: <T>(path: string, formData: FormData) => request<T>(path, { method: 'POST', body: formData }),
  putForm: <T>(path: string, formData: FormData) => request<T>(path, { method: 'PUT', body: formData }),
  patchForm: <T>(path: string, formData: FormData) => request<T>(path, { method: 'PATCH', body: formData }),
};
