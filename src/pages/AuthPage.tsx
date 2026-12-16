import { useState, useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { AnimatePresence, motion } from 'motion/react';
import { toast, ToastContainer } from 'react-toastify';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Link } from '@/i18n/router';
import { useNavigate, useLang } from '@/i18n/navigation';
import { peekNext } from '@/lib/next';
import { Mail, Lock, User, Loader2, Tent } from 'lucide-react';
import { ApiError } from '@/api/client';
import { PaperSlip } from '@/components/visuals/CampVisuals';
import 'react-toastify/dist/ReactToastify.css';

export default function AuthPage() {
  const { t } = useTranslation('auth');
  const lang = useLang();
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
    if (!auth) return toast.error(t('toasts.noContext'));

    const { firstName, lastName, campName, email, password } = form;
    if (!email || !password) return toast.warning(t('toasts.required'));

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
    if (!emailRegex.test(email)) return toast.warning(t('toasts.invalidEmail'));
    if (!isLogin && !firstName.trim()) return toast.warning(t('toasts.firstNameRequired'));
    if (!isLogin && !lastName.trim()) return toast.warning(t('toasts.lastNameRequired'));
    if (password.length < 6) return toast.warning(t('toasts.passwordTooShort'));

    setIsSubmitting(true);
    try {
      if (!isLogin) {
        await auth.signup({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          campName: campName.trim() || undefined,
          email,
          password,
          locale: lang,
        });
        toast.success(t('toasts.created'));
        navigate('/onboard', { replace: true });
      } else {
        await auth.login(email, password);
        toast.success(t('toasts.loggedIn'));
        navigate(peekNext() ?? '/dashboard', { replace: true });
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        toast.error(t('toasts.emailTaken'));
      } else if (err instanceof ApiError && err.status === 401) {
        toast.error(t('toasts.badCredentials'));
      } else {
        toast.error(err instanceof Error ? err.message : t('toasts.authError'));
      }
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-[1.05fr_1fr]">
      {/* Panneau de la pige (ordi seulement) */}
      <aside className="relative hidden overflow-hidden bg-camp-ember text-white lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-14">
        <div>
          <h2 className="wide max-w-md text-[46px] leading-[1]">
            {t('aside.title')}
          </h2>
          <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-white/85">
            {t('aside.body')}
          </p>
        </div>
        <div className="relative mt-10 flex justify-center">
          <PaperSlip
            className="-rotate-3"
            name="Mathieu"
            likes={t('aside.slipLikes')}
            avoid={t('aside.slipAvoid')}
            budget={t('aside.slipBudget')}
          />
        </div>
      </aside>

      <div className="flex items-start justify-center px-5 pb-16 pt-10 sm:items-center sm:pt-12">
      <div className="w-full max-w-[420px]">
        <div className="mb-8">
          <h1 className="text-[32px] leading-[1.05] text-camp-ink sm:text-[38px]">
            {isLogin ? t('heading.login') : t('heading.signup')}
          </h1>
        </div>

        {/* Sélecteur connexion / inscription */}
        <div className="relative mb-7 grid grid-cols-2 gap-1 rounded-xl border border-camp-ink/10 bg-camp-sand/60 p-1">
          {[
            { login: true, label: t('tabs.login') },
            { login: false, label: t('tabs.signup') },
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
                    <label htmlFor="firstName" className="field-label">{t('fields.firstName')}</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
                      <input
                        id="firstName"
                        type="text"
                        autoComplete="given-name"
                        className="field pl-11"
                        placeholder={t('fields.firstNamePlaceholder')}
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="lastName" className="field-label">{t('fields.lastName')}</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
                      <input
                        id="lastName"
                        type="text"
                        autoComplete="family-name"
                        className="field pl-11"
                        placeholder={t('fields.lastNamePlaceholder')}
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label htmlFor="campName" className="field-label">{t('fields.campName')}</label>
                  <div className="relative">
                    <Tent className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
                    <input
                      id="campName"
                      type="text"
                      autoComplete="nickname"
                      className="field pl-11"
                      placeholder={t('fields.campNamePlaceholder')}
                      value={form.campName}
                      onChange={(e) => setForm({ ...form, campName: e.target.value })}
                      disabled={isSubmitting}
                    />
                  </div>
                  <p className="mt-1 text-xs text-camp-bark/70">
                    {t('fields.campNameHint')}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label htmlFor="email" className="field-label">{t('fields.email')}</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-camp-bark/50" />
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className="field pl-11"
                placeholder={t('fields.emailPlaceholder')}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="field-label">{t('fields.password')}</label>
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
                {isLogin ? t('submit.loggingIn') : t('submit.signingUp')}
              </>
            ) : isLogin ? (
              t('submit.login')
            ) : (
              t('submit.signup')
            )}
          </button>

          {isLogin && (
            <p className="text-center">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-camp-bark underline decoration-camp-ink/20 underline-offset-4 hover:text-camp-ink"
              >
                {t('forgotLink')}

              </Link>
            </p>
          )}
        </form>
      </div>
      <ToastContainer position="top-center" autoClose={3500} theme="colored" />
      </div>
    </div>
  );
}
