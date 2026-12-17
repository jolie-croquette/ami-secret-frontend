import React, { useContext, useEffect } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { useLocation } from 'react-router-dom';
import { Navigate } from '@/i18n/router';
import { stripLang } from '@/i18n/lang';
import { clearNext, peekNext, rememberNext } from '@/lib/next';

/**
 * `optional` : page ouverte sans compte (ex. rejoindre avec juste un prénom). Un compte
 * connecté suit quand même les règles habituelles (profil à compléter).
 */
export default function RequireAuth({ children, optional = false }: { children: React.ReactElement; optional?: boolean }) {
  const auth = useContext(AuthContext);
  const location = useLocation();
  const here = `${location.pathname}${location.search}`;
  const user = auth?.user;

  // Arrivé à destination (ex. lien d'invitation) : on oublie la page mémorisée.
  useEffect(() => {
    if (user?.onBoarded && peekNext() === here) clearNext();
  }, [user?.onBoarded, here]);

  if (!user) {
    if (optional) return children;
    // On garde la page demandée (ex. /game/join?code=…) pour y revenir après la connexion.
    rememberNext(here);
    return <Navigate to="/login" replace />;
  }

  // Tant que le profil de préférences n'est pas complété, on force le wizard.
  if (!user.onBoarded && stripLang(location.pathname) !== '/onboard') {
    rememberNext(here);
    return <Navigate to="/onboard" replace />;
  }

  return children;
}
