/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Archivo partout (largeur variable pour les titres), écriture au stylo pour les noms pigés.
        display: ['"Archivo Variable"', 'Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Archivo Variable"', 'Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Archivo Variable"', 'Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        hand: ['"Reenie Beanie"', 'cursive'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        // ── Palette « La pige » : papier blanc, encre, tuque rouge, ruban jaune ──
        // (noms de classes camp-* gardés pour ne pas toucher toutes les pages)
        camp: {
          pine: '#17191d',
          'pine-dark': '#0e0f12',
          'pine-light': '#3b3f46',
          night: '#121418',
          moss: '#9aa09b',
          cream: '#f2f3f1',
          paper: '#ffffff',
          sand: '#e6e8e4',
          'sand-dark': '#d3d6d1',
          ember: '#d4202c',
          'ember-dark': '#a8131e',
          lake: '#2541b2',
          'lake-dark': '#1a2f85',
          bark: '#575b62',
          sun: '#f6c624',
          berry: '#a3122a',
          ink: '#17191d',
        },
        // ── Tokens sémantiques (conservés pour compat shadcn) ───
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      fontWeight: {
        // Les titres en font-black passent à un demi-gras éditorial.
        black: '800',
      },
      letterSpacing: {
        eyebrow: '0.02em',
      },
      borderRadius: {
        '3xl': '0.75rem',
        '2xl': '0.5rem',
        xl: '0.375rem',
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        badge: '0 1px 0 rgba(23, 25, 29, 0.06)',
        sign: 'none',
        'sign-sm': 'none',
        lift: '0 2px 0 rgba(23, 25, 29, 0.9)',
        slip: '0 1px 1px rgba(23, 25, 29, 0.08), 0 6px 14px -8px rgba(23, 25, 29, 0.35)',
      },
      keyframes: {
        sway: {
          '0%, 100%': { transform: 'rotate(-2.5deg)' },
          '50%': { transform: 'rotate(2.5deg)' },
        },
        flicker: {
          '0%, 100%': { transform: 'scaleY(1) translateY(0)', opacity: '1' },
          '50%': { transform: 'scaleY(1.08) translateY(-2px)', opacity: '0.9' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'stamp-in': {
          '0%': { opacity: '0', transform: 'scale(1.4) rotate(-8deg)' },
          '60%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(-3deg)' },
        },
      },
      animation: {
        sway: 'sway 4s ease-in-out infinite',
        flicker: 'flicker 1.6s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'rise-in': 'rise-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'stamp-in': 'stamp-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
