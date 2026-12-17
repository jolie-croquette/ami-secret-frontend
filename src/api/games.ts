import { api } from './client';
import type {
  GameSummary,
  GameDetails,
  GameProgress,
  TargetPreferences,
  GamePreset,
  GameRules,
  ExclusionPair,
  InviteResult,
  DrawResult,
  RecurrenceFrequency,
  GameTickets,
} from './types';

export interface CreateGamePayload {
  name: string;
  /** Formule de départ ; « custom » = Personnaliser. */
  preset?: string;
  /** Requis seulement en mode Personnaliser (sinon la formule le fournit). */
  weeks?: number;
  reminderDays?: number;
  budget?: string | null;
  avoidRepeat?: boolean;
  recurrence?: RecurrenceFrequency;
  /** Ignoré par le serveur : les autres rejoignent avec le code ou le lien. */
  players?: string[];
  /** Mode camp : l'animateur pige-t-il aussi ? */
  organizerPlays?: boolean;
  /** Accepte qu'on rejoigne avec juste un prénom. */
  allowGuests?: boolean;
}

export interface UpdateGameBody {
  name?: string;
  numberOfWeeks?: number;
  reminderDayBefore?: number;
  budget?: string | null;
  recurrence?: RecurrenceFrequency;
}

export const gamesApi = {
  create: (payload: CreateGamePayload) =>
    api.post<GameDetails>('/game/create', payload),

  myGames: () => api.get<GameSummary[]>('/game/getmygames'),

  byCode: (code: string) => api.get<GameDetails>(`/game/code/${code}`),

  updateGame: (gameId: string, body: UpdateGameBody) =>
    api.patch<{ _id: string; name: string; numberOfWeeks: number; reminderDayBefore: number }>(
      `/game/${gameId}`,
      body
    ),

  removePlayer: (gameId: string, userId: string) =>
    api.post<{ _id: string; code: string }>(`/game/${gameId}/remove/${userId}`),

  addAdmin: (gameId: string, userId: string) =>
    api.post<{ adminIds: string[] }>(`/game/${gameId}/admin/add/${userId}`),

  removeAdmin: (gameId: string, userId: string) =>
    api.post<{ adminIds: string[] }>(`/game/${gameId}/admin/remove/${userId}`),

  /** Rejoindre avec juste un prénom (sans compte). */
  guestJoin: (code: string, firstName: string, locale?: 'fr' | 'en') =>
    api.post<{ _id: string; code: string; guest: true; accessLink: string }>(`/game/${code}/guest-join`, {
      firstName,
      locale,
    }),

  /** Mode camp : l'animateur ajoute des jeunes par leur prénom. */
  addRoster: (gameId: string, names: string[]) =>
    api.post<{ added: { _id: string; name: string }[]; count: number }>(`/game/${gameId}/roster`, { names }),

  /** Billets à imprimer (avec la personne pigée si `withTargets`). */
  tickets: (gameId: string, withTargets = false) =>
    api.get<GameTickets>(`/game/${gameId}/tickets${withTargets ? '?withTargets=1' : ''}`),

  /** Annule tous les billets imprimés (nouveaux liens). */
  resetTickets: (gameId: string) => api.post<{ reset: number }>(`/game/${gameId}/tickets/reset`),

  /** L'organisateur pige aussi, ou anime seulement (avant le tirage). */
  setOrganizerPlays: (gameId: string, plays: boolean) =>
    api.put<{ plays: boolean; count: number }>(`/game/${gameId}/organizer`, { plays }),

  /** Accepter ou non les joueurs sans compte. */
  setAllowGuests: (gameId: string, allowGuests: boolean) =>
    api.put<{ allowGuests: boolean }>(`/game/${gameId}/guests`, { allowGuests }),

  join: (code: string) => api.post<{ _id: string; code: string }>('/game/join', { code }),

  leave: (gameId: string) => api.post<{ _id: string; code: string }>(`/game/${gameId}/leave`),

  /** Suppression douce par un organisateur : la partie disparaît mais reste restaurable par l'administration. */
  deleteGame: (gameId: string) => api.del<{ _id: string; code: string }>(`/game/${gameId}`),

  draw: (code: string, startDate?: string) =>
    api.post<DrawResult>(`/game/${code}/draw`, { startDate }),

  /** Formules prêtes (Noël en famille, Camp 7 semaines, Party de bureau…). */
  presets: () => api.get<GamePreset[]>('/game/presets'),

  /** Règles du tirage : paires exclues et « pas la même personne qu'avant ». */
  updateRules: (gameId: string, body: { exclusions: ExclusionPair[]; avoidRepeat?: boolean }) =>
    api.put<GameRules & { feasible: boolean }>(`/game/${gameId}/rules`, body),

  /** Invitations par courriel, en lot. */
  invite: (gameId: string, emails: string[], message?: string) =>
    api.post<InviteResult>(`/game/${gameId}/invites`, { emails, message }),

  /** Nouvelle édition avec le même groupe (garde l'historique des tirages). */
  clone: (gameId: string, name?: string) =>
    api.post<{ _id: string; code: string; name: string }>(`/game/${gameId}/clone`, name ? { name } : {}),

  /** Groupe permanent : nouvelle manche tout de suite. */
  redraw: (code: string) => api.post<DrawResult>(`/game/${code}/redraw`),

  reveal: (code: string) => api.post<{ status: string }>(`/game/${code}/reveal`),

  myTarget: (code: string) => api.get<TargetPreferences>(`/game/${code}/my-target`),

  markWeek: (code: string, week: number, received: boolean) =>
    api.patch<{ week: number; received: boolean; weeksReceived: number[] }>(
      `/game/${code}/weeks/${week}`,
      { received }
    ),

  progress: (code: string) => api.get<GameProgress>(`/game/${code}/progress`),
};
