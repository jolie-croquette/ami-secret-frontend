import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { KeyRound, Link2, Loader2 } from 'lucide-react';
import { authApi } from '@/api/auth';
import { AuthContext } from '@/context/AuthContext';

/**
 * Pour un joueur sans compte : retrouver son lien perso, ou garder son accès
 * en ajoutant un courriel et un mot de passe (rien n'est perdu).
 */
export default function GuestAccessCard() {
  const { t } = useTranslation('lobby', { keyPrefix: 'guestAccess' });
  const auth = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  if (!auth?.user?.isGuest) return null;

  const copyLink = async () => {
    try {
      const { accessLink } = await authApi.guestLink();
      await navigator.clipboard.writeText(accessLink);
      toast.success(t('copied'));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('error'));
    }
  };

  const claim = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await authApi.claim(email.trim(), password);
      await auth.refresh();
      toast.success(t('saved'));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('error'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card-sign p-5" data-testid="guest-access">
      <p className="text-sm text-camp-ink">{t('body')}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={copyLink} className="btn-ghost !px-3 !py-2 text-sm">
          <Link2 className="h-4 w-4" /> {t('copyLink')}
        </button>
        {!open && (
          <button type="button" onClick={() => setOpen(true)} className="btn-ember !px-3 !py-2 text-sm">
            <KeyRound className="h-4 w-4" /> {t('keep')}
          </button>
        )}
      </div>
      {open && (
        <form onSubmit={claim} className="mt-4 space-y-3">
          <div>
            <label htmlFor="claim-email" className="field-label">{t('email')}</label>
            <input id="claim-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
          </div>
          <div>
            <label htmlFor="claim-password" className="field-label">{t('password')}</label>
            <input id="claim-password" type="password" required minLength={6} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="field" />
          </div>
          <button type="submit" disabled={busy} className="btn-primary w-full">
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : t('submit')}
          </button>
        </form>
      )}
    </div>
  );
}
