// ==============================================
// TAILWIND CSS CONFIGURATION
// ==============================================
// Custom theme for Code Defense - military/tech aesthetic

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  theme: {
    extend: {
      // ===================
      // COLOR PALETTE
      // ===================
      colors: {
        // Terminal green theme
        terminal: {
          50: '#e8fdf5',
          100: '#c1faeb',
          200: '#89f5d5',
          300: '#4aeabd',
          400: '#17d8a0',
          500: '#00ff88',   // Main terminal green
          600: '#00c26a',
          700: '#009e56',
          800: '#007a43',
          900: '#005c33',
        },
        // Danger/Bug red
        danger: {
          500: '#ff3333',
          600: '#cc2929',
          700: '#991f1f',
        },
        // Warning orange
        warning: {
          500: '#ff9500',
          600: '#cc7700',
        },
        // Server blue
        server: {
          500: '#00aaff',
          600: '#0088cc',
        },
        // Background colors
        dark: {
          100: '#1e2d1e',
          200: '#162216',
          300: '#0f1a0f',
          400: '#0a120a',
          500: '#050a05',   // Darkest
        },
      },
      
      // ===================
      // FONTS
      // ===================
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'display': ['Orbitron', 'sans-serif'],
        'terminal': ['VT323', 'monospace'],
      },
      
      // ===================
      // ANIMATIONS
      // ===================
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'bug-walk': 'bugWalk 0.5s ease-in-out infinite',
        'turret-fire': 'turretFire 0.3s ease-out',
        'explosion': 'explosion 0.5s ease-out forwards',
        'laser': 'laser 0.3s ease-out',
        'shake': 'shake 0.5s ease-in-out',
        'float': 'float 2s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
        'blink': 'blink 1s step-end infinite',
        'damage-flash': 'damageFlash 0.3s ease-out',
      },
      
      keyframes: {
        bugWalk: {
          '0%, 100%': { transform: 'translateY(0) rotate(-5deg)' },
          '50%': { transform: 'translateY(-3px) rotate(5deg)' },
        },
        turretFire: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2) translateY(-5px)' },
          '100%': { transform: 'scale(1)' },
        },
        explosion: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '50%': { transform: 'scale(1.5)', opacity: '0.8' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
        laser: {
          '0%': { opacity: '1', transform: 'scaleX(0)' },
          '50%': { opacity: '1', transform: 'scaleX(1)' },
          '100%': { opacity: '0', transform: 'scaleX(1)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        damageFlash: {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(2) hue-rotate(-30deg)' },
        },
      },
      
      // ===================
      // BOX SHADOWS
      // ===================
      boxShadow: {
        'glow-green': '0 0 10px #00ff88, 0 0 20px #00ff88, 0 0 30px #00ff88',
        'glow-red': '0 0 10px #ff3333, 0 0 20px #ff3333',
        'glow-blue': '0 0 10px #00aaff, 0 0 20px #00aaff',
        'glow-orange': '0 0 10px #ff9500, 0 0 20px #ff9500',
      },
    },
  },
  
  plugins: [],
}
