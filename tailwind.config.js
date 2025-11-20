/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        game: {
          bg: '#0f172a', // Slate 900
          surface: '#1e293b', // Slate 800
          primary: '#3b82f6', // Blue 500
          accent: '#f59e0b', // Amber 500
          success: '#22c55e', // Green 500
          danger: '#ef4444', // Red 500
          text: '#f8fafc' // Slate 50
        }
      },
      animation: {
        'bounce-short': 'bounce 0.5s infinite',
        'shake': 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        shake: {
          '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: 1, boxShadow: '0 0 10px #3b82f6' },
          '50%': { opacity: .5, boxShadow: '0 0 20px #3b82f6' }
        }
      }
    },
  },
  plugins: [],
}