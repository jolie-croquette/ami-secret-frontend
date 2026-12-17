/** Types partagés des réponses de l'API Ami Secret. */

export type GameStatus = 'lobby' | 'drawn' | 'revealed';

export type UserRole = 'user' | 'admin';

/** Une idée de cadeau de la liste de souhaits. */
export interface WishlistItem {
  title: string;
  url?: string;
  price?: string;
  /** Précision libre (taille, couleur, « pas de pompon »…). */
  note?: string;
}

export interface AuthUser {
  _id: string;
  name: string;
  /** Prénom. */
  firstName?: string;
  /** Nom de famille. */
  lastName?: string;
  /** Nom de camp (surnom) — affiché dans les parties s'il est présent. */
  campName?: string;
  /** null pour un compte sans courriel (invité, mode camp). */
  email: string | null;
  /** Compte sans courriel : rejoint avec juste un prénom ou par billet. */
  isGuest?: boolean;
  role?: UserRole;
  isBanned?: boolean;
  likes: string[];
  dislikes: string[];
  favoriteColor?: string;
  favoriteAnimal?: string;
  allergies: string[];
  wishlist?: WishlistItem[];
  /** Adresse (relative à l'API) de la photo de profil, ou null. */
  avatarUrl?: string | null;
  onBoarded: boolean;
  isOnboarded?: boolean;
  /** Version de la dernière note de mise à jour vue par l'utilisateur. */
  lastSeenUpdate?: string;
  /** Langue préférée (fr par défaut). */
  locale?: 'fr' | 'en';
}

export type NotificationType = 'message' | 'draw' | 'reveal' | 'removed' | 'gift-photo';

export interface AppNotification {
  _id: string;
  type: NotificationType;
  /** Titre déjà rendu dans la langue de la requête par l'API. */
  title: string;
  key?: string;
  params?: Record<string, string>;
  gameCode?: string;
  link?: string;
  readAt?: string;
  createdAt: string;
}

export interface NotificationList {
  items: AppNotification[];
  unreadCount: number;
}

/** Réponse paginée générique de l'API admin. */
export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface AdminStats {
  users: { total: number; banned: number; admins: number; onboarded: number };
  games: { total: number; lobby: number; drawn: number; revealed: number };
  notifications: AdminNotificationStats;
}

export interface AdminUserRow {
  _id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  campName?: string;
  email: string;
  role: UserRole;
  isBanned: boolean;
  bannedAt?: string;
  banReason?: string;
  onBoarded: boolean;
  createdAt?: string;
  lastLogin?: string;
  likes?: string[];
  dislikes?: string[];
  allergies?: string[];
  favoriteColor?: string;
  favoriteAnimal?: string;
  wishlist?: WishlistItem[];
}

export interface AdminNotificationStats {
  total: number;
  unread: number;
}

export interface AdminNotificationRow {
  _id: string;
  type: NotificationType;
  title: string;
  gameCode?: string;
  link?: string;
  readAt?: string;
  createdAt: string;
  user?: { _id: string; name: string; email?: string } | null;
}

export interface AdminGameRow {
  _id: string;
  name: string;
  code: string;
  status: GameStatus;
  numberOfWeeks: number;
  reminderDayBefore?: number;
  startDate?: string;
  createdAt?: string;
  createdBy?: { _id: string; name: string; email?: string } | null;
  /** Date de suppression douce (partie dans la corbeille, restaurable). */
  deletedAt?: string | null;
  memberCount: number;
  adminCount: number;
}

export interface AdminUser {
  _id: string;
  name: string;
}

export interface GameSummary {
  _id: string;
  name: string;
  code: string;
  numberOfWeeks: number;
  reminderDayBefore: number;
  status: GameStatus;
  adminUsers: AdminUser[];
  adminIds: string[];
  /** Formule de départ (« custom » = personnalisée). */
  preset?: string;
  /** true pour un groupe permanent (nouveau tirage chaque mois). */
  recurring?: boolean;
}

export type RecurrenceFrequency = 'none' | 'monthly';

