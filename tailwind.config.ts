import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm stone palette — Untitled UI structure, interior warmth
        stone: {
          25:  '#FDFCFB',
          50:  '#FAF8F5',
          100: '#F4F0E8',
          200: '#E8DDD0',
          300: '#D6C8B6',
          400: '#B8A08A',
          500: '#967A62',
          600: '#7A6050',
          700: '#5C4840',
          800: '#3D3030',
          900: '#221C1A',
          950: '#110E0D',
        },
        // Brand — premium taupe / logo brown palette
        brand: {
          25:  '#FAF7F5',
          50:  '#F5F1EE',
          100: '#E6DAD4',
          200: '#D9CEC8',
          300: '#CDB9AF',
          400: '#B69D90',
          500: '#9E8276',
          600: '#695248',
          700: '#7A5F53',
          800: '#604A41',
          900: '#4E3D36',
          950: '#2A1F1B',
        },
        // UNTITLED UI grays — cool neutral for contrast
        gray: {
          25:  '#FCFCFD',
          50:  '#F9FAFB',
          100: '#F2F4F7',
          200: '#EAECF0',
          300: '#D0D5DD',
          400: '#98A2B3',
          500: '#667085',
          600: '#475467',
          700: '#344054',
          800: '#1D2939',
          900: '#101828',
          950: '#0C111D',
        },
        success: {
          500: '#12B76A',
          600: '#039855',
        },
        error: {
          500: '#F04438',
          600: '#D92D20',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'Poppins', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Untitled UI type scale
        'display-2xl': ['4.5rem', { lineHeight: '5.625rem', letterSpacing: '-0.02em' }],
        'display-xl':  ['3.75rem', { lineHeight: '4.5rem',   letterSpacing: '-0.02em' }],
        'display-lg':  ['3rem',    { lineHeight: '3.75rem',   letterSpacing: '-0.02em' }],
        'display-md':  ['2.25rem', { lineHeight: '2.75rem',   letterSpacing: '-0.02em' }],
        'display-sm':  ['1.875rem', { lineHeight: '2.375rem', letterSpacing: '-0.01em' }],
        'display-xs':  ['1.5rem',  { lineHeight: '2rem',      letterSpacing: '-0.01em' }],
        'text-xl':     ['1.25rem', { lineHeight: '1.875rem' }],
        'text-lg':     ['1.125rem', { lineHeight: '1.75rem' }],
        'text-md':     ['1rem',    { lineHeight: '1.5rem' }],
        'text-sm':     ['0.875rem', { lineHeight: '1.25rem' }],
        'text-xs':     ['0.75rem', { lineHeight: '1.125rem' }],
      },
      spacing: {
        '4.5': '1.125rem',
        '13':  '3.25rem',
        '18':  '4.5rem',
        '22':  '5.5rem',
        '26':  '6.5rem',
        '30':  '7.5rem',
      },
      borderRadius: {
        'sm':  '0.375rem',
        'md':  '0.5rem',
        'lg':  '0.75rem',
        'xl':  '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'xs':  '0px 1px 2px rgba(16, 24, 40, 0.05)',
        'sm':  '0px 1px 3px rgba(16, 24, 40, 0.1), 0px 1px 2px rgba(16, 24, 40, 0.06)',
        'md':  '0px 4px 8px -2px rgba(16, 24, 40, 0.1), 0px 2px 4px -2px rgba(16, 24, 40, 0.06)',
        'lg':  '0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)',
        'xl':  '0px 20px 24px -4px rgba(16, 24, 40, 0.08), 0px 8px 8px -4px rgba(16, 24, 40, 0.03)',
        '2xl': '0px 24px 48px -12px rgba(16, 24, 40, 0.18)',
        '3xl': '0px 32px 64px -12px rgba(16, 24, 40, 0.14)',
      },
      animation: {
        'fade-up':     'fadeUp 0.7s ease forwards',
        'fade-in':     'fadeIn 0.6s ease forwards',
        'slide-right': 'slideRight 0.8s ease forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(32px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideRight: {
          from: { opacity: '0', transform: 'translateX(-32px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-in-out-expo': 'cubic-bezier(0.87, 0, 0.13, 1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}

export default config
