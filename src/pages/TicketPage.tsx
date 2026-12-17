import { useContext, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Loader2, Ticket } from 'lucide-react';
import { useNavigate } from '@/i18n/navigation';
import { authApi } from '@/api/auth';
import { AuthContext } from '@/context/AuthContext';

/**
 * /billet/:token — billet du mode camp (code QR) ou lien perso d'un joueur sans compte.
 * Ouvre la session du jeune puis l'amène dans sa partie.
 */
export default function TicketPage() {
  const { t } = useTranslation('games', { keyPrefix: 'ticket' });
  const { token = '' } = useParams();
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const [error, setError] = useState<string | null>(null);
  // Un compte avec courriel est connecté : on demande avant de le remplacer par le billet.
  const [confirming, setConfirming] = useState(() => !!auth?.user && !auth.user.isGuest);
  const started = useRef(false);

  useEffect(() => {
    if (confirming || started.current) return;
    started.current = true;
    void (async () => {
      try {
        const res = await authApi.guestAccess(token);
        await auth?.refresh();
        navigate(res.code ? `/lobby/${res.code}` : '/dashboard', { replace: true });
      } catch (err) {
        setError(err instanceof Error ? err.message : t('invalid'));
      }
    })();
  }, [confirming, token, auth, navigate, t]);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-5 py-16 text-camp-ink">
      <div className="card-sign max-w-md p-8 text-center">
        <Ticket className="mx-auto mb-3 h-10 w-10 text-camp-ember" />
        {confirming ? (
          <>
            <h1 className="text-2xl">{t('switchTitle')}</h1>
            <p className="mt-2 text-sm text-camp-bark">{t('switchBody', { name: auth?.user?.firstName ?? auth?.user?.name })}</p>
            <div className="mt-6 flex flex-col gap-2">
              <button className="btn-primary" onClick={() => setConfirming(false)}>{t('switchYes')}</button>
              <button className="btn-ghost" onClick={() => navigate('/dashboard')}>{t('switchNo')}</button>
            </div>
          </>
        ) : error ? (
          <>
            <h1 className="text-2xl">{t('invalidTitle')}</h1>
            <p className="mt-2 text-sm text-camp-bark">{error}</p>
          </>
        ) : (
          <>
            <Loader2 className="mx-auto h-6 w-6 animate-spin text-camp-bark" />
            <p className="mt-3 text-sm text-camp-bark">{t('opening')}</p>
          </>
        )}
      </div>
    </div>
  );
}
