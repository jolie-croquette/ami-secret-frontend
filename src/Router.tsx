// router.tsx
import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Link, Navigate } from '@/i18n/router';
import { lazy } from 'react';
import { Suspense, type ReactNode, type ReactElement } from 'react';
import Layout from '@/pages/layout/Layout';
import RequireAuth from '@/components/RequireAuth';
import RequireNoAuth from '@/components/RequireNoAuth';
import RequireAdmin from '@/components/RequireAdmin';
import { CampLoader } from '@/components/CampLoader';
import PlayerLobby from './pages/PlayerLobby';
import PlayerProfilePage from './pages/Profile';

// Lazy load
const LandingPage = lazy(() => import('@/pages/LandingPage'));
const AuthPage = lazy(() => import('@/pages/AuthPage'));
const PreferencesPage = lazy(() => import('@/pages/PreferencesPage'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const CreateGame = lazy(() => import('@/pages/createGame'));
const LobbyAdminPage = lazy(() => import('@/pages/LobbyAdminPage'));
const JoinGamePage = lazy(() => import('@/pages/JoinGame'));
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/ResetPassword'));
const AdminLayout = lazy(() => import('@/pages/admin/AdminLayout'));
const AdminOverview = lazy(() => import('@/pages/admin/AdminOverview'));
const AdminUsers = lazy(() => import('@/pages/admin/AdminUsers'));
const AdminUserDetail = lazy(() => import('@/pages/admin/AdminUserDetail'));
const AdminGames = lazy(() => import('@/pages/admin/AdminGames'));
const AdminNotifications = lazy(() => import('@/pages/admin/AdminNotifications'));
const AdminPrivacyRequests = lazy(() => import('@/pages/admin/AdminPrivacyRequests'));

const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const TermsOfUse = lazy(() => import('@/pages/TermsOfUse'));
const NewName = lazy(() => import('@/pages/NewName'));
const TicketPage = lazy(() => import('@/pages/TicketPage'));
const PrintTickets = lazy(() => import('@/pages/PrintTickets'));
const ValentinePage = lazy(() => import('@/pages/ValentinePage'));
const SharePhoto = lazy(() => import('@/pages/SharePhoto'));

// Revue design v3 (temporaire) : trois directions d'accueil, hors du Layout.
const DesignIndex = lazy(() => import('@/pages/design/DesignIndex'));
const DirectionA = lazy(() => import('@/pages/design/DirectionA'));
const DirectionB = lazy(() => import('@/pages/design/DirectionB'));
const DirectionC = lazy(() => import('@/pages/design/DirectionC'));

const NotFound = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex items-center justify-center bg-camp-cream bg-topo text-center p-8">
      <div className="card-sign p-10 max-w-md">
        <h1 className="font-display text-4xl font-semibold text-camp-ink mb-2">{t('notFound.title')}</h1>
        <p className="text-camp-bark mb-6">{t('notFound.body')}</p>
        <Link to="/dashboard" className="btn-primary inline-flex">{t('notFound.cta')}</Link>
      </div>
    </div>
  );
};

const withSuspense = (el: ReactNode): ReactElement => (
  <Suspense fallback={<CampLoader />}>{el}</Suspense>
)

/**
 * Pages côté joueur, déclarées une seule fois puis montées deux fois :
 * à la racine (français) et sous `/en` (anglais).
 */
const appRoutes: RouteObject[] = [
  // page d'accueil publique (promotion de l'app)
  {
    index: true,
    element: withSuspense(<LandingPage />),
  },

  // connexion / inscription
  {
    path: 'login',
    element: withSuspense(
      <RequireNoAuth>
        <AuthPage />
      </RequireNoAuth>
    )
  },

  {
    path: 'profile',
    element: withSuspense(
      <RequireAuth>
        <PlayerProfilePage />
      </RequireAuth>
    )
  },

  // onboarding préférences
  {
    path: 'onboard',
    element: withSuspense(
      <RequireAuth>
        <PreferencesPage />
      </RequireAuth>
    ),
  },

  // dashboard
  {
    path: 'dashboard',
    element: withSuspense(
      <RequireAuth>
        <Dashboard />
      </RequireAuth>
    ),
  },

  // game
  {
    path: 'game/create',
    element: withSuspense(
      <RequireAuth>
        <CreateGame />
      </RequireAuth>
    ),
  },
  {
    // principal (emails): /game/join?code=ABC123
    path: 'game/join',
    element: withSuspense(
      <RequireAuth optional>
        <JoinGamePage />
      </RequireAuth>
    ),
  },
  {
    // alias: /game/join/ABC123
    path: 'game/join/:code',
    element: withSuspense(
      <RequireAuth optional>
        <JoinGamePage />
      </RequireAuth>
    ),
  },

  // lobby
  {
    path: 'lobby/:code/admin',
    element: withSuspense(
      <RequireAuth>
        <LobbyAdminPage />
      </RequireAuth>
    ),
  },

  {
    path: 'lobby/:code',
    element: withSuspense(
      <RequireAuth>
        <PlayerLobby />
      </RequireAuth>
    ),
  },

  // mot de passe (public)
  { path: 'forgot-password', element: withSuspense(<ForgotPassword />) },
  { path: 'reset-password', element: withSuspense(<ResetPassword />) },

  // pages légales (publiques)
  { path: 'privacy', element: withSuspense(<PrivacyPolicy />) },
  { path: 'terms', element: withSuspense(<TermsOfUse />) },

  // Billet ou lien perso d'un joueur sans compte (publique)
  { path: 'billet/:token', element: withSuspense(<TicketPage />) },

  // Billets à imprimer (mode camp et classe)
  {
    path: 'lobby/:code/billets',
    element: withSuspense(
      <RequireAuth>
        <PrintTickets />
      </RequireAuth>
    ),
  },

  // Occasion : Saint-Valentin au bureau (publique, pour Google)
  { path: 'saint-valentin', element: withSuspense(<ValentinePage />) },

  // Ami Secret devient Kidonne (publique)
  { path: 'nouveau-nom', element: withSuspense(<NewName />) },

  // PWA share target
  {
    path: 'share-photo',
    element: withSuspense(
      <RequireAuth>
        <SharePhoto />
      </RequireAuth>
    ),
  },

  // redirects utiles
  { path: 'home', element: <Navigate to="/dashboard" replace /> },

  // 404
  { path: '*', element: <NotFound /> },
];

export const router = createBrowserRouter([
  // Revue design v3 (temporaire, non indexée : servie par app.html)
  { path: '/design', element: withSuspense(<DesignIndex />) },
  { path: '/design/a', element: withSuspense(<DirectionA />) },
  { path: '/design/b', element: withSuspense(<DirectionB />) },
  { path: '/design/c', element: withSuspense(<DirectionC />) },
  {
    // Un SEUL Layout pour toute l'app
    element: <Layout />,
    children: [
      { path: '/', children: appRoutes },
      { path: '/en', children: appRoutes },

      // espace administrateur
      {
        path: '/admin',
        element: withSuspense(
          <RequireAuth>
            <RequireAdmin>
              <AdminLayout />
            </RequireAdmin>
          </RequireAuth>
        ),
        children: [
          { index: true, element: withSuspense(<AdminOverview />) },
          { path: 'users', element: withSuspense(<AdminUsers />) },
          { path: 'users/:id', element: withSuspense(<AdminUserDetail />) },
          { path: 'games', element: withSuspense(<AdminGames />) },
          { path: 'notifications', element: withSuspense(<AdminNotifications />) },
          { path: 'privacy-requests', element: withSuspense(<AdminPrivacyRequests />) },
        ],
      },

    ],
  },
]);
