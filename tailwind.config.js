/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        space: {
          950: '#020409',
          900: '#040817',
          850: '#060d24',
          800: '#0a1435',
          750: '#0d1c48',
          700: '#12255c',
          600: '#1a347d',
        },
        cyber: {
          cyan: '#00f0ff',
          neon: '#38bdf8',
          sky: '#22d3ee',
          violet: '#a855f7',
          purple: '#8b5cf6',
          indigo: '#6366f1',
          magenta: '#ec4899',
          emerald: '#10b981',
          amber: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'spin-slow': 'spin 35s linear infinite',
        'spin-reverse': 'spin-reverse 28s linear infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 3s ease-in-out infinite',
        'signal': 'signal 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'singularity-pulse': 'singularity-pulse 6s ease-in-out infinite',
        'accretion-swirl': 'accretion-swirl 20s linear infinite',
      },
      keyframes: {
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' }
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        'scan': {
          '0%': { top: '0%' },
          '50%': { top: '100%' },
          '100%': { top: '0%' }
        },
        'signal': {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '50%': { transform: 'scale(1.2)', opacity: '0' },
          '100%': { transform: 'scale(0.95)', opacity: '0' }
        },
        'singularity-pulse': {
          '0%, 100%': { transform: 'scale(1)', filter: 'brightness(1)' },
          '50%': { transform: 'scale(1.03)', filter: 'brightness(1.2)' }
        },
        'accretion-swirl': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        }
      },
      boxShadow: {
        'neon-cyan': '0 0 30px -4px rgba(0, 240, 255, 0.35)',
        'neon-violet': '0 0 30px -4px rgba(168, 85, 247, 0.35)',
        'neon-blue': '0 0 40px -5px rgba(56, 189, 248, 0.4)',
        'glow-cyan': '0 0 25px -5px rgba(0, 240, 255, 0.3)',
        'glow-violet': '0 0 25px -5px rgba(168, 85, 247, 0.3)',
        'singularity': '0 0 80px 20px rgba(0, 240, 255, 0.25), 0 0 140px 40px rgba(168, 85, 247, 0.15)',
        'glass-card': '0 12px 40px 0 rgba(0, 0, 0, 0.45)',
        'edge-light': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.15)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
