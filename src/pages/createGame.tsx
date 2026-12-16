import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { AuthContext } from '@/context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import {
  Tag,
  CalendarDays,
  BellRing,
  Loader2,
  ArrowLeft,
  Gift,
  TreePine,
  Tent,
  Briefcase,
  Repeat,
  SlidersHorizontal,
  Wallet,
  Check,
  type LucideIcon,
} from 'lucide-react';
import { gamesApi } from '@/api/games';
import type { GamePreset } from '@/api/types';
import { Pennants } from '@/components/visuals/CampVisuals';
import 'react-toastify/dist/ReactToastify.css';

const CUSTOM = 'custom';

const clampInt = (v: string, min: number, fallback: number) => {
  const n = Number.parseInt(v, 10);
  return Number.isNaN(n) ? fallback : Math.max(min, n);
};

const PRESET_ICONS: Record<string, LucideIcon> = {
  'noel-famille': TreePine,
  'camp-7-semaines': Tent,
  'party-bureau': Briefcase,
  'groupe-mensuel': Repeat,
};

const weeksLabel = (n: number) => (n > 1 ? `${n} semaines` : '1 cadeau');

export default function CreateGame() {
  const { user } = useContext(AuthContext) ?? ({} as never);
  const [presets, setPresets] = useState<GamePreset[]>([]);
  const [preset, setPreset] = useState<string>(CUSTOM);
  const [name, setName] = useState('');
  const [weeks, setWeeks] = useState(4);
  const [reminderDays, setReminderDays] = useState(2);
  const [budget, setBudget] = useState('');
  const [monthly, setMonthly] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    gamesApi
      .presets()
      .then((list) => {
        if (cancelled || !Array.isArray(list) || list.length === 0) return;
        setPresets(list);
        // Une formule est choisie par défaut : un clic de moins pour la plupart des gens.
        setPreset(list[0].key);
      })
      .catch(() => {
        // Sans formules, le formulaire « Personnaliser » reste utilisable.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selected = presets.find((p) => p.key === preset) ?? null;
  const isCustom = selected === null;

  const pickPreset = (key: string) => {
    setPreset(key);
    const p = presets.find((x) => x.key === key);
    if (p) {
      setWeeks(p.numberOfWeeks);
      setReminderDays(p.reminderDayBefore);
      setMonthly(p.recurrence === 'monthly');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return toast.warning('Donne un nom à ta partie.');
    const adminName = String(user?.name || '').trim();
    if (!adminName) return toast.error('Impossible de récupérer ton nom.');

    setSubmitting(true);
    try {
      const cleanBudget = budget.trim();
      const game = await gamesApi.create({
        name: cleanName,
        preset: isCustom ? CUSTOM : preset,
        ...(isCustom
          ? {
              weeks: clampInt(String(weeks), 1, 1),
              reminderDays: clampInt(String(reminderDays), 0, 0),
              recurrence: monthly ? ('monthly' as const) : ('none' as const),
            }
          : {}),
        ...(cleanBudget ? { budget: cleanBudget } : {}),
        players: [adminName],
      });
      toast.success('Partie créée.');
      navigate(`/lobby/${game.code}/admin`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erreur lors de la création.');
      setSubmitting(false);
    }
  };

  const optionClass = (active: boolean) =>
    `flex h-full w-full items-start gap-3 rounded-2xl border-2 p-3 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-camp-sun/50 ${
      active
        ? 'border-camp-pine bg-camp-pine/10'
        : 'border-camp-bark/20 bg-white/60 hover:border-camp-pine/40'
    }`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-camp-cream bg-topo px-4 py-12">
      <Pennants className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(680px,95vw)] h-12" />
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="card-sign mx-auto w-full max-w-2xl p-8 sm:p-10"
        noValidate
      >
        <h1 className="mb-1 text-center font-display text-3xl font-black text-camp-pine-dark">
          Créer une partie
        </h1>
        <p className="label-hand mb-7 text-center text-2xl">prépare ton échange de cadeaux</p>

        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="field-label">Nom de la partie</label>
            <div className="relative">
              <Tag className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
              <input
                id="name"
                type="text"
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex : Noël chez grand-maman"
                className="field pl-11"
                disabled={submitting}
              />
            </div>
          </div>

          <fieldset>
            <legend className="field-label">Type d’échange</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup">
              {presets.map((p) => {
                const Icon = PRESET_ICONS[p.key] ?? Gift;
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
                    <Icon className="mt-0.5 h-6 w-6 shrink-0 text-camp-ember-dark" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 font-extrabold text-camp-pine-dark">
                        {p.label}
                        {active && <Check className="h-4 w-4 text-camp-pine" />}
                      </span>
                      <span className="block text-xs text-camp-bark">{p.description}</span>
                      <span className="mt-1 block text-[11px] font-bold uppercase tracking-wide text-camp-bark/70">
                        {p.recurrence === 'monthly' ? 'Nouveau tirage chaque mois' : weeksLabel(p.numberOfWeeks)}
                        {p.budgetHint ? ` · ${p.budgetHint}` : ''}
                      </span>
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                role="radio"
                aria-checked={isCustom}
                onClick={() => setPreset(CUSTOM)}
                className={optionClass(isCustom)}
                disabled={submitting}
              >
                <SlidersHorizontal className="mt-0.5 h-6 w-6 shrink-0 text-camp-ember-dark" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-extrabold text-camp-pine-dark">
                    Personnaliser
                    {isCustom && <Check className="h-4 w-4 text-camp-pine" />}
                  </span>
                  <span className="block text-xs text-camp-bark">Tu choisis la durée, les rappels et le rythme.</span>
                </span>
              </button>
            </div>
            {selected?.tip && <p className="mt-2 text-xs text-camp-bark">Astuce : {selected.tip}</p>}
          </fieldset>

          {isCustom && (
            <div className="space-y-5 rounded-2xl border-2 border-dashed border-camp-bark/25 p-4">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="weeks" className="field-label">Durée (semaines)</label>
                  <div className="relative">
                    <CalendarDays className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
                    <input
                      id="weeks"
                      type="number"
                      min={1}
                      max={52}
                      inputMode="numeric"
                      value={weeks}
                      onChange={(e) => setWeeks(Math.min(52, clampInt(e.target.value, 1, 1)))}
                      className="field pl-11"
                      disabled={submitting}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="reminder" className="field-label">Rappel (jours avant)</label>
                  <div className="relative">
                    <BellRing className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
                    <input
                      id="reminder"
                      type="number"
                      min={0}
                      max={6}
                      inputMode="numeric"
                      value={reminderDays}
                      onChange={(e) => setReminderDays(Math.min(6, clampInt(e.target.value, 0, 0)))}
                      className="field pl-11"
                      disabled={submitting}
                    />
                  </div>
                </div>
              </div>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={monthly}
                  onChange={(e) => setMonthly(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-camp-pine"
                  disabled={submitting}
                />
                <span className="text-sm text-camp-ink">
                  <span className="font-bold">Groupe permanent</span>
                  <span className="block text-xs text-camp-bark">
                    Un nouveau tirage chaque mois, avec une petite mission, sans retomber sur la même personne.
                  </span>
                </span>
              </label>
            </div>
          )}

          <div>
            <label htmlFor="budget" className="field-label">Budget suggéré (optionnel)</label>
            <div className="relative">
              <Wallet className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/45" />
              <input
                id="budget"
                type="text"
                maxLength={60}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder={selected?.budgetHint ? `Ex : ${selected.budgetHint}` : 'Ex : 25 $'}
                className="field pl-11"
                disabled={submitting}
              />
            </div>
          </div>

          <p className="text-xs text-camp-bark">
            Tu participes à la partie et tu en es l’organisateur. Tu pourras inviter tout le monde par courriel
            et régler les exclusions (couples, colocs…) juste après.
          </p>
        </div>

        <div className="mt-7 flex items-center justify-between gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-ghost" disabled={submitting}>
            <ArrowLeft className="h-4 w-4" /> Retour
          </button>
          <button type="submit" className="btn-primary flex-1" disabled={submitting}>
            {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Créer la partie'}
          </button>
        </div>
      </motion.form>

      <ToastContainer position="top-center" autoClose={3500} theme="colored" />
    </div>
  );
}
