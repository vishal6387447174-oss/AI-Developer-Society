import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#080B16',
          900: '#0B1020',
          800: '#11182B',
          700: '#18223D',
          600: '#243256',
        },
        electric: {
          DEFAULT: 'rgb(var(--color-accent-primary) / <alpha-value>)',
          500: '#3B82F6',
          400: '#60A5FA',
          600: '#2563EB',
        },
        neon: {
          DEFAULT: 'rgb(var(--color-accent-secondary) / <alpha-value>)',
          400: '#22D3EE',
          500: '#06B6D4',
        },
        violet: {
          DEFAULT: 'rgb(var(--color-accent-tertiary) / <alpha-value>)',
          500: '#8B5CF6',
          400: '#A78BFA',
        },
        muted: '#94A3B8',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        glow: '0 0 32px -8px rgba(59, 130, 246, 0.35)',
        'glow-cyan': '0 0 32px -8px rgba(34, 211, 238, 0.35)',
        glass: '0 8px 32px rgba(2, 6, 23, 0.45)',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
