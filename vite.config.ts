import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import seoPrerender from './seo/prerender'
import { normalizeSiteUrl } from './src/seo/pages'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, 'VITE_')
  const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL ?? env.VITE_SITE_URL)

  return {
    base: '/',
    build: {
      rollupOptions: {
        // Deux points d'entrée : même app, mais <head> (SEO, aperçus de partage)
        // en français à la racine et en anglais sous /en.
        input: { main: 'index.html', en: 'index.en.html' },
      },
      assetsDir: 'assets',
    },
    // Pages publiques pré-rendues, sitemap.xml et robots.txt (voir seo/prerender.ts).
    plugins: [react(), seoPrerender(siteUrl, path.resolve(__dirname, 'vercel.json'))],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  }
})
