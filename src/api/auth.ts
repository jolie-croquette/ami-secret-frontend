import { api } from './client';
import type { AuthUser } from './types';
import type { Lang } from '@/i18n/lang';

export interface SignupPayload {
  firstName: string;
  lastName: string;
  campName?: string;
  email: string;
  password: string;
  /** Langue d'inscription (courriels, notifications). */
  locale?: Lang;
}

export const authApi = {
  signup: async (payload: SignupPayload): Promise<void> => {
    await api.post<{ ok: boolean }>('/auth/signup', payload);
  },

  login: async (email: string, password: string): Promise<void> => {
    await api.post<{ ok: boolean }>('/auth/login', { email, password });
  },

  me: () => api.get<AuthUser>('/auth/me'),

  logout: () => api.post<{ ok: boolean }>('/auth/logout'),

  /** Déclenche l'envoi d'un lien de réinitialisation (réponse constante). */
  forgotPassword: (email: string) =>
    api.post<{ ok: boolean }>('/auth/forgot-password', { email }),

  /** Ouvre la session d'un joueur sans compte à partir de son billet ou lien perso. */
  guestAccess: (token: string) => api.post<{ ok: boolean; code: string | null }>('/auth/guest-access', { token }),

  /** Lien perso d'un joueur sans compte (pour revenir sur un autre appareil). */
  guestLink: () => api.get<{ accessLink: string }>('/auth/guest-link'),

  /** Un joueur sans compte garde son accès en ajoutant un courriel et un mot de passe. */
  claim: (email: string, password: string) => api.post<{ ok: boolean }>('/auth/claim', { email, password }),

  /** Définit un nouveau mot de passe à partir d'un jeton de réinitialisation. */
  resetPassword: (token: string, password: string) =>
    api.post<{ ok: boolean }>('/auth/reset-password', { token, password }),
};
