import React, { useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { Navigate } from 'react-router-dom';
import { peekNext } from '@/lib/next';

export default function RequireNoAuth({ children }: { children: React.ReactElement }) {
  const auth = useContext(AuthContext);

  if (auth?.user) {
    // Déjà connecté : on file vers la page demandée (lien d'invitation) s'il y en a une.
    return <Navigate to={auth.user.onBoarded ? peekNext() ?? '/dashboard' : '/onboard'} replace />;
  }

  return children;
}
