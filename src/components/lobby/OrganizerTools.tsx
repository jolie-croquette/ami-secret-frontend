import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from '@/i18n/navigation';
import { formatDate } from '@/i18n/format';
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
  iso ? formatDate(iso, { day: 'numeric', month: 'long' }) : null;

/**
 * Outils de l'organisateur : invitations par courriel en lot, règles du tirage
 * (exclusions, pas de répétition) et groupe permanent / nouvelle édition.
 */
export default function OrganizerTools({ game, onChanged }: Props) {
  const { t } = useTranslation('lobby', { keyPrefix: 'tools' });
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
    if (parsed.valid.length === 0) return toast.warning(t('invite.noEmail'));
    if (parsed.valid.length > 50) return toast.warning(t('invite.tooMany'));
    setInviting(true);
    try {
      const res = await gamesApi.invite(game._id, parsed.valid, inviteMsg.trim() || undefined);
      setInviteResult(res);
      if (res.sent.length > 0) {
        toast.success(t('invite.sentToast', { count: res.sent.length }));
        setEmailsRaw(res.failed.join('\n'));
      } else if (res.failed.length > 0) {
        toast.error(t('invite.allFailed'));
      } else {
        toast.info(t('invite.nothingNew'));
      }
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('invite.error'));
    } finally {
      setInviting(false);
    }
  };

  const copyLink = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      toast.success(t('invite.linkCopied'));
    } catch {
      toast.error(t('invite.copyError'));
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
    return (id: string) => map.get(id) ?? t('rules.formerPlayer');
  }, [game.players, t]);

  const addExclusion = () => {
    if (!pickA || !pickB) return toast.warning(t('rules.pickTwo'));
    if (pickA === pickB) return toast.warning(t('rules.pickDifferent'));
    const pair = { a: pickA, b: pickB };
    if (exclusions.some((e) => pairKey(e) === pairKey(pair))) return toast.info(t('rules.duplicate'));
    setExclusions((prev) => [...prev, pair]);
    setPickA('');
    setPickB('');
  };

  const saveRules = async () => {
    setSavingRules(true);
    try {
      const res = await gamesApi.updateRules(game._id, { exclusions, avoidRepeat });
      setFeasible(res.feasible);
      if (res.feasible) toast.success(t('rules.saved'));
      else toast.warning(t('rules.savedInfeasible'));
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('saveError'));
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
      toast.success(t('group.budgetSaved'));
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('saveError'));
    } finally {
      setSavingGroup(false);
    }
  };

  const toggleRecurring = async (on: boolean) => {
    setSavingGroup(true);
    try {
      await gamesApi.updateGame(game._id, { recurrence: on ? 'monthly' : 'none' });
      toast.success(on ? t('group.recurringOn') : t('group.recurringOff'));
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('group.changeError'));
    } finally {
      setSavingGroup(false);
    }
  };

  const redrawNow = async () => {
    if (!window.confirm(t('group.redrawConfirm'))) return;
    setRedrawing(true);
    try {
      const res = await gamesApi.redraw(game.code);
      toast.success(res.round ? t('group.redrawnRound', { round: res.round }) : t('group.redrawn'));
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('group.redrawError'));
    } finally {
      setRedrawing(false);
    }
  };

  const cloneGame = async () => {
    if (!window.confirm(t('group.cloneConfirm'))) return;
    setCloning(true);
    try {
      const res = await gamesApi.clone(game._id);
      toast.success(t('group.cloned'));
      navigate(`/lobby/${res.code}/admin`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('group.cloneError'));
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
            <Mail className="h-5 w-5 text-camp-pine" /> {t('invite.title')}
          </h2>
          <p className="mb-4 text-sm text-camp-bark">
            {t('invite.intro')}
          </p>
          <div className="space-y-3">
            <div>
              <label htmlFor="invite-emails" className="field-label">{t('invite.emailsLabel')}</label>
              <textarea
                id="invite-emails"
                className="field min-h-[110px]"
                value={emailsRaw}
                onChange={(e) => setEmailsRaw(e.target.value)}
                placeholder={t('invite.emailsPlaceholder')}
                disabled={inviting}
              />
              <p className="mt-1 text-xs text-camp-bark/80">
                {t('invite.validCount', { count: parsed.valid.length })}
                {parsed.invalid.length > 0 && (
                  <span className="text-camp-berry"> · {t('invite.toFix', { list: parsed.invalid.slice(0, 3).join(', ') + (parsed.invalid.length > 3 ? '…' : '') })}</span>
                )}
              </p>
            </div>
            <div>
              <label htmlFor="invite-msg" className="field-label">{t('invite.messageLabel')}</label>
              <input
                id="invite-msg"
                className="field"
                maxLength={300}
                value={inviteMsg}
                onChange={(e) => setInviteMsg(e.target.value)}
                placeholder={t('invite.messagePlaceholder')}
                disabled={inviting}
              />
            </div>
            <button onClick={() => void sendInvites()} disabled={inviting || parsed.valid.length === 0} className="btn-ember">
              {inviting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              {t('invite.send')}
            </button>

            {inviteResult && (
              <div className="rounded-2xl border border-dashed border-camp-ink/15 bg-camp-sand/30 p-3 text-sm">
                {inviteResult.sent.length > 0 && (
                  <p className="text-camp-pine-dark">{t('invite.sentTo', { count: inviteResult.sent.length })}</p>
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
                      {t('invite.failedFor', { count: inviteResult.failed.length })}
                    </p>
                    <button onClick={() => void copyLink(inviteResult.joinLink)} className="btn-ghost mt-2 !py-1.5 !px-3 text-xs">
                      {t('invite.copyLink')}
                    </button>
                  </div>
                )}
              </div>
            )}

            {recentInvites.length > 0 && (
              <p className="text-xs text-camp-bark/80">
                {t('invite.invitedSoFar', { count: recentInvites.length })}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Règles du tirage */}
      <div className="card-sign p-6">
        <h2 className="mb-1 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
          <Ban className="h-5 w-5 text-camp-pine" /> {t('rules.title')}
        </h2>
        <p className="mb-4 text-sm text-camp-bark">
          {t('rules.intro')}
        </p>

        <h3 className="mb-1 text-sm font-bold text-camp-ink">{t('rules.exclusionsTitle')}</h3>
        <p className="mb-3 text-xs text-camp-bark">
          {t('rules.exclusionsHint')}
        </p>

        {exclusions.length > 0 ? (
          <ul className="mb-3 flex flex-wrap gap-2">
            {exclusions.map((e) => (
              <li key={pairKey(e)} className="badge-merit bg-camp-sand/60 normal-case tracking-normal text-camp-ink">
                {t('rules.pair', { a: nameOf(e.a), b: nameOf(e.b) })}
                {rulesEditable && (
                  <button
                    type="button"
                    aria-label={t('rules.removePair', { a: nameOf(e.a), b: nameOf(e.b) })}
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
          <p className="mb-3 text-xs text-camp-bark/70">{t('rules.noPairs')}</p>
        )}

        {rulesEditable ? (
          <div className="space-y-3">
            {game.players.length < 2 && (
              <p className="text-xs text-camp-bark">{t('rules.needTwo')}</p>
            )}
            {game.players.length >= 2 && (
              <div className="flex flex-wrap items-end gap-2">
                <select className="field !w-auto flex-1" value={pickA} onChange={(e) => setPickA(e.target.value)} aria-label={t('rules.firstPerson')}>
                  <option value="">{t('rules.person1')}</option>
                  {game.players.map((p) => (
                    <option key={p._id} value={p._id}>{p.name}</option>
                  ))}
                </select>
                <select className="field !w-auto flex-1" value={pickB} onChange={(e) => setPickB(e.target.value)} aria-label={t('rules.secondPerson')}>
                  <option value="">{t('rules.person2')}</option>
                  {game.players
                    .filter((p) => p._id !== pickA)
                    .map((p) => (
                      <option key={p._id} value={p._id}>{p.name}</option>
                    ))}
                </select>
                <button type="button" onClick={addExclusion} className="btn-ghost !py-2.5 !px-4 text-sm">
                  <Plus className="h-4 w-4" /> {t('rules.addPair')}
                </button>
              </div>
            )}
            <h3 className="pt-2 text-sm font-bold text-camp-ink">{t('rules.repeatTitle')}</h3>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={avoidRepeat}
                onChange={(e) => setAvoidRepeat(e.target.checked)}
                className="mt-1 h-4 w-4 accent-camp-pine"
              />
              <span className="text-sm text-camp-ink">
                <span className="font-bold">{t('rules.avoidRepeat')}</span>
                <span className="block text-xs text-camp-bark">
                  {t('rules.avoidRepeatHint')}
                </span>
              </span>
            </label>
            {!feasible && (
              <p className="flex items-start gap-2 text-sm text-camp-berry">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                {t('rules.infeasible')}
              </p>
            )}
            <button onClick={() => void saveRules()} disabled={savingRules} className="btn-primary">
              {savingRules ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
              {t('rules.save')}
            </button>
          </div>
        ) : (
          <p className="text-xs text-camp-bark/70">{t('rules.locked')}</p>
        )}
      </div>

      {/* Groupe, budget, nouvelle édition */}
      <div className="card-sign p-6">
        <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
          <Repeat className="h-5 w-5 text-camp-pine" /> {t('group.title')}
        </h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="game-budget" className="field-label">{t('group.budgetLabel')}</label>
            <div className="flex flex-wrap gap-2">
              <div className="relative flex-1">
                <Wallet className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
                <input
                  id="game-budget"
                  className="field pl-11"
                  maxLength={60}
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder={t('group.budgetPlaceholder')}
                />
              </div>
              <button onClick={() => void saveBudget()} disabled={savingGroup} className="btn-ghost !py-2.5 !px-4 text-sm">
                <Save className="h-4 w-4" /> {t('group.save')}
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
              <span className="font-bold">{t('group.recurring')}</span>
              <span className="block text-xs text-camp-bark">
                {t('group.recurringHint')}
              </span>
            </span>
          </label>

          {recurring && !lobby && (
            <div className="rounded-2xl border border-dashed border-camp-ink/15 bg-camp-sand/30 p-3 text-sm text-camp-ink">
              <p>
                {t('group.round', { round: game.recurrence?.round ?? 1 })}
                {formatDay(game.recurrence?.nextDrawAt) ? ` · ${t('group.nextDraw', { date: formatDay(game.recurrence?.nextDrawAt) })}` : ''}
              </p>
              {game.mission && (
                <p className="mt-1 flex items-start gap-1.5 text-camp-bark">
                  <Target className="mt-0.5 h-4 w-4 shrink-0" /> {game.mission}
                </p>
              )}
              <button onClick={() => void redrawNow()} disabled={redrawing} className="btn-ghost mt-3 !py-2 !px-4 text-sm">
                {redrawing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                {t('group.redrawNow')}
              </button>
            </div>
          )}

          {!lobby && (
            <div className="border-t border-camp-bark/10 pt-4">
              <button onClick={() => void cloneGame()} disabled={cloning} className="btn-ghost !py-2 !px-4 text-sm">
                {cloning ? <Loader2 className="h-4 w-4 animate-spin" /> : <CopyPlus className="h-4 w-4" />}
                {t('group.clone')}
              </button>
              <p className="mt-1.5 text-xs text-camp-bark/70">
                {t('group.cloneHint')}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
