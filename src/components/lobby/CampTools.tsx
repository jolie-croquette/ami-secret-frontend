import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { Loader2, Printer, Users, RotateCcw } from 'lucide-react';
import { useNavigate } from '@/i18n/navigation';
import { gamesApi } from '@/api/games';
import type { GameDetails } from '@/api/types';

interface Props {
  game: GameDetails;
  onChanged: () => Promise<void> | void;
}

/** Un prénom par ligne (ou séparés par des virgules), sans doublons ni vides. */
function parseNames(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const n of raw.split(/[\n,;]+/).map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean)) {
    const k = n.toLowerCase();
    if (!seen.has(k)) {
      seen.add(k);
      out.push(n.slice(0, 40));
    }
  }
  return out;
}

/**
 * Mode camp et classe : l'animateur entre les prénoms, imprime des billets à
 * gratter avec un code QR, et choisit s'il pige lui aussi. Aucun courriel.
 */
export default function CampTools({ game, onChanged }: Props) {
  const { t } = useTranslation('lobby', { keyPrefix: 'camp' });
  const navigate = useNavigate();
  const lobby = game.status === 'lobby';
  const rosterCount = game.players.filter((p) => p.guest === 'roster').length;
  const isCamp = game.preset === 'camp-classe' || rosterCount > 0;

  const [namesRaw, setNamesRaw] = useState('');
  const names = useMemo(() => parseNames(namesRaw), [namesRaw]);
  const [busy, setBusy] = useState<string | null>(null);

  const run = async (key: string, fn: () => Promise<unknown>, ok?: string) => {
    setBusy(key);
    try {
      await fn();
      if (ok) toast.success(ok);
      await onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('error'));
    } finally {
      setBusy(null);
    }
  };

  const addNames = () => {
    if (names.length === 0) return toast.warning(t('noNames'));
    if (names.length > 120) return toast.warning(t('tooMany'));
    void run('roster', () => gamesApi.addRoster(game._id, names), t('added', { count: names.length })).then(() =>
      setNamesRaw('')
    );
  };

  const resetTickets = () => {
    if (!window.confirm(t('resetConfirm'))) return;
    void run('reset', () => gamesApi.resetTickets(game._id), t('resetDone'));
  };

  const options = (
    <div className="space-y-3">
      {lobby && (
        <label className="flex items-start gap-3 text-sm text-camp-ink">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 accent-camp-pine"
            checked={game.isMember}
            disabled={busy !== null}
            onChange={(e) => void run('plays', () => gamesApi.setOrganizerPlays(game._id, e.target.checked))}
          />
          <span>
            <span className="font-semibold">{t('iPlay')}</span>
            <span className="block text-xs text-camp-bark">{t('iPlayHelp')}</span>
          </span>
        </label>
      )}
      <label className="flex items-start gap-3 text-sm text-camp-ink">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 accent-camp-pine"
          checked={game.allowGuests !== false}
          disabled={busy !== null}
          onChange={(e) => void run('guests', () => gamesApi.setAllowGuests(game._id, e.target.checked))}
        />
        <span>
          <span className="font-semibold">{t('allowGuests')}</span>
          <span className="block text-xs text-camp-bark">{t('allowGuestsHelp')}</span>
        </span>
      </label>
    </div>
  );

  if (!isCamp) {
    // Partie ordinaire : juste les options, repliées pour garder l'écran simple.
    return (
      <details className="card-sign p-5">
        <summary className="cursor-pointer font-display text-lg font-semibold text-camp-ink">{t('optionsTitle')}</summary>
        <div className="mt-4">{options}</div>
      </details>
    );
  }

  return (
    <div className="card-sign space-y-5 p-6" data-testid="camp-tools">
      <div>
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-camp-ink">
          <Users className="h-5 w-5 text-camp-pine" /> {t('title')}
        </h2>
        <p className="mt-1 text-sm text-camp-bark">{t('intro')}</p>
      </div>

      {lobby && (
        <div>
          <label htmlFor="roster-names" className="field-label">{t('namesLabel')}</label>
          <textarea
            id="roster-names"
            rows={5}
            value={namesRaw}
            onChange={(e) => setNamesRaw(e.target.value)}
            placeholder={t('namesPlaceholder')}
            className="field"
          />
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="text-xs text-camp-bark">{t('namesCount', { count: names.length })}</span>
            <button type="button" onClick={addNames} disabled={busy !== null} className="btn-primary !py-2 text-sm">
              {busy === 'roster' ? <Loader2 className="h-4 w-4 animate-spin" /> : t('add')}
            </button>
          </div>
        </div>
      )}

      {rosterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => navigate(`/lobby/${game.code}/billets`)} className="btn-ember !py-2 text-sm">
            <Printer className="h-4 w-4" /> {t('print', { count: rosterCount })}
          </button>
          <button type="button" onClick={resetTickets} disabled={busy !== null} className="btn-ghost !py-2 text-sm">
            <RotateCcw className="h-4 w-4" /> {t('reset')}
          </button>
        </div>
      )}

      {options}
    </div>
  );
}
