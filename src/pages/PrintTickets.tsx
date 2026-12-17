import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import qrcode from 'qrcode-generator';
import { ArrowLeft, Loader2, Printer } from 'lucide-react';
import { useNavigate } from '@/i18n/navigation';
import { gamesApi } from '@/api/games';
import type { GameTickets } from '@/api/types';

/** Code QR en SVG (le texte encodé est le lien perso du jeune). */
function QrSvg({ text }: { text: string }) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  // La librairie ne produit que des formes et des nombres : pas de texte de l'utilisateur.
  return <div className="h-28 w-28 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: qr.createSvgTag({ scalable: true, margin: 0 }) }} />;
}

/**
 * /lobby/:code/billets — billets à imprimer pour le mode camp et classe.
 * Chaque billet a le prénom du jeune et un code QR qui ouvre sa partie.
 * En option (après le tirage), le nom pigé est écrit sur le billet, pour une
 * version papier à gratter (on le couvre d'un autocollant).
 */
export default function PrintTickets() {
  const { t } = useTranslation('lobby', { keyPrefix: 'tickets' });
  const { code = '' } = useParams();
  const navigate = useNavigate();
  const [gameId, setGameId] = useState<string | null>(null);
  const [drawn, setDrawn] = useState(false);
  const [withTargets, setWithTargets] = useState(false);
  const [data, setData] = useState<GameTickets | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    gamesApi
      .byCode(code)
      .then((g) => {
        if (!g.isAdmin) {
          navigate(`/lobby/${code}`, { replace: true });
          return;
        }
        setGameId(g._id);
        setDrawn(g.status !== 'lobby');
      })
      .catch((err) => setError(err instanceof Error ? err.message : t('error')));
  }, [code, navigate, t]);

  useEffect(() => {
    if (!gameId) return;
    gamesApi
      .tickets(gameId, withTargets)
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : t('error')));
  }, [gameId, withTargets, t]);

  if (error) return <p className="p-10 text-center text-camp-bark">{error}</p>;
  if (!data) return <div className="flex justify-center p-16"><Loader2 className="h-6 w-6 animate-spin text-camp-bark" /></div>;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 print:max-w-none print:p-0">
      <div className="mb-6 space-y-3 print:hidden">
        <button onClick={() => navigate(`/lobby/${code}/admin`)} className="btn-ghost !px-3 !py-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" /> {t('back')}
        </button>
        <h1 className="text-3xl">{t('title', { name: data.gameName })}</h1>
        <p className="text-sm text-camp-bark">{t('intro')}</p>
        {drawn ? (
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1 h-4 w-4 accent-camp-pine" checked={withTargets} onChange={(e) => setWithTargets(e.target.checked)} />
            <span>
              <span className="font-semibold">{t('withTargets')}</span>
              <span className="block text-xs text-camp-bark">{t('withTargetsHelp')}</span>
            </span>
          </label>
        ) : (
          <p className="text-xs text-camp-bark">{t('beforeDraw')}</p>
        )}
        <button onClick={() => window.print()} className="btn-primary" disabled={data.tickets.length === 0}>
          <Printer className="h-5 w-5" /> {t('print', { count: data.tickets.length })}
        </button>
        {data.tickets.length === 0 && <p className="text-sm text-camp-bark">{t('empty')}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-0">
        {data.tickets.map((tk) => (
          <article
            key={tk.userId}
            data-testid="ticket"
            className="flex break-inside-avoid items-center gap-4 rounded-md border-2 border-dashed border-camp-ink/30 bg-white p-4 print:rounded-none"
          >
            <QrSvg text={tk.link} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-camp-ember">Kidonne · {data.gameName}</p>
              <p className="mt-1 truncate text-2xl font-semibold text-camp-ink">{tk.name}</p>
              <p className="mt-1 text-xs text-camp-bark">{t('scan')}</p>
              {withTargets && (
                <p className="mt-2 rounded bg-camp-sand px-2 py-1.5 text-sm">
                  {t('youPicked')} <span className="font-semibold">{tk.target ?? '—'}</span>
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
