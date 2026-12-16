import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { toast, ToastContainer } from 'react-toastify';
import { Plus, LogIn, Loader2, LogOut, ArrowUpRight, Repeat } from 'lucide-react';
import { gamesApi } from '@/api/games';
import { ApiError } from '@/api/client';
import type { GameSummary, GameStatus } from '@/api/types';
import { Tent } from '@/components/visuals/CampVisuals';
import 'react-toastify/dist/ReactToastify.css';

const STATUS_META: Record<GameStatus, { label: string; classes: string; dot: string }> = {
  lobby: { label: 'En attente', classes: 'bg-camp-sun/20 text-camp-bark', dot: 'bg-camp-sun' },
  drawn: { label: 'Tirage fait', classes: 'bg-camp-ember/12 text-camp-ember-dark', dot: 'bg-camp-ember' },
  revealed: { label: 'Révélé', classes: 'bg-camp-pine/10 text-camp-pine', dot: 'bg-camp-pine' },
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
            <p className="eyebrow">Mes parties</p>
            <h1 className="mt-3 font-display text-[40px] font-medium leading-[1.02] tracking-tight sm:text-[52px]">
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
            <Tent className="w-20" />
            <p className="mt-2 font-display text-2xl font-medium">Aucune partie pour l’instant</p>
            <p className="text-[15px] text-camp-bark">Crée ta première partie ou entre le code qu’un ami t’a envoyé.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game, i) => {
              const status = STATUS_META[game.status] ?? STATUS_META.lobby;
              const isAdmin = !!user && game.adminIds.includes(user.id);
              const preset = game.preset ? PRESET_LABEL[game.preset] : undefined;
              const href = isAdmin ? `/lobby/${game.code}/admin` : `/lobby/${game.code}`;
              return (
                <motion.div
                  key={game._id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  onClick={() => navigate(href)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') navigate(href);
                  }}
                  tabIndex={0}
                  className="ticket group flex cursor-pointer flex-col text-left shadow-badge transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-camp-pine/20"
                  role="link"
                  aria-label={`Ouvrir ${game.name}`}
                >
                  <div className="flex-1 px-5 pb-5 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className={`badge-merit ${status.classes}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                        {status.label}
                      </span>
                      <ArrowUpRight className="h-[18px] w-[18px] text-camp-bark/50 transition group-hover:text-camp-ember" />
                    </div>
                    <h2 className="mt-5 line-clamp-2 font-display text-[24px] font-semibold leading-tight">{game.name}</h2>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[13.5px] text-camp-bark">
                      {game.recurring && <Repeat className="h-3.5 w-3.5" />}
                      {preset ?? (game.numberOfWeeks > 1 ? `${game.numberOfWeeks} semaines` : 'Un échange')}
                      {isAdmin && <span className="text-camp-bark/50">· Tu organises</span>}
                    </p>
                  </div>
                  <div className="perforation mx-4" />
                  <div className="flex items-center justify-between px-5 py-3.5">
                    <span className="font-mono text-[13px] font-medium tracking-[0.2em] text-camp-ink">{game.code}</span>
                    {!isAdmin ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          void leaveGame(game._id);
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-camp-bark transition hover:bg-camp-berry/10 hover:text-camp-berry"
                      >
                        <LogOut className="h-3.5 w-3.5" /> Quitter
                      </button>
                    ) : (
                      <span className="font-mono text-[10.5px] uppercase tracking-eyebrow text-camp-bark/60">
                        {game.numberOfWeeks > 1 ? `${game.numberOfWeeks} sem.` : '1 cadeau'}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
      <ToastContainer position="top-center" autoClose={3500} theme="colored" />
    </div>
  );
}
