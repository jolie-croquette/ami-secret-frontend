import { useContext, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useNavigate } from '@/i18n/navigation';
import { toast, ToastContainer } from 'react-toastify';
import { KeyRound, Loader2, ArrowLeft, User as UserIcon, Copy, Check } from 'lucide-react';
import { gamesApi } from '@/api/games';
import { ApiError } from '@/api/client';
import { AuthContext } from '@/context/AuthContext';
import { useLang } from '@/i18n/navigation';
import { rememberNext } from '@/lib/next';
import 'react-toastify/dist/ReactToastify.css';

const formatCode = (v: string) => v.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase();

export default function JoinGamePage() {
  const { t } = useTranslation('games', { keyPrefix: 'join' });
  const navigate = useNavigate();
  const [search] = useSearchParams();
  // Le code peut venir de ?code=ABC123 (liens d'invitation) ou de /game/join/ABC123.
  const { code: codeParam } = useParams<{ code?: string }>();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const auth = useContext(AuthContext);
  const lang = useLang();
  // Sans compte : on rejoint avec juste un prénom.
  const isGuestMode = !auth?.user;
  const [firstName, setFirstName] = useState('');
  const [accessLink, setAccessLink] = useState<string | null>(null);
  const [joinedCode, setJoinedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const goLogin = () => {
    rememberNext(`${window.location.pathname}${window.location.search}`);
    navigate('/login');
  };

  const copyLink = async () => {
    if (!accessLink) return;
    try {
      await navigator.clipboard.writeText(accessLink);
      setCopied(true);
    } catch {
      /* le lien reste visible pour un copier-coller à la main */
    }
  };

  useEffect(() => {
    const c = search.get('code') ?? codeParam;
    if (c) setCode(formatCode(c));
  }, [search, codeParam]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = formatCode(code);
    if (cleaned.length < 4) {
      toast.error(t('tooShort'));
      return;
    }

    if (isGuestMode) {
      const name = firstName.trim();
      if (!name) {
        toast.error(t('firstNameRequired'));
        return;
      }
      setLoading(true);
      try {
        const res = await gamesApi.guestJoin(cleaned, name, lang);
        setAccessLink(res.accessLink);
        setJoinedCode(cleaned);
        // La session est ouverte : le compte invité devient l'utilisateur courant.
        await auth?.refresh();
      } catch (err) {
        if (err instanceof ApiError && err.status === 404) toast.error(t('notFound'));
        else toast.error(err instanceof Error ? err.message : t('error'));
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    try {
      await gamesApi.join(cleaned);
      toast.success(t('joined'));
      navigate(`/lobby/${cleaned}`);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        toast.info(t('alreadyIn'));
        navigate(`/lobby/${cleaned}`);
        return;
      }
      if (err instanceof ApiError && err.status === 404) {
        toast.error(t('notFound'));
      } else {
        toast.error(err instanceof Error ? err.message : t('error'));
      }
      setLoading(false);
    }
  };

  // Joueur sans compte : on montre son lien perso avant d'entrer dans la partie.
  if (accessLink && joinedCode) {
    return (
      <div className="min-h-[calc(100vh-4rem)] px-5 pb-20 pt-12 text-camp-ink sm:pt-20">
        <div className="mx-auto max-w-md">
          <h1 className="text-[36px] leading-[1.02] sm:text-[44px]">{t('guest.inTitle')}</h1>
          <p className="mb-8 mt-3 text-[15px] text-camp-bark">{t('guest.inBody')}</p>
          <div className="card-sign space-y-4 p-6 sm:p-8">
            <label htmlFor="access-link" className="field-label">{t('guest.linkLabel')}</label>
            <input id="access-link" readOnly value={accessLink} className="field font-mono text-xs" onFocus={(e) => e.target.select()} />
            <button type="button" onClick={copyLink} className="btn-ghost w-full">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t('guest.copied') : t('guest.copy')}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/lobby/${joinedCode}`)}
              className="btn-primary w-full"
            >
              {t('guest.continue')}
            </button>
            <p className="text-xs text-camp-bark">{t('guest.keepHint')}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] px-5 pb-20 pt-12 text-camp-ink sm:pt-20">
      <div className="mx-auto max-w-md">
        <h1 className="text-[36px] leading-[1.02] sm:text-[44px]">
          {t('title')}
        </h1>
        <p className="mb-8 mt-3 text-[15px] text-camp-bark">{t('subtitle')}</p>
        <div className="card-sign p-6 sm:p-8">

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label htmlFor="code" className="field-label">{t('code')}</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/40" />
                <input
                  id="code"
                  type="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  value={code}
                  onChange={(e) => setCode(formatCode(e.target.value))}
                  onPaste={(e) => {
                    e.preventDefault();
                    setCode(formatCode(e.clipboardData.getData('text')));
                  }}
                  placeholder="ABC123"
                  className="field h-16 pl-12 text-center font-mono text-[26px] font-medium uppercase tracking-[0.35em]"
                />
              </div>
            </div>

            {isGuestMode && (
              <div>
                <label htmlFor="guestFirstName" className="field-label">{t('guest.firstName')}</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-camp-bark/40" />
                  <input
                    id="guestFirstName"
                    type="text"
                    autoComplete="given-name"
                    maxLength={40}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={t('guest.firstNamePlaceholder')}
                    className="field pl-12"
                  />
                </div>
                <p className="mt-1.5 text-xs text-camp-bark">{t('guest.noAccountNeeded')}</p>
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <button type="button" onClick={() => navigate(-1)} className="btn-ghost">
                <ArrowLeft className="h-4 w-4" /> {t('back')}
              </button>
              <button type="submit" disabled={loading} className="btn-primary flex-1">
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : t('submit')}
              </button>
            </div>
          </form>

          <div className="mt-7 border-t border-camp-ink/10" />
          {isGuestMode ? (
            <p className="mt-5 text-center text-sm text-camp-bark">
              {t('guest.haveAccount')}{' '}
              <button
                type="button"
                onClick={goLogin}
                className="font-semibold text-camp-ink underline decoration-camp-ember underline-offset-4"
              >
                {t('guest.login')}
              </button>
            </p>
          ) : (
          <p className="mt-5 text-center text-sm text-camp-bark">
            {t('noCode')}{' '}
            <button
              onClick={() => navigate('/game/create')}
              className="font-semibold text-camp-ink underline decoration-camp-ember underline-offset-4"
            >
              {t('createInstead')}
            </button>
          </p>
          )}
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3500} theme="colored" />
    </div>
  );
}
