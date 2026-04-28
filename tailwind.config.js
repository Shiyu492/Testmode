/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        apocalypse: {
          bg: '#09090b',       // zinc-950
          surface: '#18181b',  // zinc-900
          border: '#27272a',   // zinc-800
          text: '#fafafa',     // zinc-50
          muted: '#71717a',    // zinc-500
        },
        stats: {
          supplies: '#f97316',  // orange-500
          ammo: '#eab308',      // yellow-500
          humanity: '#22c55e',  // green-500
          day: '#a855f7',       // purple-500
        }
      },
      animation: {
        'typewriter': 'typewriter 3s steps(40) forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flicker': 'flicker 2s infinite',
      },
      keyframes: {
        typewriter: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}