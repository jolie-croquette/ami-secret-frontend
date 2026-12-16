import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Mail,
  Send,
  Loader2,
  Ban,
  Plus,
  X,
  Save,
  Repeat,
  RefreshCw,
  CopyPlus,
  AlertTriangle,
  Wallet,
  Target,
} from 'lucide-react';
import { gamesApi } from '@/api/games';
import type { ExclusionPair, GameDetails, InviteResult } from '@/api/types';

interface Props {
  game: GameDetails;
  /** Recharge la partie après un changement. */
  onChanged: () => Promise<void> | void;
}

/** Découpe une liste collée (virgules, points-virgules, espaces, retours de ligne). */
function parseEmails(raw: string): { valid: string[]; invalid: string[] } {
  const parts = raw
    .split(/[\s,;]+/)
    .map((p) => p.trim().replace(/^<|>$/g, '').toLowerCase())
    .filter(Boolean);
  const valid: string[] = [];
  const invalid: string[] = [];
  for (const p of parts) {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p)) {
      if (!valid.includes(p)) valid.push(p);
    } else {
      invalid.push(p);
    }
  }
  return { valid, invalid };
}

const pairKey = (p: ExclusionPair) => [p.a, p.b].sort().join(':');

const formatDay = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString('fr-CA', { day: 'numeric', month: 'long' }) : null;

/**
 * Outils de l'organisateur : invitations par courriel en lot, règles du tirage
 * (exclusions, pas de répétition) et groupe permanent / nouvelle édition.
 */
