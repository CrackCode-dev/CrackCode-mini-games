// ==============================================
// TAILWIND CSS CONFIGURATION
// ==============================================
// Tailwind is a utility-first CSS framework
// We customize it here with our cyberpunk color theme

/** @type {import('tailwindcss').Config} */
export default {
  // Tell Tailwind which files to scan for class names
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  theme: {
    extend: {
      // ===================
      // CUSTOM COLOR PALETTE
      // ===================
      // Our cyberpunk/tech theme colors
      colors: {
        // Primary colors - Neon cyan/teal
        cyber: {
          50: '#e0fcff',
          100: '#bef8fd',
          200: '#87eaf2',
          300: '#54d1db',
          400: '#38bec9',
          500: '#00d4ff',   // Main neon cyan
          600: '#14919b',
          700: '#0e7c86',
          800: '#0a6c74',
          900: '#044e54',
        },
        // Secondary colors - Neon pink/magenta
        neon: {
          pink: '#ff00ff',
          purple: '#bf00ff',
          blue: '#00d4ff',
          green: '#00ff88',
          yellow: '#ffff00',
          orange: '#ff8800',
          red: '#ff0044',
        },
        // Background colors - Dark theme
        dark: {
          100: '#1a1a2e',
          200: '#16162a',
          300: '#0f0f1a',
          400: '#0a0a12',
          500: '#050508',   // Darkest background
        },
        // Success/Error colors
        success: '#00ff88',
        error: '#ff0044',
        warning: '#ffaa00',
      },
      
      // ===================
      // CUSTOM FONTS
      // ===================
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'display': ['Orbitron', 'sans-serif'],
        'game': ['Press Start 2P', 'cursive'],
      },
      
      // ===================
      // CUSTOM ANIMATIONS
      // ===================
      animation: {
        'pulse-fast': 'pulse 0.5s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shake': 'shake 0.5s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
        'matrix': 'matrix 20s linear infinite',
        'glitch': 'glitch 1s ease-in-out infinite',
        'streak-fire': 'streakFire 0.3s ease-out',
        'score-pop': 'scorePop 0.3s ease-out',
        'freeze': 'freeze 0.5s ease-out',
      },
      
      // Keyframe definitions for animations
      keyframes: {
        glow: {
          '0%': { 
            boxShadow: '0 0 5px #00d4ff, 0 0 10px #00d4ff, 0 0 20px #00d4ff',
            textShadow: '0 0 5px #00d4ff, 0 0 10px #00d4ff'
          },
          '100%': { 
            boxShadow: '0 0 10px #00d4ff, 0 0 20px #00d4ff, 0 0 40px #00d4ff',
            textShadow: '0 0 10px #00d4ff, 0 0 20px #00d4ff'
          },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        matrix: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        streakFire: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
        scorePop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        freeze: {
          '0%': { filter: 'hue-rotate(0deg) brightness(1)' },
          '50%': { filter: 'hue-rotate(180deg) brightness(1.5)' },
          '100%': { filter: 'hue-rotate(180deg) brightness(1)' },
        },
      },
      
      // ===================
      // BOX SHADOWS
      // ===================
      boxShadow: {
        'neon-cyan': '0 0 5px #00d4ff, 0 0 10px #00d4ff, 0 0 20px #00d4ff',
        'neon-pink': '0 0 5px #ff00ff, 0 0 10px #ff00ff, 0 0 20px #ff00ff',
        'neon-green': '0 0 5px #00ff88, 0 0 10px #00ff88, 0 0 20px #00ff88',
        'neon-red': '0 0 5px #ff0044, 0 0 10px #ff0044, 0 0 20px #ff0044',
      },
    },
  },
  
  plugins: [],
}
