import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { useNavigate } from '@/i18n/navigation';
import { toast, ToastContainer } from 'react-toastify';
import {
  Tag,
  CalendarDays,
  BellRing,
  Loader2,
  ArrowLeft,
  Wallet,
  Check,
  ChevronDown,
  SlidersHorizontal,
} from 'lucide-react';
import { gamesApi } from '@/api/games';
import type { GamePreset } from '@/api/types';
import 'react-toastify/dist/ReactToastify.css';

const CUSTOM = 'custom';
/** Formule où l'animateur entre les prénoms et ne pige pas lui-même. */
const CAMP_PRESET = 'camp-classe';

/** Réglages de départ de « Sur mesure » (et si les formules ne chargent pas). */
const CUSTOM_DEFAULTS = { weeks: 1, reminderDays: 2, monthly: false, avoidRepeat: true };

type CreateT = TFunction<'games', 'create'>;

const weeksLabel = (t: CreateT, n: number) =>
  n > 1 ? t('weeksMany', { count: n }) : t('weeksOne');

const reminderLabel = (t: CreateT, d: number) =>
  d === 0 ? t('reminderNone') : d === 1 ? t('reminderDayBefore') : t('reminderDaysBefore', { count: d });

/** Nombre entier dans [min, max], ou null si le champ est vide ou invalide. */
const parseIntIn = (v: string, min: number, max: number): number | null => {
  if (!/^\d+$/.test(v.trim())) return null;
  const n = Number.parseInt(v, 10);
  return n >= min && n <= max ? n : null;
};

