import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

/** Réglages de départ de « Sur mesure » (et si les formules ne chargent pas). */
const CUSTOM_DEFAULTS = { weeks: 1, reminderDays: 2, monthly: false, avoidRepeat: true };

const weeksLabel = (n: number) => (n > 1 ? `${n} semaines, un cadeau par semaine` : 'Un seul échange');

const reminderLabel = (d: number) =>
  d === 0 ? 'Pas de rappel' : d === 1 ? 'La veille' : `${d} jours avant`;

/** Nombre entier dans [min, max], ou null si le champ est vide ou invalide. */
const parseIntIn = (v: string, min: number, max: number): number | null => {
  if (!/^\d+$/.test(v.trim())) return null;
  const n = Number.parseInt(v, 10);
  return n >= min && n <= max ? n : null;
};

export default function CreateGame() {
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

  const applyPreset = (p: GamePreset | null, keepBudget: boolean) => {
    setWeeks(String(p?.numberOfWeeks ?? CUSTOM_DEFAULTS.weeks));
    setReminderDays(p?.reminderDayBefore ?? CUSTOM_DEFAULTS.reminderDays);
    setMonthly(p ? p.recurrence === 'monthly' : CUSTOM_DEFAULTS.monthly);
    setAvoidRepeat(p?.avoidRepeat ?? CUSTOM_DEFAULTS.avoidRepeat);
    setTweaked(false);
    // Le budget suit la formule tant que la personne ne l'a pas tapé elle-même.
    if (!keepBudget) setBudget(p?.budgetHint ?? '');
  };

  useEffect(() => {
    let cancelled = false;
    gamesApi
      .presets()
      .then((list) => {
        if (cancelled || !Array.isArray(list) || list.length === 0) return;
        setPresets(list);
        // Une formule est choisie par défaut : un clic de moins pour la plupart des gens.
        setPreset(list[0].key);
        applyPreset(list[0], false);
      })
      .catch(() => {
        // Sans formules, « Sur mesure » reste utilisable avec ses réglages ouverts.
        if (!cancelled) setSettingsOpen(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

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
    if (!cleanName) return toast.warning('Donne un nom à ta partie.');
    if (weeksNum === null) {
      setSettingsOpen(true);
      return toast.warning('La durée doit être entre 1 et 52 semaines.');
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
      toast.success('Partie créée.');
      navigate(`/lobby/${game.code}/admin`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erreur lors de la création.');
      setSubmitting(false);
    }
  };

  const optionClass = (active: boolean) =>
    `flex h-full w-full items-start gap-3 rounded-md border p-3.5 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-camp-sun/50 ${
      active
        ? 'border-camp-pine bg-camp-pine/[0.07] ring-1 ring-camp-pine'
        : 'border-camp-ink/10 bg-camp-paper hover:border-camp-pine/40'
    }`;

  const reminderText = reminderDays > 0 ? ` Rappel ${reminderLabel(reminderDays).toLowerCase()}.` : '';

  // Les règles du jeu en mots simples, d'après les réglages actuels.
  const steps: string[] = [
    'Tu invites ta gang par courriel ou avec un lien. Chacun peut remplir sa liste de cadeaux.',
    'Avant le tirage, tu peux dire qui ne doit pas se piger entre eux (un couple, des colocs).',
    `Tu lances le tirage : chaque personne pige quelqu’un d’autre, en secret.${
      avoidRepeat ? ' Personne ne retombe sur la même personne qu’aux tirages d’avant.' : ''
    }`,
    monthly
      ? `Ensuite, un nouveau tirage se fait tout seul chaque mois, avec une petite mission.${reminderText}`
      : shownWeeks > 1
        ? `Pendant ${shownWeeks} semaines, chacun offre un petit cadeau par semaine.${reminderText}`
        : `Chacun offre un cadeau à la personne pigée.${reminderText}`,
    'Quand tu veux, tu révèles qui offrait à qui.',
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 pb-20 pt-10 sm:pt-16">
      <div className="mx-auto mb-8 max-w-2xl px-1">
        <h1 className="text-[36px] leading-[1.02] text-camp-ink sm:text-[44px]">Nouvelle partie</h1>
        <p className="mt-3 text-[15px] text-camp-bark">
          Un nom et un genre d’échange, c’est tout. Les réglages sont déjà faits ; tu peux les ajuster si tu veux.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="card-sign mx-auto w-full max-w-2xl p-5 sm:p-9" noValidate>
        <div className="space-y-7">
          <div>
            <label htmlFor="name" className="field-label">
              <span className="mr-1.5 text-camp-ember">1.</span>Nom de la partie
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
                placeholder="Ex : Fête de Julie"
                className="field pl-11"
                disabled={submitting}
              />
            </div>
          </div>

          <fieldset>
            <legend className="field-label">
              <span className="mr-1.5 text-camp-ember">2.</span>Genre d’échange
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Genre d’échange">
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
                        {p.recurrence === 'monthly' ? 'Nouveau tirage chaque mois' : weeksLabel(p.numberOfWeeks)}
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
                    Sur mesure
                    {isCustom && <Check className="h-4 w-4 text-camp-pine" />}
                  </span>
                  <span className="block text-xs text-camp-bark">
                    Tu pars de zéro et tu choisis la durée, les rappels et le rythme.
                  </span>
                </span>
              </button>
            </div>
            {selected?.tip && <p className="mt-2 text-xs text-camp-bark">Astuce : {selected.tip}</p>}
          </fieldset>

          <div>
            <label htmlFor="budget" className="field-label">
              <span className="mr-1.5 text-camp-ember">3.</span>Budget suggéré
              <span className="ml-1 font-normal normal-case text-camp-bark">(facultatif)</span>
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
                placeholder="Ex : 25 $"
                className="field pl-11"
                disabled={submitting}
              />
            </div>
            <p className="mt-1 text-xs text-camp-bark">
              Une indication pour tout le monde. Kidonne ne te demande jamais de payer.
            </p>
          </div>

          {/* Les règles du jeu, en clair */}
          <section aria-labelledby="recap-title" className="rounded-md bg-camp-cream p-4 sm:p-5" data-testid="recap">
            <h2 id="recap-title" className="mb-3 text-sm font-semibold uppercase tracking-wide text-camp-ink">
              Comment ça va se passer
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
                <span className="block font-semibold text-camp-ink">Ajuster les réglages</span>
                <span className="block text-xs text-camp-bark">
                  {monthly ? 'Tirage chaque mois' : weeksLabel(shownWeeks)} · Rappel : {reminderLabel(reminderDays).toLowerCase()}
                  {avoidRepeat ? ' · Jamais deux fois la même personne' : ''}
                  {tweaked && !isCustom ? ' · ajusté' : ''}
                </span>
              </span>
              <ChevronDown className={`h-5 w-5 shrink-0 text-camp-bark transition-transform ${settingsOpen ? 'rotate-180' : ''}`} />
            </button>

            {settingsOpen && (
              <div id="game-settings" className="space-y-5 border-t border-camp-ink/10 px-4 pb-5 pt-4">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="weeks" className="field-label">Durée en semaines</label>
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
                      {weeksNum === null
                        ? 'Entre un nombre de 1 à 52.'
                        : '1 = un seul échange. Plus = un petit cadeau par semaine.'}
                    </p>
                  </div>
                  <div>
                    <label htmlFor="reminder" className="field-label">Rappel avant chaque cadeau</label>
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
                            {reminderLabel(d)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="mt-1 text-xs text-camp-bark">Un courriel et une notification aux participants.</p>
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
                    <span className="font-bold">Jamais deux fois la même personne</span>
                    <span className="block text-xs text-camp-bark">
                      Quand tu refais un tirage, personne ne repige la personne qu’il avait déjà. Recommandé.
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
                    <span className="font-bold">Groupe permanent</span>
                    <span className="block text-xs text-camp-bark">
                      Le même groupe toute l’année : un nouveau tirage se fait tout seul chaque mois, avec une petite mission.
                    </span>
                  </span>
                </label>

                <p className="text-xs text-camp-bark">
                  Qui ne doit pas piger qui (couples, colocs) se règle dans la partie, une fois que les gens l’ont rejointe.
                  Tu pourras aussi changer la durée, le budget et le rythme plus tard.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-ghost" disabled={submitting}>
            <ArrowLeft className="h-4 w-4" /> Retour
          </button>
          <button type="submit" className="btn-primary flex-1" disabled={submitting}>
            {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Créer la partie'}
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-camp-bark">Tu participes aussi, et c’est toi qui organises.</p>
      </form>

      <ToastContainer position="top-center" autoClose={3500} theme="colored" />
    </div>
  );
}
