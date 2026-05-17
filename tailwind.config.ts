import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0057B8',
          cyan: '#00A3E0',
          light: '#D9F4FF',
          bg: '#F5F7FA',
          text: '#1F2937',
          border: '#E5E7EB',
        },
      },
      boxShadow: {
        soft: '0 12px 40px rgba(15, 23, 42, 0.08)',
        glow: '0 0 0 1px rgba(0, 163, 224, 0.16), 0 24px 80px rgba(0, 87, 184, 0.12)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top left, rgba(0,163,224,0.18), transparent 34%), radial-gradient(circle at top right, rgba(0,87,184,0.14), transparent 28%), linear-gradient(180deg, rgba(255,255,255,1), rgba(245,247,250,1))',
        'grid-soft': 'linear-gradient(rgba(229,231,235,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(229,231,235,0.7) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-soft': '36px 36px',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;