export default function CreateGame() {
  const { t, i18n } = useTranslation('games', { keyPrefix: 'create' });
  const presetsLoaded = useRef(false);
  const [presets, setPresets] = useState<GamePreset[]>([]);
  const [preset, setPreset] = useState<string>(CUSTOM);
  const [name, setName] = useState('');
  // Gardé en texte pour qu'on puisse effacer le champ avant de retaper un nombre.
  const [weeks, setWeeks] = useState(String(CUSTOM_DEFAULTS.weeks));
  const [reminderDays, setReminderDays] = useState(CUSTOM_DEFAULTS.reminderDays);
  const [monthly, setMonthly] = useState(CUSTOM_DEFAULTS.monthly);
  const [avoidRepeat, setAvoidRepeat] = useState(CUSTOM_DEFAULTS.avoidRepeat);
  const [budget, setBudget] = useState('');
  const [budgetTouched, setBudgetTouched] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tweaked, setTweaked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  // Une page d'occasion (ex. Saint-Valentin) peut présélectionner sa formule : ?formule=…
  const [search] = useSearchParams();
  const wanted = search.get('formule');

  const applyPreset = (p: GamePreset | null, keepBudget: boolean) => {
    setWeeks(String(p?.numberOfWeeks ?? CUSTOM_DEFAULTS.weeks));
    setReminderDays(p?.reminderDayBefore ?? CUSTOM_DEFAULTS.reminderDays);
    setMonthly(p ? p.recurrence === 'monthly' : CUSTOM_DEFAULTS.monthly);
    setAvoidRepeat(p?.avoidRepeat ?? CUSTOM_DEFAULTS.avoidRepeat);
    setTweaked(false);
    // Le budget suit la formule tant que la personne ne l'a pas tapé elle-même.
    if (!keepBudget) setBudget(p?.budgetHint ?? '');
  };

  // Les formules viennent de l'API, déjà traduites : on les recharge si la
  // langue change, sans toucher au choix ni aux réglages en cours.
  useEffect(() => {
    let cancelled = false;
    gamesApi
      .presets()
      .then((list) => {
        if (cancelled || !Array.isArray(list) || list.length === 0) return;
        setPresets(list);
        if (presetsLoaded.current) return;
        presetsLoaded.current = true;
        // Une formule est choisie par défaut : un clic de moins pour la plupart des gens.
        const first = list.find((p) => p.key === wanted) ?? list[0];
        setPreset(first.key);
        applyPreset(first, false);
      })
      .catch(() => {
        // Sans formules, « Sur mesure » reste utilisable avec ses réglages ouverts.
        if (!cancelled) setSettingsOpen(true);
      });
    return () => {
      cancelled = true;
    };
  }, [i18n.language]);

  const selected = presets.find((p) => p.key === preset) ?? null;
  const isCustom = selected === null;
  const weeksNum = parseIntIn(weeks, 1, 52);
  const shownWeeks = weeksNum ?? 1;

  const pickPreset = (key: string) => {
    setPreset(key);
    const p = presets.find((x) => x.key === key) ?? null;
    applyPreset(p, budgetTouched);
    if (!p) setSettingsOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return toast.warning(t('nameRequired'));
    if (weeksNum === null) {
      setSettingsOpen(true);
      return toast.warning(t('weeksInvalid'));
    }

    setSubmitting(true);
    try {
      const cleanBudget = budget.trim();
      const game = await gamesApi.create({
        name: cleanName,
        preset: isCustom ? CUSTOM : preset,
        // Les réglages sont toujours envoyés : ceux de la formule, ajustés ou non.
        weeks: weeksNum,
        reminderDays,
        recurrence: monthly ? 'monthly' : 'none',
        avoidRepeat,
        ...(cleanBudget ? { budget: cleanBudget } : {}),
      });
      toast.success(t('created'));
      navigate(`/lobby/${game.code}/admin`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('error'));
      setSubmitting(false);
    }
  };

  const optionClass = (active: boolean) =>
    `flex h-full w-full items-start gap-3 rounded-md border p-3.5 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-camp-sun/50 ${
      active
        ? 'border-camp-pine bg-camp-pine/[0.07] ring-1 ring-camp-pine'
        : 'border-camp-ink/10 bg-camp-paper hover:border-camp-pine/40'
    }`;

  const reminderText =
    reminderDays > 0 ? t('steps.reminder', { when: reminderLabel(t, reminderDays).toLowerCase() }) : '';

  // Les règles du jeu en mots simples, d'après les réglages actuels.
  const steps: string[] = [
    preset === CAMP_PRESET ? t('steps.inviteCamp') : t('steps.invite'),
    preset === CAMP_PRESET ? t('steps.exclusionsCamp') : t('steps.exclusions'),
    `${t('steps.draw')}${avoidRepeat ? t('steps.noRepeat') : ''}`,
    monthly
      ? `${t('steps.monthly')}${reminderText}`
      : shownWeeks > 1
        ? `${t('steps.multiWeek', { count: shownWeeks })}${reminderText}`
        : `${t('steps.single')}${reminderText}`,
    t('steps.reveal'),
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 pb-20 pt-10 sm:pt-16">
      <div className="mx-auto mb-8 max-w-2xl px-1">
        <h1 className="text-[36px] leading-[1.02] text-camp-ink sm:text-[44px]">{t('title')}</h1>
        <p className="mt-3 text-[15px] text-camp-bark">
          {t('subtitle')}
        </p>
      </div>
      <form onSubmit={handleSubmit} className="card-sign mx-auto w-full max-w-2xl p-5 sm:p-9" noValidate>
        <div className="space-y-7">
          <div>
            <label htmlFor="name" className="field-label">
              <span className="mr-1.5 text-camp-ember">1.</span>{t('name')}
            </label>
            <div className="relative">
              <Tag className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
              <input
                id="name"
                type="text"
                autoFocus
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('namePlaceholder')}
                className="field pl-11"
                disabled={submitting}
              />
            </div>
          </div>

          <fieldset>
            <legend className="field-label">
              <span className="mr-1.5 text-camp-ember">2.</span>{t('kind')}
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label={t('kind')}>
              {presets.map((p) => {
                const active = preset === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => pickPreset(p.key)}
                    className={optionClass(active)}
                    disabled={submitting}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 font-semibold text-camp-ink">
                        {p.label}
                        {active && <Check className="h-4 w-4 text-camp-pine" />}
                      </span>
                      <span className="block text-xs text-camp-bark">{p.description}</span>
                      <span className="mt-1.5 block text-[12.5px] font-medium text-camp-ink/80">
                        {p.recurrence === 'monthly' ? t('monthlyDraw') : weeksLabel(t, p.numberOfWeeks)}
                      </span>
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                role="radio"
                aria-checked={isCustom}
                onClick={() => pickPreset(CUSTOM)}
                className={optionClass(isCustom)}
                disabled={submitting}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-semibold text-camp-ink">
                    {t('custom')}
                    {isCustom && <Check className="h-4 w-4 text-camp-pine" />}
                  </span>
                  <span className="block text-xs text-camp-bark">
                    {t('customHint')}
                  </span>
                </span>
              </button>
            </div>
            {selected?.tip && <p className="mt-2 text-xs text-camp-bark">{t('tip', { tip: selected.tip })}</p>}
          </fieldset>

          <div>
            <label htmlFor="budget" className="field-label">
              <span className="mr-1.5 text-camp-ember">3.</span>{t('budget')}
              <span className="ml-1 font-normal normal-case text-camp-bark">{t('optional')}</span>
            </label>
            <div className="relative">
              <Wallet className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
              <input
                id="budget"
                type="text"
                maxLength={60}
                value={budget}
                onChange={(e) => {
                  setBudget(e.target.value);
                  setBudgetTouched(true);
                }}
                placeholder={t('budgetPlaceholder')}
                className="field pl-11"
                disabled={submitting}
              />
            </div>
            <p className="mt-1 text-xs text-camp-bark">
              {t('budgetHint')}
            </p>
          </div>

          {/* Les règles du jeu, en clair */}
          <section aria-labelledby="recap-title" className="rounded-md bg-camp-cream p-4 sm:p-5" data-testid="recap">
            <h2 id="recap-title" className="mb-3 text-sm font-semibold uppercase tracking-wide text-camp-ink">
              {t('recapTitle')}
            </h2>
            <ol className="space-y-2.5">
              {steps.map((text, i) => (
                <li key={i} className="flex gap-3 text-sm text-camp-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-camp-ember ring-1 ring-camp-ink/10">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{text}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Réglages détaillés, repliés par défaut ; tous restent disponibles. */}
          <div className="rounded-md border border-camp-ink/10">
            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              aria-expanded={settingsOpen}
              aria-controls="game-settings"
              className="flex w-full items-center gap-3 px-4 py-3 text-left"
            >
              <SlidersHorizontal className="h-5 w-5 shrink-0 text-camp-bark" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-camp-ink">{t('settings.title')}</span>
                <span className="block text-xs text-camp-bark">
                  {monthly ? t('settings.monthly') : weeksLabel(t, shownWeeks)} · {t('settings.reminder', { when: reminderLabel(t, reminderDays).toLowerCase() })}
                  {avoidRepeat ? ` · ${t('settings.noRepeat')}` : ''}
                  {tweaked && !isCustom ? ` · ${t('settings.tweaked')}` : ''}
                </span>
              </span>
              <ChevronDown className={`h-5 w-5 shrink-0 text-camp-bark transition-transform ${settingsOpen ? 'rotate-180' : ''}`} />
            </button>

            {settingsOpen && (
              <div id="game-settings" className="space-y-5 border-t border-camp-ink/10 px-4 pb-5 pt-4">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="weeks" className="field-label">{t('settings.weeks')}</label>
                    <div className="relative">
                      <CalendarDays className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
                      <input
                        id="weeks"
                        type="number"
                        min={1}
                        max={52}
                        inputMode="numeric"
                        value={weeks}
                        onChange={(e) => {
                          setWeeks(e.target.value);
                          setTweaked(true);
                        }}
                        aria-invalid={weeksNum === null}
                        aria-describedby="weeks-help"
                        className="field pl-11"
                        disabled={submitting}
                      />
                    </div>
                    <p
                      id="weeks-help"
                      className={`mt-1 text-xs ${weeksNum === null ? 'font-semibold text-camp-berry' : 'text-camp-bark'}`}
                    >
                      {weeksNum === null ? t('settings.weeksInvalid') : t('settings.weeksHelp')}
                    </p>
                  </div>
                  <div>
                    <label htmlFor="reminder" className="field-label">{t('settings.reminderLabel')}</label>
                    <div className="relative">
                      <BellRing className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
                      <select
                        id="reminder"
                        value={reminderDays}
                        onChange={(e) => {
                          setReminderDays(Number(e.target.value));
                          setTweaked(true);
                        }}
                        className="field pl-11"
                        disabled={submitting}
                      >
                        {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                          <option key={d} value={d}>
                            {reminderLabel(t, d)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="mt-1 text-xs text-camp-bark">{t('settings.reminderHelp')}</p>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={avoidRepeat}
                    onChange={(e) => {
                      setAvoidRepeat(e.target.checked);
                      setTweaked(true);
                    }}
                    className="mt-1 h-4 w-4 accent-camp-pine"
                    disabled={submitting}
                  />
                  <span className="text-sm text-camp-ink">
                    <span className="font-bold">{t('settings.noRepeat')}</span>
                    <span className="block text-xs text-camp-bark">
                      {t('settings.noRepeatHelp')}
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={monthly}
                    onChange={(e) => {
                      setMonthly(e.target.checked);
                      setTweaked(true);
                    }}
                    className="mt-1 h-4 w-4 accent-camp-pine"
                    disabled={submitting}
                  />
                  <span className="text-sm text-camp-ink">
                    <span className="font-bold">{t('settings.recurring')}</span>
                    <span className="block text-xs text-camp-bark">
                      {t('settings.recurringHelp')}
                    </span>
                  </span>
                </label>

                <p className="text-xs text-camp-bark">
                  {t('settings.later')}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-ghost" disabled={submitting}>
            <ArrowLeft className="h-4 w-4" /> {t('back')}
          </button>
          <button type="submit" className="btn-primary flex-1" disabled={submitting}>
            {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : t('submit')}
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-camp-bark">
          {preset === CAMP_PRESET ? t('hintCamp') : t('hint')}
        </p>

      </form>

      <ToastContainer position="top-center" autoClose={3500} theme="colored" />
    </div>
  );
}
