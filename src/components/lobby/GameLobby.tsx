import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useParams } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { useNavigate } from '@/i18n/navigation';
import { formatDate } from '@/i18n/format';
import { AuthContext } from '@/context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import {
  Copy,
  Share2,
  Loader2,
  Sparkles,
  Eye,
  Gift,
  Send,
  Check,
  Crown,
  ArrowLeft,
  ShieldCheck,
  LogOut,
  Inbox,
  Save,
  UserMinus,
  ShieldPlus,
  ShieldMinus,
  Settings,
  ArrowRight,
  AlertTriangle,
  Trash2,
  Repeat,
  Target,
} from 'lucide-react';
import { gamesApi } from '@/api/games';
import { messagesApi, type MessageRecipient } from '@/api/messages';
import { giftPhotoApi, type GiftPhoto } from '@/api/giftPhoto';
import { ApiError, isWebLink } from '@/api/client';
import Avatar from '@/components/Avatar';
import type {
  GameDetails,
  GameStatus,
  TargetPreferences,
  InboxThreads,
  GameProgress,
} from '@/api/types';
import { Tent, Campfire } from '@/components/visuals/CampVisuals';
import ProgressViz from '@/components/lobby/ProgressViz';
import GiftPhotoPrompt from '@/components/lobby/GiftPhotoPrompt';
import GiftPhotoFeed from '@/components/lobby/GiftPhotoFeed';
import OrganizerTools from '@/components/lobby/OrganizerTools';
import CampTools from '@/components/lobby/CampTools';
import GuestAccessCard from '@/components/lobby/GuestAccessCard';
import ShareReveal from '@/components/lobby/ShareReveal';
import ScratchCard from '@/components/ScratchCard';
import 'react-toastify/dist/ReactToastify.css';

const STATUS_META: Record<GameStatus, { classes: string }> = {
  lobby: { classes: 'bg-camp-sun text-camp-ink' },
  drawn: { classes: 'bg-camp-ink text-white' },
  revealed: { classes: 'bg-camp-sand text-camp-ink' },
};


function Chips({ items, tone }: { items?: string[]; tone: string }) {
  if (!items?.length) return <p className="text-sm text-camp-bark/60">—</p>;
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((v, i) => (
        <span key={i} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{v}</span>
      ))}
    </div>
  );
}

/**
 * Coupe-circuit de la messagerie anonyme : passer à true pour afficher l'avis
 * « temporairement indisponible » à la place des fils (le backend a son propre
 * flag CHAT_ENABLED qui répond 503 côté API).
 */
const CHAT_TEMPORARILY_DISABLED = false;

