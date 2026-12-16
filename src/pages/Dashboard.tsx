import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { Plus, LogIn, Loader2, LogOut, Repeat } from 'lucide-react';
import { gamesApi } from '@/api/games';
import { ApiError } from '@/api/client';
import type { GameSummary, GameStatus } from '@/api/types';
import { FoldedSlip } from '@/components/visuals/CampVisuals';
import 'react-toastify/dist/ReactToastify.css';

const STATUS_META: Record<GameStatus, { label: string; classes: string }> = {
  lobby: { label: 'Tirage pas encore fait', classes: 'text-camp-bark' },
  drawn: { label: 'Tirage fait', classes: 'text-camp-ember-dark' },
  revealed: { label: 'Noms révélés', classes: 'text-camp-bark' },
};

const PRESET_LABEL: Record<string, string> = {
  'noel-famille': 'Noël en famille',
  'camp-7-semaines': 'Camp 7 semaines',
  'party-bureau': 'Party de bureau',
  'groupe-mensuel': 'Groupe permanent',
  custom: 'Personnalisée',
};

function firstName(name?: string) {
  return (name ?? '').trim().split(/\s+/)[0] ?? '';
}

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext) ?? ({} as never);
  const [games, setGames] = useState<GameSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await gamesApi.myGames();
        if (active) setGames(data);
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
          logout?.();
          navigate('/', { replace: true });
          return;
        }
        if (active) setError(err instanceof Error ? err.message : 'Erreur inconnue');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [user, logout, navigate]);

  const leaveGame = async (gameId: string) => {
    if (!window.confirm('Quitter cette partie ?')) return;
    try {
      await gamesApi.leave(gameId);
      setGames((prev) => prev.filter((g) => g._id !== gameId));
      toast.success('Tu as quitté la partie.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erreur lors de la sortie.');
    }
  };

  return (
    <div className="min-h-screen px-5 pb-24 pt-10 text-camp-ink sm:px-6 sm:pt-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 border-b border-camp-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-[38px] leading-[1.02] sm:text-[48px]">
              Salut {firstName(user?.name)}.
            </h1>
            <p className="mt-2 text-[15px] text-camp-bark">
              {games.length > 0
                ? `${games.length} partie${games.length > 1 ? 's' : ''} en cours. Qui as-tu pigé cette fois ?`
                : 'Prêt pour un premier échange ?'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <button onClick={() => navigate('/game/join')} className="btn-ghost">
              <LogIn className="h-[18px] w-[18px]" /> Rejoindre
            </button>
            <button onClick={() => navigate('/game/create')} className="btn-primary">
              <Plus className="h-[18px] w-[18px]" /> <span className="whitespace-nowrap"><span className="sm:hidden">Créer</span><span className="hidden sm:inline">Créer une partie</span></span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-camp-bark" />
          </div>
        ) : error ? (
          <p className="py-10 text-center font-semibold text-camp-berry">{error}</p>
        ) : games.length === 0 ? (
          <div className="mx-auto flex max-w-sm flex-col items-center gap-3 py-20 text-center">
            <FoldedSlip className="w-20" />
            <p className="mt-2 text-2xl font-semibold">Aucune partie pour l’instant</p>
            <p className="text-[15px] text-camp-bark">Crée ta première partie ou entre le code qu’un ami t’a envoyé.</p>
          </div>
        ) : (
          <ul className="mt-8 divide-y divide-camp-ink/10 overflow-hidden rounded-lg border border-camp-ink/10 bg-white">
            {games.map((game) => {
              const status = STATUS_META[game.status] ?? STATUS_META.lobby;
              const isAdmin = !!user && game.adminIds.includes(user.id);
              const preset = game.preset ? PRESET_LABEL[game.preset] : undefined;
              const href = isAdmin ? `/lobby/${game.code}/admin` : `/lobby/${game.code}`;
              return (
                <li
                  key={game._id}
                  onClick={() => navigate(href)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') navigate(href);
                  }}
                  tabIndex={0}
                  className="flex cursor-pointer flex-col gap-3 px-5 py-4 hover:bg-camp-cream focus:outline-none focus-visible:bg-camp-cream sm:flex-row sm:items-center sm:gap-6"
                  role="link"
                  aria-label={`Ouvrir ${game.name}`}
                >
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-[19px] font-semibold leading-tight">{game.name}</h2>
                    <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[14px] text-camp-bark">
                      {game.recurring && <Repeat className="h-3.5 w-3.5" />}
                      <span>
                        {preset ?? (game.numberOfWeeks > 1 ? `${game.numberOfWeeks} semaines` : 'Un échange')}
                        {isAdmin ? ', tu organises' : ''}
                      </span>
                    </p>
                    <p className={`mt-0.5 text-[14px] font-semibold ${status.classes}`}>{status.label}</p>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-mono text-[14px] font-medium tracking-[0.15em] text-camp-ink" title="Code de la partie">
                      {game.code}
                    </span>
                    {!isAdmin && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          void leaveGame(game._id);
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[13px] font-semibold text-camp-bark hover:bg-camp-berry/10 hover:text-camp-berry"
                      >
                        <LogOut className="h-3.5 w-3.5" /> Quitter
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <ToastContainer position="top-center" autoClose={3500} theme="colored" />
    </div>
  );
}
