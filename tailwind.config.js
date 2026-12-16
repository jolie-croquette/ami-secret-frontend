/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces Variable"', 'Fraunces', 'ui-serif', 'Georgia', 'serif'],
        hand: ['"Fraunces Variable"', 'Fraunces', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Figtree Variable"', 'Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Figtree Variable"', 'Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        // ── Palette « Veillée » : papier, forêt de nuit, braise ──
        camp: {
          pine: '#234237',
          'pine-dark': '#142a23',
          'pine-light': '#31594b',
          night: '#0f1f1a',
          moss: '#8aa68e',
          cream: '#f3ede1',
          paper: '#fbf8f2',
          sand: '#e9e0ce',
          'sand-dark': '#d9ccb2',
          ember: '#dd5a2a',
          'ember-dark': '#b8441a',
          lake: '#2e6782',
          'lake-dark': '#214e63',
          bark: '#5b4e40',
          sun: '#e9ae3b',
          berry: '#a1323f',
          ink: '#1c1a17',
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
        black: '620',
      },
      letterSpacing: {
        eyebrow: '0.14em',
      },
      borderRadius: {
        '3xl': '1.25rem',
        '2xl': '0.95rem',
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        badge: '0 1px 0 rgba(28, 26, 23, 0.04), 0 18px 40px -28px rgba(28, 26, 23, 0.45)',
        sign: 'inset 0 -2px 0 rgba(0, 0, 0, 0.22), 0 10px 22px -14px rgba(20, 42, 35, 0.7)',
        'sign-sm': 'inset 0 -1px 0 rgba(0, 0, 0, 0.2)',
        lift: '0 1px 0 rgba(28, 26, 23, 0.05), 0 30px 60px -30px rgba(15, 31, 26, 0.55)',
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