export default function GameLobby({ admin }: { admin: boolean }) {
  const { t } = useTranslation('lobby');
  const { code = '' } = useParams();
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const me = auth?.user;

  const [game, setGame] = useState<GameDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [target, setTarget] = useState<TargetPreferences | null>(null);
  const [weeksReceived, setWeeksReceived] = useState<number[]>([]);
  const [busyWeek, setBusyWeek] = useState<number | null>(null);

  const emptyThreads: InboxThreads = { target: [], gifter: [] };
  const [threads, setThreads] = useState<InboxThreads>(emptyThreads);
  const [chatTab, setChatTab] = useState<MessageRecipient>('target');
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const [progress, setProgress] = useState<GameProgress | null>(null);
  const [acting, setActing] = useState(false);

  const [photos, setPhotos] = useState<GiftPhoto[]>([]);
  const loadPhotos = () => giftPhotoApi.list(code).then(setPhotos).catch(() => setPhotos([]));

  const RECEIVED_CONFIRM_KEY = 'ami-secret:skip-received-confirm';
  const [receivedConfirmWeek, setReceivedConfirmWeek] = useState<number | null>(null);
  const dontShowRef = useRef(false);
  const [photoPromptWeek, setPhotoPromptWeek] = useState<number | null>(null);

  // Gestion organisateur : édition des détails + gestion des joueurs.
  const [editName, setEditName] = useState('');
  const [editWeeks, setEditWeeks] = useState(7);
  const [editReminder, setEditReminder] = useState(0);
  const [savingDetails, setSavingDetails] = useState(false);
  const [busyPlayer, setBusyPlayer] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      // Écran de chargement seulement à l'arrivée (ou en changeant de partie) :
      // un simple rafraîchissement garde la page en place, avec ce qu'on venait
      // de faire (résultat des invitations, paires pas encore enregistrées).
      setGame((prev) => (prev && prev.code !== code ? null : prev));
      setLoading(true);
      setError(null);
      const g = await gamesApi.byCode(code);
      setGame(g);
      setWeeksReceived(g.myWeeksReceived ?? []);

      if (!g.isAdmin && !g.isMember) {
        navigate(`/game/join?code=${code}`, { replace: true });
        return;
      }
      if (admin && !g.isAdmin) {
        navigate(`/lobby/${code}`, { replace: true });
        return;
      }

      if (g.status !== 'lobby' && g.isMember) {
        gamesApi.myTarget(code).then(setTarget).catch(() => setTarget(null));
        if (!CHAT_TEMPORARILY_DISABLED) {
          messagesApi.inbox(code).then(setThreads).catch(() => setThreads({ target: [], gifter: [] }));
        }
        loadPhotos();
      }
      if (admin && g.isAdmin && g.status !== 'lobby') {
        gamesApi.progress(code).then(setProgress).catch(() => setProgress(null));
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        auth?.logout?.();
        navigate('/', { replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : t('loadError'));
    } finally {
      setLoading(false);
    }
  }, [code, admin, navigate, auth, t]);

  useEffect(() => {
    void load();
  }, [load]);

  // Synchronise le formulaire d'édition avec la partie chargée.
  useEffect(() => {
    if (!game) return;
    setEditName(game.name);
    setEditWeeks(game.numberOfWeeks);
    setEditReminder(game.reminderDayBefore ?? 0);
  }, [game]);

  const saveDetails = async () => {
    if (!game) return;
    const name = editName.trim();
    if (!name) return toast.warning(t('details.nameRequired'));
    setSavingDetails(true);
    try {
      const lobby = game.status === 'lobby';
      await gamesApi.updateGame(game._id, {
        name,
        // semaines & rappel verrouillés après le tirage
        numberOfWeeks: lobby ? editWeeks : undefined,
        reminderDayBefore: lobby ? editReminder : undefined,
      });
      toast.success(t('details.saved'));
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('details.saveError'));
    } finally {
      setSavingDetails(false);
    }
  };

  const removePlayer = async (userId: string, name: string) => {
    if (!game) return;
    if (!window.confirm(t('players.kickConfirm', { name }))) return;
    setBusyPlayer(userId);
    try {
      await gamesApi.removePlayer(game._id, userId);
      toast.success(t('players.kicked', { name }));
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('players.actionError'));
    } finally {
      setBusyPlayer(null);
    }
  };

  const toggleOrganizer = async (userId: string, name: string, isOrga: boolean) => {
    if (!game) return;
    setBusyPlayer(userId);
    try {
      if (isOrga) {
        await gamesApi.removeAdmin(game._id, userId);
        toast.success(t('players.noLongerOrganizer', { name }));
      } else {
        await gamesApi.addAdmin(game._id, userId);
        toast.success(t('players.nowOrganizer', { name }));
      }
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('players.actionError'));
    } finally {
      setBusyPlayer(null);
    }
  };

  const copy = async (text: string, copiedMessage: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(copiedMessage);
    } catch {
      toast.error(t('copyError'));
    }
  };

  const joinLink = `${window.location.origin}/game/join?code=${code}`;

  const handleDraw = async () => {
    if (!game) return;
    if (game.players.length < 2) return toast.warning(t('waiting.needTwo'));
    if (!window.confirm(t('waiting.drawConfirm'))) return;
    setActing(true);
    try {
      const res = await gamesApi.draw(code);
      toast.success(t('waiting.drawn'));
      if (res?.repeatRelaxed) {
        toast.info(t('waiting.repeatRelaxed'));
      }
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('waiting.drawError'));
    } finally {
      setActing(false);
    }
  };

  const handleReveal = async () => {
    if (!window.confirm(t('organizer.revealConfirm'))) return;
    setActing(true);
    try {
      await gamesApi.reveal(code);
      toast.success(t('organizer.revealed'));
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('organizer.revealError'));
    } finally {
      setActing(false);
    }
  };

  const doMarkReceived = async (week: number) => {
    setBusyWeek(week);
    try {
      const res = await gamesApi.markWeek(code, week, true);
      setWeeksReceived(res.weeksReceived);
      setPhotoPromptWeek(week);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('weeksReceived.error'));
    } finally {
      setBusyWeek(null);
    }
  };

  const toggleWeek = async (week: number) => {
    const received = !weeksReceived.includes(week);
    if (!received) {
      // Décocher — pas de confirmation nécessaire
      setBusyWeek(week);
      try {
        const res = await gamesApi.markWeek(code, week, false);
        setWeeksReceived(res.weeksReceived);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : t('weeksReceived.error'));
      } finally {
        setBusyWeek(null);
      }
      return;
    }
    // Cocher — afficher la popup de confirmation, sauf si l'utilisateur a choisi de ne plus la voir
    if (localStorage.getItem(RECEIVED_CONFIRM_KEY) === '1') {
      void doMarkReceived(week);
    } else {
      dontShowRef.current = false;
      setReceivedConfirmWeek(week);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;
    setSending(true);
    try {
      await messagesApi.send(code, body, chatTab);
      setDraft('');
      const updated = await messagesApi.inbox(code).catch(() => null);
      if (updated) setThreads(updated);
      toast.success(t('chat.sent'));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('chat.sendError'));
    } finally {
      setSending(false);
    }
  };

  const [deleting, setDeleting] = useState(false);
  const deleteGame = async () => {
    if (!game) return;
    if (!window.confirm(t('details.deleteConfirm', { name: game.name }))) return;
    setDeleting(true);
    try {
      await gamesApi.deleteGame(game._id);
      toast.success(t('details.deleted'));
      navigate('/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('details.deleteError'));
      setDeleting(false);
    }
  };

  const leave = async () => {
    if (!game) return;
    if (!window.confirm(t('players.leaveConfirm'))) return;
    try {
      await gamesApi.leave(game._id);
      toast.success(t('players.left'));
      navigate('/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('players.leaveError'));
    }
  };

  if (loading && (!game || game.code !== code)) {
    return (
      <div className="min-h-screen bg-camp-cream bg-topo">
        <div className="grid min-h-[70vh] place-items-center">
          <div className="flex flex-col items-center gap-3">
            <Campfire className="w-20" />
            <span className="font-hand text-2xl text-camp-ember-dark">{t('loading')}</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="grid min-h-screen place-items-center bg-camp-cream bg-topo p-6 text-center">
        <div className="card-sign max-w-md p-8">
          <h2 className="mb-2 font-display text-2xl font-semibold text-camp-berry">{t('oops')}</h2>
          <p className="mb-5 text-camp-bark">{error ?? t('notFound')}</p>
          <button onClick={() => void load()} className="btn-primary">{t('retry')}</button>
        </div>
      </div>
    );
  }

  const status = STATUS_META[game.status] ?? STATUS_META.lobby;
  const drawn = game.status !== 'lobby';
  const recurringGroup = game.recurrence?.frequency === 'monthly';

  return (
    <div className="relative min-h-screen px-4 py-6 pb-24 sm:py-10">
      <div className="mx-auto max-w-6xl">
        {/* En-tête */}
        <header className="mb-6 overflow-hidden rounded-lg border border-camp-ink/10 bg-white">
          <div className="p-5 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[14.5px] text-camp-bark">
                {recurringGroup
                  ? drawn
                    ? t('header.recurringRound', { round: game.recurrence?.round ?? 1 })
                    : t('header.recurring')
                  : game.numberOfWeeks > 1
                    ? t('header.multiWeek', { count: game.numberOfWeeks })
                    : t('header.singleGift')}
                {game.budget ? t('header.budget', { budget: game.budget }) : ''}
              </p>
              {game.isAdmin && !admin && (
                <button onClick={() => navigate(`/lobby/${code}/admin`)} className="btn-ghost shrink-0 !px-3 !py-1.5 text-sm">
                  <ShieldCheck className="h-4 w-4" /> {t('adminView')}
                </button>
              )}
              {admin && (
                <button onClick={() => navigate(`/lobby/${code}`)} className="btn-ghost shrink-0 !px-3 !py-1.5 text-sm">
                  <ArrowLeft className="h-4 w-4" /> {t('playerView')}
                </button>
              )}
            </div>
            <h1 className="wide mt-2 text-[34px] leading-[1] text-camp-ink sm:text-[48px]">
              {game.name}
            </h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px]">
              <span className={`badge-merit ${status.classes}`}>{t(`status.${game.status}`)}</span>
              {recurringGroup && (
                <span className="inline-flex items-center gap-1.5 text-camp-bark">
                  <Repeat className="h-3.5 w-3.5" /> {t('header.monthlyDraw')}
                </span>
              )}
            </p>
            {recurringGroup && drawn && game.mission && (
              <p className="mt-4 flex max-w-xl items-start gap-2 text-[15px] text-camp-ink">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-camp-ember" />
                <span><span className="font-semibold">{t('header.mission')}</span> {game.mission}</span>
              </p>
            )}
          </div>

          {/* Code + partage */}
          <div className="border-t border-camp-ink/10 bg-camp-cream px-5 py-4 sm:px-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div>
                <p className="text-[13px] font-medium text-camp-bark">{t('inviteCode')}</p>
                <p className="font-mono text-2xl font-medium tracking-[0.25em] text-camp-ink">{game.code}</p>
              </div>
              <div className="flex w-full gap-2 sm:ml-auto sm:w-auto">
                <button onClick={() => copy(game.code, t('codeCopied'))} className="btn-ghost flex-1 !py-2.5 !px-4 text-sm sm:flex-none">
                  <Copy className="h-4 w-4" /> {t('copy')}
                </button>
                <button onClick={() => copy(joinLink, t('linkCopied'))} className="btn-ember flex-1 !py-2.5 !px-4 text-sm sm:flex-none">
                  <Share2 className="h-4 w-4" /> {t('shareLink')}
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Colonne principale */}
          <div className="space-y-6 lg:col-span-2">
            {/* Gestion des détails (organisateur) */}
            {admin && game.isAdmin && (
              <div className="card-sign p-6">
                <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
                  <Settings className="h-5 w-5 text-camp-pine" /> {t('details.title')}
                </h2>
                <div className="space-y-3">
                  <div>
                    <label className="field-label">{t('details.name')}</label>
                    <input
                      className="field"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder={t('details.namePlaceholder')}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="field-label">{t('details.weeks')}</label>
                      <input
                        className="field"
                        type="number"
                        min={1}
                        max={52}
                        value={editWeeks}
                        disabled={drawn}
                        onChange={(e) => setEditWeeks(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="field-label">{t('details.reminder')}</label>
                      <input
                        className="field"
                        type="number"
                        min={0}
                        max={6}
                        value={editReminder}
                        disabled={drawn}
                        onChange={(e) => setEditReminder(Number(e.target.value))}
                      />
                    </div>
                  </div>
                  {drawn && (
                    <p className="text-xs text-camp-bark/70">
                      {t('details.locked')}
                    </p>
                  )}
                  <button onClick={() => void saveDetails()} disabled={savingDetails} className="btn-primary">
                    {savingDetails ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                    {t('details.save')}
                  </button>

                  <div className="mt-2 border-t border-camp-bark/10 pt-4">
                    <button
                      onClick={() => void deleteGame()}
                      disabled={deleting}
                      className="btn-ghost !border-camp-berry/40 !text-camp-berry"
                    >
                      {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                      {t('details.delete')}
                    </button>
                    <p className="mt-1.5 text-xs text-camp-bark/70">
                      {t('details.deleteHint')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Invitations, règles du tirage, groupe permanent (organisateur) */}
            {admin && game.isAdmin && <OrganizerTools game={game} onChanged={load} />}
            {admin && game.isAdmin && <CampTools game={game} onChanged={load} />}

            {/* Joueur sans compte : son lien perso et « garder mon accès » */}
            {!admin && <GuestAccessCard />}

            {/* Tirage / lobby */}
            {!drawn ? (
              <div className="card-sign flex flex-col items-center gap-3 p-8 text-center">
                <Tent className="w-20" />
                <h2 className="font-display text-xl font-semibold text-camp-ink">{t('waiting.title')}</h2>
                <p className="text-sm text-camp-bark">
                  {t('waiting.players', { count: game.players.length })}
                </p>
                {game.isAdmin && (
                  <button onClick={handleDraw} disabled={acting} className="btn-primary mt-2">
                    {acting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                    {t('waiting.draw')}
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Ma cible */}
                {game.isMember && (
                  <div className="card-sign p-6">
                    <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
                      <Gift className="h-5 w-5 text-camp-ember" /> {t('target.title')}
                    </h2>
                    {target ? (
                      <div className="space-y-4">
                        {me?.isGuest ? (
                          // Billet du mode camp : on gratte pour découvrir qui on a pigé.
                          <ScratchCard storageKey={`kidonne:scratched:${game.code}:${game.recurrence?.round ?? 1}:${me.id}`}>
                            <div className="flex items-center gap-3 bg-white p-4">
                              <Avatar name={target.name} url={target.avatarUrl} size="md" />
                              <p className="font-display text-lg font-semibold text-camp-ink">{target.name}</p>
                            </div>
                          </ScratchCard>
                        ) : (
                          <div className="flex items-center gap-3">
                            <Avatar name={target.name} url={target.avatarUrl} size="md" />
                            <p className="font-display text-lg font-semibold text-camp-ink">{target.name}</p>
                          </div>
                        )}
                        {/* La photo vient de la personne gâtée, qui montre le cadeau reçu. */}
                        {game.status === 'revealed' && (
                          <ShareReveal
                            targetName={target.name}
                            gameName={game.name}
                            photoUrl={
                              [...photos]
                                .filter((ph) => (typeof ph.user === 'string' ? ph.user : ph.user._id) === target._id)
                                .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]?.imageUrl ?? null
                            }
                          />
                        )}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <p className="field-label">{t('target.likes')}</p>
                            <Chips items={target.likes} tone="bg-camp-pine/10 text-camp-pine-dark" />
                          </div>
                          <div>
                            <p className="field-label">{t('target.dislikes')}</p>
                            <Chips items={target.dislikes} tone="bg-camp-berry/10 text-camp-berry" />
                          </div>
                          <div>
                            <p className="field-label">{t('target.color')}</p>
                            <p className="text-sm text-camp-ink">{target.favoriteColor || '—'}</p>
                          </div>
                          <div>
                            <p className="field-label">{t('target.animal')}</p>
                            <p className="text-sm text-camp-ink">{target.favoriteAnimal || '—'}</p>
                          </div>
                          <div className="sm:col-span-2">
                            <p className="field-label">{t('target.allergies')}</p>
                            <Chips items={target.allergies} tone="bg-camp-sun/30 text-camp-bark" />
                          </div>
                          {target.wishlist && target.wishlist.length > 0 && (
                            <div className="sm:col-span-2">
                              <p className="field-label flex items-center gap-1.5">
                                <Gift className="h-4 w-4 text-camp-ember" /> {t('target.wishlist')}
                              </p>
                              <ul className="space-y-1.5">
                                {target.wishlist.map((w, i) => (
                                  <li
                                    key={i}
                                    className="flex flex-wrap items-center gap-x-2 rounded-xl border border-camp-ink/10 bg-camp-paper px-3 py-2 text-sm"
                                  >
                                    {isWebLink(w.url) ? (
                                      <a
                                        href={w.url.trim()}
                                        target="_blank"
                                        rel="noopener noreferrer nofollow"
                                        className="font-semibold text-camp-pine underline underline-offset-2 hover:text-camp-pine-dark"
                                      >
                                        {w.title}
                                      </a>
                                    ) : (
                                      <span className="font-semibold text-camp-ink">{w.title}</span>
                                    )}
                                    {w.price && (
                                      <span className="rounded-full bg-camp-sand px-2 py-0.5 text-xs font-bold text-camp-bark">
                                        {w.price}
                                      </span>
                                    )}
                                    {w.note && <span className="basis-full text-xs text-camp-bark">{w.note}</span>}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-camp-bark">{t('target.unavailable')}</p>
                    )}
                  </div>
                )}

                {/* Suivi des cadeaux reçus */}
                {game.isMember && (
                  <div className="card-sign p-6">
                    <h2 className="mb-3 font-display text-xl font-semibold text-camp-ink">{t('weeksReceived.title')}</h2>
                    <div className="flex flex-wrap gap-2">
                      {Array.from({ length: game.numberOfWeeks }, (_, i) => i + 1).map((week) => {
                        const done = weeksReceived.includes(week);
                        return (
                          <button
                            key={week}
                            onClick={() => void toggleWeek(week)}
                            disabled={busyWeek === week}
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border font-bold transition ${
                              done
                                ? 'border-camp-pine bg-camp-pine text-camp-cream'
                                : 'border-camp-ink/15 bg-camp-paper text-camp-bark hover:border-camp-pine/50'
                            }`}
                            title={t('weeksReceived.week', { week })}
                          >
                            {busyWeek === week ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : done ? (
                              <Check className="h-5 w-5" />
                            ) : (
                              week
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-3 text-xs text-camp-bark">
                      {t('weeksReceived.hint')}
                    </p>
                  </div>
                )}

                {/* Fil de photos de la partie */}
                {game.isMember && (
                  <div className="card-sign p-6">
                    <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
                      <Gift className="h-5 w-5 text-camp-berry" /> {t('photos.title')}
                    </h2>
                    <GiftPhotoFeed
                      photos={photos}
                      currentUserId={me?._id}
                      canDeleteAll={game.isAdmin || (me?.role === 'admin')}
                      gameCode={code}
                      onChanged={loadPhotos}
                    />
                  </div>
                )}

                {/* Messages anonymes — deux fils : ma personne à gâter et mon bienfaiteur secret */}
                {game.isMember && CHAT_TEMPORARILY_DISABLED && (
                  <div className="card-sign p-6">
                    <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
                      <Inbox className="h-5 w-5 text-camp-lake" /> {t('chat.title')}
                    </h2>
                    <div className="flex items-start gap-3 rounded-2xl border border-camp-sun/40 bg-camp-sun/10 p-4">
                      <AlertTriangle aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-camp-sun" />
                      <div>
                        <p className="text-sm font-bold text-camp-pine-dark">
                          {t('chat.disabledTitle')}
                        </p>
                        <p className="mt-0.5 text-sm text-camp-bark">
                          {t('chat.disabledBody')}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {game.isMember && !CHAT_TEMPORARILY_DISABLED && (
                  <div className="card-sign p-6">
                    <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
                      <Inbox className="h-5 w-5 text-camp-lake" /> {t('chat.title')}
                    </h2>

                    <div className="mb-3 grid grid-cols-2 gap-1 rounded-full bg-camp-sand/80 p-1">
                      {(
                        [
                          { tab: 'target', label: t('chat.tabs.target') },
                          { tab: 'gifter', label: t('chat.tabs.gifter') },
                        ] as { tab: MessageRecipient; label: string }[]
                      ).map(({ tab, label }) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setChatTab(tab)}
                          className={`rounded-full py-1.5 text-sm font-bold transition ${
                            chatTab === tab
                              ? 'bg-camp-pine text-camp-cream shadow-sign-sm'
                              : 'text-camp-pine'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <p className="mb-4 text-xs text-camp-bark/70">
                      {t(`chat.intro.${chatTab}`)}
                    </p>

                    <div className="mb-4 space-y-3">
                      {threads[chatTab].length === 0 ? (
                        <p className="text-sm text-camp-bark/70">
                          {t(`chat.empty.${chatTab}`)}
                        </p>
                      ) : (
                        threads[chatTab].map((m) => (
                          <div
                            key={m._id}
                            className={`flex flex-col ${m.mine ? 'items-end' : 'items-start'}`}
                          >
                            <span className="mb-1 px-1 text-xs font-bold text-camp-bark/70">
                              {m.mine ? t('chat.me') : t(`chat.other.${chatTab}`)}
                            </span>
                            <div
                              className={`max-w-[85%] rounded-2xl border p-3 ${
                                m.mine
                                  ? 'border-camp-pine bg-camp-pine text-camp-cream'
                                  : 'border-camp-ink/10 bg-camp-paper text-camp-ink'
                              }`}
                            >
                              <p className="text-sm">{m.body}</p>
                              <p
                                className={`mt-1 text-xs ${
                                  m.mine ? 'text-camp-cream/70' : 'text-camp-bark/60'
                                }`}
                              >
                                {formatDate(m.createdAt)}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <form onSubmit={sendMessage} className="flex gap-2">
                      <input
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        maxLength={500}
                        placeholder={t(`chat.placeholder.${chatTab}`)}
                        className="field flex-1"
                        aria-label={t('chat.inputLabel')}
                      />
                      <button type="submit" disabled={sending} className="btn-primary !px-4" aria-label={t('chat.sendLabel')}>
                        {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                      </button>
                    </form>
                  </div>
                )}

                {/* Admin : révélation + progression */}
                {admin && game.isAdmin && (
                  <div className="card-sign p-6">
                    <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
                      <Crown className="h-5 w-5 text-camp-sun" /> {t('organizer.title')}
                    </h2>
                    {game.status === 'drawn' && (
                      <button onClick={handleReveal} disabled={acting} className="btn-ember mb-4">
                        {acting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Eye className="h-5 w-5" />}
                        {t('organizer.reveal')}
                      </button>
                    )}
                    {progress && (
                      <div className="space-y-2">
                        <p className="field-label">{t('organizer.progress')}</p>
                        <ProgressViz progress={progress} />
                      </div>
                    )}
                  </div>
                )}

                {/* Qui offrait à qui : tout le monde une fois révélé, l'admin du site dès le tirage */}
                {game.assignments && game.assignments.length > 0 && (game.status === 'revealed' || game.isSiteAdmin) && (
                  <div className="card-sign border-camp-ember/40 p-6" data-testid="reveal-card">
                    <h2 className="mb-1 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
                      <Eye className="h-5 w-5 text-camp-ember" />
                      {game.status === 'revealed' ? t('assignments.revealedTitle') : t('assignments.title')}
                    </h2>
                    <p className="mb-3 text-xs text-camp-bark">
                      {game.status === 'revealed' ? t('assignments.revealedHint') : t('assignments.hint')}
                    </p>
                    <ul className="space-y-1.5">
                      {game.assignments.map((a) => (
                        <li
                          key={a.from._id}
                          className="flex items-center gap-2 rounded-xl bg-camp-sand/30 px-3 py-2 text-sm"
                        >
                          <Avatar name={a.from.name} url={a.from.avatarUrl} size="xs" />
                          <span className="min-w-0 truncate font-semibold text-camp-pine-dark">{a.from.name}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-camp-ember" aria-label={t('assignments.gaveTo')} />
                          <Avatar name={a.to.name} url={a.to.avatarUrl} size="xs" />
                          <span className="min-w-0 truncate font-semibold text-camp-pine">{a.to.name ?? '—'}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Colonne participants */}
          <div className="space-y-6">
            <div className="card-sign p-6">
              <h2 className="mb-4 font-display text-xl font-semibold text-camp-ink">
                {t('players.title', { count: game.players.length })}
              </h2>
              <ul className="space-y-2">
                {game.players.map((p) => {
                  const isP_admin = game.adminIds.includes(p._id);
                  const isMe = me?.id === p._id;
                  // Tout organisateur peut gérer/expulser, peu importe la vue (joueur ou admin).
                  const canManage = game.isAdmin && !isMe;
                  const playerBusy = busyPlayer === p._id;
                  return (
                    <li key={p._id} className="flex items-center gap-2 rounded-2xl border border-camp-ink/10 bg-white/50 p-3">
                      <Avatar name={p.name} url={p.avatarUrl} size="sm" />
                      <span className="flex-1 truncate text-sm font-semibold text-camp-ink">{p.name}</span>
                      {isP_admin && (
                        <span className="badge-merit bg-camp-sun/30 text-camp-bark">
                          <Crown className="h-3 w-3" /> {t('players.organizer')}
                        </span>
                      )}
                      {isMe && <span className="badge-merit bg-camp-pine/15 text-camp-pine-dark">{t('players.me')}</span>}

                      {canManage && (
                        <span className="flex items-center gap-1">
                          <button
                            className="icon-btn !h-8 !w-8"
                            title={isP_admin ? t('players.removeOrganizer') : t('players.makeOrganizer')}
                            aria-label={isP_admin ? t('players.removeOrganizer') : t('players.makeOrganizer')}
                            disabled={playerBusy}
                            onClick={() => void toggleOrganizer(p._id, p.name, isP_admin)}
                          >
                            {playerBusy ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : isP_admin ? (
                              <ShieldMinus className="h-4 w-4" />
                            ) : (
                              <ShieldPlus className="h-4 w-4" />
                            )}
                          </button>
                          {!isP_admin && (!drawn || game.isSiteAdmin) && (
                            <button
                              className="icon-btn icon-btn-danger !h-8 !w-8"
                              title={t('players.kick')}
                              aria-label={t('players.kick')}
                              disabled={playerBusy}
                              onClick={() => void removePlayer(p._id, p.name)}
                            >
                              <UserMinus className="h-4 w-4" />
                            </button>
                          )}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              {game.isMember && !drawn && (
                <button onClick={leave} className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-camp-berry/10 px-4 py-2 text-sm font-bold text-camp-berry hover:bg-camp-berry/20">
                  <LogOut className="h-4 w-4" /> {t('players.leave')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={3500} theme="colored" />

      {/* Popup de confirmation — cadeau reçu */}
      {receivedConfirmWeek !== null && createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-camp-ink/40" onClick={() => setReceivedConfirmWeek(null)} />
          <div className="card-sign relative z-10 w-full max-w-sm p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-camp-amber/15 text-camp-amber mx-auto">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="mb-2 text-center font-display text-lg font-semibold text-camp-ink">
              {t('confirmReceived.title')}
            </h2>
            <p className="mb-1 text-center text-sm text-camp-bark">
              <Trans t={t} i18nKey="confirmReceived.body" components={{ strong: <strong /> }} />
            </p>
            <p className="mb-5 flex items-start justify-center gap-1.5 text-center text-xs text-camp-bark/70">
              <AlertTriangle aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-camp-sun" />
              {t('confirmReceived.photoWarning')}
            </p>
            <label className="mb-4 flex cursor-pointer items-center gap-2 text-sm text-camp-bark select-none">
              <input
                type="checkbox"
                className="h-4 w-4 rounded accent-camp-pine"
                onChange={(e) => { dontShowRef.current = e.target.checked; }}
              />
              {t('confirmReceived.dontShowAgain')}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setReceivedConfirmWeek(null)}
                className="btn-ghost flex-1"
              >
                {t('confirmReceived.cancel')}
              </button>
              <button
                type="button"
                className="btn-primary flex-1"
                onClick={() => {
                  if (dontShowRef.current) localStorage.setItem(RECEIVED_CONFIRM_KEY, '1');
                  const week = receivedConfirmWeek;
                  setReceivedConfirmWeek(null);
                  void doMarkReceived(week);
                }}
              >
                {t('confirmReceived.confirm')}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {photoPromptWeek !== null && (
        <GiftPhotoPrompt
          code={code}
          week={photoPromptWeek}
          onClose={() => setPhotoPromptWeek(null)}
          onUploaded={() => {
            toast.success(t('photos.shared'));

            loadPhotos();
          }}
        />
      )}
    </div>
  );
}