/** Formule prête à l'emploi proposée à la création d'une partie. */
export interface GamePreset {
  key: string;
  label: string;
  description: string;
  numberOfWeeks: number;
  reminderDayBefore: number;
  avoidRepeat: boolean;
  recurrence: RecurrenceFrequency;
  budgetHint?: string;
  tip?: string;
}

/** Deux personnes qui ne doivent jamais se piger (couple, colocs…). */
export interface ExclusionPair {
  a: string;
  b: string;
}

export interface GameRules {
  exclusions: ExclusionPair[];
  avoidRepeat: boolean;
}

export interface GameInvite {
  email: string;
  invitedAt: string;
  sentCount: number;
}

export interface InviteResult {
  sent: string[];
  failed: string[];
  skipped: { email: string; reason: string }[];
  joinLink: string;
  code: string;
}

export interface DrawResult {
  status: string;
  startDate: string;
  round?: number;
  /** true si le tirage a évité de refaire les mêmes paires qu'avant. */
  repeatAvoided?: boolean;
  /** true s'il a fallu réutiliser une ancienne paire (groupe trop petit). */
  repeatRelaxed?: boolean;
  nextDrawAt?: string | null;
  mission?: string | null;
}

export interface GamePlayer {
  _id: string;
  name: string;
  email?: string;
  avatarUrl?: string | null;
  /** Joueur sans compte : « link » (lien avec prénom) ou « roster » (billet du mode camp). */
  guest?: 'link' | 'roster';
}

export interface AssignmentPerson {
  _id: string;
  name: string | null;
  avatarUrl?: string | null;
}

export interface GameDetails {
  _id: string;
  name: string;
  code: string;
  numberOfWeeks: number;
  reminderDayBefore: number;
  status: GameStatus;
  startDate?: string;
  adminUsers: GamePlayer[];
  adminIds: string[];
  isAdmin: boolean;
  /** true si le visiteur est un admin du site (vue modération, voit le tirage). */
  isSiteAdmin?: boolean;
  isMember: boolean;
  myWeeksReceived: number[];
  players: GamePlayer[];
  /** Qui offrait à qui : aux membres une fois révélé, aux admins du site dès le tirage. */
  assignments?: { from: AssignmentPerson; to: AssignmentPerson }[];
  preset?: string;
  /** Budget suggéré (texte libre), ou null. */
  budget?: string | null;
  recurrence?: { frequency: RecurrenceFrequency; nextDrawAt: string | null; round: number };
  /** Mission de la manche en cours (groupe permanent). */
  mission?: string | null;
  /** Nombre de tirages déjà faits dans ce groupe. */
  drawCount?: number;
  /** Règles du tirage — visibles des organisateurs seulement. */
  rules?: GameRules;
  /** Invitations envoyées — visibles des organisateurs seulement. */
  invites?: GameInvite[];
  /** Accepte qu'on rejoigne avec juste un prénom (sans compte). */
  allowGuests?: boolean;
}

export interface GameTicket {
  userId: string;
  name: string;
  /** Lien perso du jeune (encodé dans le code QR du billet). */
  link: string;
  /** Nom pigé, seulement si demandé et après le tirage. */
  target?: string | null;
}

export interface GameTickets {
  gameName: string;
  code: string;
  status: GameStatus;
  tickets: GameTicket[];
}

export interface TargetPreferences {
  _id: string;
  name: string;
  likes: string[];
  dislikes: string[];
  favoriteColor?: string;
  favoriteAnimal?: string;
  allergies: string[];
  wishlist?: WishlistItem[];
  avatarUrl?: string | null;
}

export interface InboxMessage {
  _id: string;
  body: string;
  createdAt: string;
  /** true = message envoyé par moi, false = reçu (toujours anonyme). */
  mine: boolean;
}

/** Les deux fils anonymes d'un membre dans une partie. */
export interface InboxThreads {
  /** Conversation avec la personne que je gâte. */
  target: InboxMessage[];
  /** Conversation avec la personne qui me gâte. */
  gifter: InboxMessage[];
}

export interface ProgressMember {
  user: { _id: string; name: string };
  weeksReceived: number[];
  receivedCount: number;
}

export interface GameProgress {
  numberOfWeeks: number;
  status: GameStatus;
  members: ProgressMember[];
}
