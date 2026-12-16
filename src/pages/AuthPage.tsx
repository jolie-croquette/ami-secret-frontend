import { useState, useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { AnimatePresence, motion } from 'motion/react';
import { toast, ToastContainer } from 'react-toastify';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, User, Loader2, Tent } from 'lucide-react';
import { ApiError } from '@/api/client';
import { CampScene, ScratchTicket } from '@/components/visuals/CampVisuals';
import 'react-toastify/dist/ReactToastify.css';

export default function AuthPage() {
  // `/login?mode=signup` ouvre directement l'onglet Inscription (CTA de l'accueil).
  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(searchParams.get('mode') !== 'signup');
  const emptyForm = { firstName: '', lastName: '', campName: '', email: '', password: '' };
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const switchMode = (login: boolean) => {
    if (isSubmitting || login === isLogin) return;
    setIsLogin(login);
    setForm(emptyForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return toast.error('Erreur interne : contexte d’authentification indisponible');

    const { firstName, lastName, campName, email, password } = form;
    if (!email || !password) return toast.warning('Courriel et mot de passe sont requis.');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
    if (!emailRegex.test(email)) return toast.warning('Adresse courriel invalide.');
    if (!isLogin && !firstName.trim()) return toast.warning('Le prénom est requis.');
    if (!isLogin && !lastName.trim()) return toast.warning('Le nom est requis.');
    if (password.length < 6) return toast.warning('Mot de passe trop court (min. 6 caractères).');

    setIsSubmitting(true);
    try {
      if (!isLogin) {
        await auth.signup({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          campName: campName.trim() || undefined,
          email,
          password,
        });
        toast.success('Compte créé.');
        navigate('/onboard', { replace: true });
      } else {
        await auth.login(email, password);
        toast.success('Connexion réussie.');
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        toast.error('Ce courriel est déjà utilisé.');
      } else if (err instanceof ApiError && err.status === 401) {
        toast.error('Courriel ou mot de passe incorrect.');
      } else {
        toast.error(err instanceof Error ? err.message : 'Erreur d’authentification.');
      }
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-[1.05fr_1fr]">
      {/* Panneau de veillée (ordi seulement) */}
      <aside className="relative hidden overflow-hidden bg-camp-night bg-stars text-camp-cream lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-14">
        <div>
          <p className="eyebrow !text-camp-sun">Échange de cadeaux anonyme</p>
          <h2 className="mt-5 max-w-md font-display text-[44px] font-medium leading-[1.04] tracking-tight">
            Le nom reste caché <em className="text-camp-sun">jusqu’au bout.</em>
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-camp-cream/70">
            Tirage secret, listes de souhaits, indices anonymes et rappels. Ta gang s’occupe juste des cadeaux.
          </p>
        </div>
        <div className="relative z-10 mt-10 flex justify-center pb-16">
          <ScratchTicket className="-rotate-3 shadow-lift" />
        </div>
        <CampScene tone="night" className="pointer-events-none absolute bottom-0 left-0 h-28 w-full" />
      </aside>

      <div className="flex items-start justify-center px-5 pb-16 pt-10 sm:items-center sm:pt-12">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[420px]"
      >
        <div className="mb-8">
          <p className="eyebrow">{isLogin ? 'Bon retour' : 'Bienvenue'}</p>
          <h1 className="mt-3 font-display text-[34px] font-medium leading-[1.08] tracking-tight text-camp-ink sm:text-[40px]">
            {isLogin ? 'Connecte-toi à ton échange.' : 'Crée ton compte en 30 secondes.'}
          </h1>
        </div>

        {/* Sélecteur connexion / inscription */}
        <div className="relative mb-7 grid grid-cols-2 gap-1 rounded-xl border border-camp-ink/10 bg-camp-sand/60 p-1">
          {[
            { login: true, label: 'Connexion' },
            { login: false, label: 'Inscription' },
          ].map(({ login, label }) => {
            const active = login === isLogin;
            return (
              <button
                key={label}
                type="button"
                onClick={() => switchMode(login)}
                className="relative z-10 rounded-lg py-2.5 text-sm font-semibold"
                disabled={isSubmitting}
              >
                {active && (
                  <motion.span
                    layoutId="auth-tab"
                    className="absolute inset-0 -z-10 rounded-lg bg-camp-paper shadow-[0_1px_2px_rgba(28,26,23,0.12)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className={active ? 'text-camp-ink' : 'text-camp-bark'}>{label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <AnimatePresence initial={false}>
            {!isLogin && (
              <motion.div
                key="identity"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="space-y-4 overflow-hidden"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="field-label">Prénom</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
                      <input
                        id="firstName"
                        type="text"
                        autoComplete="given-name"
                        className="field pl-11"
                        placeholder="Ton prénom"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="lastName" className="field-label">Nom</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
                      <input
                        id="lastName"
                        type="text"
                        autoComplete="family-name"
                        className="field pl-11"
                        placeholder="Ton nom"
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label htmlFor="campName" className="field-label">Nom de camp (optionnel)</label>
                  <div className="relative">
                    <Tent className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
                    <input
                      id="campName"
                      type="text"
                      autoComplete="nickname"
                      className="field pl-11"
                      placeholder="Ex : Castor"
                      value={form.campName}
                      onChange={(e) => setForm({ ...form, campName: e.target.value })}
                      disabled={isSubmitting}
                    />
                  </div>
                  <p className="mt-1 text-xs text-camp-bark/70">
                    S’il est renseigné, c’est lui qui sera affiché dans les parties.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label htmlFor="email" className="field-label">Courriel</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className="field pl-11"
                placeholder="exemple@courriel.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="field-label">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
              <input
                id="password"
                type="password"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                className="field pl-11"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary !mt-7 w-full !py-4" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {isLogin ? 'Connexion…' : 'Création…'}
              </>
            ) : isLogin ? (
              'Se connecter'
            ) : (
              'Créer mon compte'
            )}
          </button>

          {isLogin && (
            <p className="text-center">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-camp-bark underline decoration-camp-ink/20 underline-offset-4 hover:text-camp-ink"
              >
                Mot de passe oublié ?
              </Link>
            </p>
          )}
        </form>
      </motion.div>
      <ToastContainer position="top-center" autoClose={3500} theme="colored" />
      </div>
    </div>
  );
}
