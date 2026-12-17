import './i18n'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { MotionConfig } from 'motion/react'
import { AuthProvider } from './context/AuthContext'
import { ErrorBoundary } from './components/ErrorBoundary'
import InstallPrompt from './components/InstallPrompt'
import { router }  from './Router'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/reenie-beanie'
import '@fontsource-variable/jetbrains-mono'
import './index.css'

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {
    /* pas bloquant : le push restera simplement indisponible */
  })
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <RouterProvider router={router}/>
        <Analytics />
        <SpeedInsights />
        <InstallPrompt />
      </AuthProvider>
    </MotionConfig>
  </ErrorBoundary>
)
