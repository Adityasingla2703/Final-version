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
        brand: {
          bg: '#f8fafc',
          surface: '#ffffff',
          card: '#ffffff',
          'card-hover': '#f1f5f9',
          border: '#e2e8f0',
          'border-light': '#f1f5f9',
          primary: '#4f46e5',
          'primary-hover': '#4338ca',
          secondary: '#8b5cf6',
          cyan: '#0284c7',
          emerald: '#059669',
          amber: '#d97706',
          rose: '#e11d48',
          text: '#0f172a',
          muted: '#64748b',
          subtle: '#94a3b8'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glow-sm': '0 2px 10px -2px rgba(79, 70, 229, 0.12)',
        'glow-md': '0 4px 20px -2px rgba(79, 70, 229, 0.18)',
        'glow-lg': '0 8px 30px -4px rgba(139, 92, 246, 0.22)',
        'glow-cyan': '0 4px 15px -3px rgba(2, 132, 199, 0.18)',
        'glow-emerald': '0 4px 15px -3px rgba(5, 150, 105, 0.18)',
        'card': '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