export default function OrganizerTools({ game, onChanged }: Props) {
  const navigate = useNavigate();
  const lobby = game.status === 'lobby';
  const recurring = game.recurrence?.frequency === 'monthly';
  const canInvite = lobby || recurring;

  // ── Invitations ──────────────────────────────────────────────
  const [emailsRaw, setEmailsRaw] = useState('');
  const [inviteMsg, setInviteMsg] = useState('');
  const [inviting, setInviting] = useState(false);
  const [inviteResult, setInviteResult] = useState<InviteResult | null>(null);
  const parsed = useMemo(() => parseEmails(emailsRaw), [emailsRaw]);

  const sendInvites = async () => {
    if (parsed.valid.length === 0) return toast.warning('Colle au moins un courriel.');
    if (parsed.valid.length > 50) return toast.warning('50 courriels au maximum par envoi.');
    setInviting(true);
    try {
      const res = await gamesApi.invite(game._id, parsed.valid, inviteMsg.trim() || undefined);
      setInviteResult(res);
      if (res.sent.length > 0) {
        toast.success(`${res.sent.length} invitation${res.sent.length > 1 ? 's' : ''} envoyée${res.sent.length > 1 ? 's' : ''}.`);
        setEmailsRaw(res.failed.join('\n'));
      } else if (res.failed.length > 0) {
        toast.error("Les courriels ne sont pas partis. Partage le lien à la place.");
      } else {
        toast.info('Rien de nouveau à envoyer.');
      }
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Envoi impossible.");
    } finally {
      setInviting(false);
    }
  };

  const copyLink = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      toast.success('Lien copié.');
    } catch {
      toast.error('Copie impossible.');
    }
  };

  // ── Règles du tirage ────────────────────────────────────────
  const [exclusions, setExclusions] = useState<ExclusionPair[]>([]);
  const [avoidRepeat, setAvoidRepeat] = useState(true);
  const [pickA, setPickA] = useState('');
  const [pickB, setPickB] = useState('');
  const [savingRules, setSavingRules] = useState(false);
  const [feasible, setFeasible] = useState(true);

  useEffect(() => {
    setExclusions(game.rules?.exclusions ?? []);
    setAvoidRepeat(game.rules?.avoidRepeat ?? true);
  }, [game.rules]);

  const nameOf = useMemo(() => {
    const map = new Map(game.players.map((p) => [p._id, p.name]));
    return (id: string) => map.get(id) ?? 'Ancien participant';
  }, [game.players]);

  const addExclusion = () => {
    if (!pickA || !pickB) return toast.warning('Choisis deux personnes.');
    if (pickA === pickB) return toast.warning('Choisis deux personnes différentes.');
    const pair = { a: pickA, b: pickB };
    if (exclusions.some((e) => pairKey(e) === pairKey(pair))) return toast.info('Cette paire est déjà là.');
    setExclusions((prev) => [...prev, pair]);
    setPickA('');
    setPickB('');
  };

  const saveRules = async () => {
    setSavingRules(true);
    try {
      const res = await gamesApi.updateRules(game._id, { exclusions, avoidRepeat });
      setFeasible(res.feasible);
      if (res.feasible) toast.success('Règles du tirage enregistrées.');
      else toast.warning('Enregistré, mais le tirage est impossible avec ces paires.');
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Enregistrement impossible.');
    } finally {
      setSavingRules(false);
    }
  };

  // ── Groupe permanent, budget, nouvelle édition ──────────────
  const [budget, setBudget] = useState(game.budget ?? '');
  const [savingGroup, setSavingGroup] = useState(false);
  const [redrawing, setRedrawing] = useState(false);
  const [cloning, setCloning] = useState(false);

  useEffect(() => {
    setBudget(game.budget ?? '');
  }, [game.budget]);

  const saveBudget = async () => {
    setSavingGroup(true);
    try {
      await gamesApi.updateGame(game._id, { budget: budget.trim() || null });
      toast.success('Budget enregistré.');
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Enregistrement impossible.');
    } finally {
      setSavingGroup(false);
    }
  };

  const toggleRecurring = async (on: boolean) => {
    setSavingGroup(true);
    try {
      await gamesApi.updateGame(game._id, { recurrence: on ? 'monthly' : 'none' });
      toast.success(on ? 'Nouveau tirage chaque mois activé.' : 'Tirage mensuel arrêté.');
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Changement impossible.');
    } finally {
      setSavingGroup(false);
    }
  };

  const redrawNow = async () => {
    if (!window.confirm('Faire une nouvelle manche maintenant ? Tout le monde pige quelqu’un de nouveau.')) return;
    setRedrawing(true);
    try {
      const res = await gamesApi.redraw(game.code);
      toast.success(res.round ? `Manche ${res.round} tirée.` : 'Nouvelle manche tirée.');
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Nouvelle manche impossible.');
    } finally {
      setRedrawing(false);
    }
  };

  const cloneGame = async () => {
    if (!window.confirm('Créer une nouvelle édition avec les mêmes personnes ? Personne ne retombera sur la même personne que cette fois-ci.')) return;
    setCloning(true);
    try {
      const res = await gamesApi.clone(game._id);
      toast.success('Nouvelle édition créée.');
      navigate(`/lobby/${res.code}/admin`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Création impossible.');
      setCloning(false);
    }
  };

  const recentInvites = game.invites ?? [];
  const rulesEditable = lobby || recurring;

  return (
    <>
      {/* Invitations par courriel */}
      {canInvite && (
        <div className="card-sign p-6">
          <h2 className="mb-1 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
            <Mail className="h-5 w-5 text-camp-pine" /> Inviter par courriel
          </h2>
          <p className="mb-4 text-sm text-camp-bark">
            Colle toute ta liste d’un coup. Chaque personne reçoit le code et un lien pour rejoindre.
          </p>
          <div className="space-y-3">
            <div>
              <label htmlFor="invite-emails" className="field-label">Courriels</label>
              <textarea
                id="invite-emails"
                className="field min-h-[110px]"
                value={emailsRaw}
                onChange={(e) => setEmailsRaw(e.target.value)}
                placeholder={'marie@exemple.com, paul@exemple.com\nou un par ligne'}
                disabled={inviting}
              />
              <p className="mt-1 text-xs text-camp-bark/80">
                {parsed.valid.length} courriel{parsed.valid.length > 1 ? 's' : ''} valide{parsed.valid.length > 1 ? 's' : ''}
                {parsed.invalid.length > 0 && (
                  <span className="text-camp-berry"> · à corriger : {parsed.invalid.slice(0, 3).join(', ')}{parsed.invalid.length > 3 ? '…' : ''}</span>
                )}
              </p>
            </div>
            <div>
              <label htmlFor="invite-msg" className="field-label">Petit mot (optionnel)</label>
              <input
                id="invite-msg"
                className="field"
                maxLength={300}
                value={inviteMsg}
                onChange={(e) => setInviteMsg(e.target.value)}
                placeholder="Ex : On pige le 20, inscris-toi avant!"
                disabled={inviting}
              />
            </div>
            <button onClick={() => void sendInvites()} disabled={inviting || parsed.valid.length === 0} className="btn-ember">
              {inviting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              Envoyer les invitations
            </button>

            {inviteResult && (
              <div className="rounded-2xl border border-dashed border-camp-ink/15 bg-camp-sand/30 p-3 text-sm">
                {inviteResult.sent.length > 0 && (
                  <p className="text-camp-pine-dark">Envoyé à {inviteResult.sent.length} personne{inviteResult.sent.length > 1 ? 's' : ''}.</p>
                )}
                {inviteResult.skipped.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-camp-bark">
                    {inviteResult.skipped.map((s) => (
                      <li key={s.email}>{s.email} : {s.reason.toLowerCase()}</li>
                    ))}
                  </ul>
                )}
                {inviteResult.failed.length > 0 && (
                  <div className="mt-2">
                    <p className="text-camp-berry">
                      Pas parti pour {inviteResult.failed.length} adresse{inviteResult.failed.length > 1 ? 's' : ''}. Partage le lien à la place :
                    </p>
                    <button onClick={() => void copyLink(inviteResult.joinLink)} className="btn-ghost mt-2 !py-1.5 !px-3 text-xs">
                      Copier le lien d’invitation
                    </button>
                  </div>
                )}
              </div>
            )}

            {recentInvites.length > 0 && (
              <p className="text-xs text-camp-bark/80">
                {recentInvites.length} personne{recentInvites.length > 1 ? 's' : ''} invitée{recentInvites.length > 1 ? 's' : ''} par courriel jusqu’ici.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Règles du tirage */}
      <div className="card-sign p-6">
        <h2 className="mb-1 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
          <Ban className="h-5 w-5 text-camp-pine" /> Règles du tirage
        </h2>
        <p className="mb-4 text-sm text-camp-bark">
          Toujours vrai : chaque personne pige une seule autre personne, jamais elle-même. Tu peux ajouter deux règles.
        </p>

        <h3 className="mb-1 text-sm font-bold text-camp-ink">1. Qui ne doit pas se piger</h3>
        <p className="mb-3 text-xs text-camp-bark">
          Une paire = deux personnes qui ne se pigeront pas entre elles, dans un sens comme dans l’autre (un couple, des colocs).
        </p>

        {exclusions.length > 0 ? (
          <ul className="mb-3 flex flex-wrap gap-2">
            {exclusions.map((e) => (
              <li key={pairKey(e)} className="badge-merit bg-camp-sand/60 normal-case tracking-normal text-camp-ink">
                {nameOf(e.a)} et {nameOf(e.b)}
                {rulesEditable && (
                  <button
                    type="button"
                    aria-label={`Retirer l’exclusion ${nameOf(e.a)} et ${nameOf(e.b)}`}
                    onClick={() => setExclusions((prev) => prev.filter((x) => pairKey(x) !== pairKey(e)))}
                    className="ml-1 rounded-full p-0.5 hover:bg-camp-berry/15"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mb-3 text-xs text-camp-bark/70">Aucune paire pour l’instant : tout le monde peut piger tout le monde.</p>
        )}

        {rulesEditable ? (
          <div className="space-y-3">
            {game.players.length < 2 && (
              <p className="text-xs text-camp-bark">Invite au moins deux personnes pour ajouter une paire.</p>
            )}
            {game.players.length >= 2 && (
              <div className="flex flex-wrap items-end gap-2">
                <select className="field !w-auto flex-1" value={pickA} onChange={(e) => setPickA(e.target.value)} aria-label="Première personne">
                  <option value="">Personne 1</option>
                  {game.players.map((p) => (
                    <option key={p._id} value={p._id}>{p.name}</option>
                  ))}
                </select>
                <select className="field !w-auto flex-1" value={pickB} onChange={(e) => setPickB(e.target.value)} aria-label="Deuxième personne">
                  <option value="">Personne 2</option>
                  {game.players
                    .filter((p) => p._id !== pickA)
                    .map((p) => (
                      <option key={p._id} value={p._id}>{p.name}</option>
                    ))}
                </select>
                <button type="button" onClick={addExclusion} className="btn-ghost !py-2.5 !px-4 text-sm">
                  <Plus className="h-4 w-4" /> Ajouter la paire
                </button>
              </div>
            )}
            <h3 className="pt-2 text-sm font-bold text-camp-ink">2. D’un tirage à l’autre</h3>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={avoidRepeat}
                onChange={(e) => setAvoidRepeat(e.target.checked)}
                className="mt-1 h-4 w-4 accent-camp-pine"
              />
              <span className="text-sm text-camp-ink">
                <span className="font-bold">Jamais deux fois la même personne</span>
                <span className="block text-xs text-camp-bark">
                  Quand le groupe refait un tirage (chaque mois, ou l’an prochain), personne ne repige la même personne. Recommandé.
                </span>
              </span>
            </label>
            {!feasible && (
              <p className="flex items-start gap-2 text-sm text-camp-berry">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                Avec ces paires, le tirage est impossible : quelqu’un n’aurait plus personne à piger. Retire une paire ou invite plus de monde.
              </p>
            )}
            <button onClick={() => void saveRules()} disabled={savingRules} className="btn-primary">
              {savingRules ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
              Enregistrer les règles
            </button>
          </div>
        ) : (
          <p className="text-xs text-camp-bark/70">Les règles s’appliquaient au tirage, qui est déjà fait.</p>
        )}
      </div>

      {/* Groupe, budget, nouvelle édition */}
      <div className="card-sign p-6">
        <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
          <Repeat className="h-5 w-5 text-camp-pine" /> Budget et suite du groupe
        </h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="game-budget" className="field-label">Budget suggéré</label>
            <div className="flex flex-wrap gap-2">
              <div className="relative flex-1">
                <Wallet className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
                <input
                  id="game-budget"
                  className="field pl-11"
                  maxLength={60}
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="Ex : 25 $"
                />
              </div>
              <button onClick={() => void saveBudget()} disabled={savingGroup} className="btn-ghost !py-2.5 !px-4 text-sm">
                <Save className="h-4 w-4" /> Enregistrer
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={recurring}
              disabled={savingGroup}
              onChange={(e) => void toggleRecurring(e.target.checked)}
              className="mt-1 h-4 w-4 accent-camp-pine"
            />
            <span className="text-sm text-camp-ink">
              <span className="font-bold">Groupe permanent : nouveau tirage chaque mois</span>
              <span className="block text-xs text-camp-bark">
                Chaque mois, tout le monde pige quelqu’un de nouveau, avec une petite mission. Les nouveaux peuvent rejoindre en cours de route.
              </span>
            </span>
          </label>

          {recurring && !lobby && (
            <div className="rounded-2xl border border-dashed border-camp-ink/15 bg-camp-sand/30 p-3 text-sm text-camp-ink">
              <p>
                Manche {game.recurrence?.round ?? 1}
                {formatDay(game.recurrence?.nextDrawAt) ? ` · prochain tirage le ${formatDay(game.recurrence?.nextDrawAt)}` : ''}
              </p>
              {game.mission && (
                <p className="mt-1 flex items-start gap-1.5 text-camp-bark">
                  <Target className="mt-0.5 h-4 w-4 shrink-0" /> {game.mission}
                </p>
              )}
              <button onClick={() => void redrawNow()} disabled={redrawing} className="btn-ghost mt-3 !py-2 !px-4 text-sm">
                {redrawing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                Nouvelle manche maintenant
              </button>
            </div>
          )}

          {!lobby && (
            <div className="border-t border-camp-bark/10 pt-4">
              <button onClick={() => void cloneGame()} disabled={cloning} className="btn-ghost !py-2 !px-4 text-sm">
                {cloning ? <Loader2 className="h-4 w-4 animate-spin" /> : <CopyPlus className="h-4 w-4" />}
                Nouvelle édition avec le même groupe
              </button>
              <p className="mt-1.5 text-xs text-camp-bark/70">
                Même monde, mêmes exclusions, et personne ne retombe sur la même personne que cette fois-ci.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
