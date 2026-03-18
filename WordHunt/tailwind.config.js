// ==============================================
// TAILWIND CSS CONFIGURATION
// ==============================================
// Custom theme for CodeWordle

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
        // Wordle-style colors
        correct: {
          DEFAULT: '#22c55e',  // Green - correct position
          dark: '#16a34a',
        },
        present: {
          DEFAULT: '#eab308',  // Yellow - wrong position
          dark: '#ca8a04',
        },
        absent: {
          DEFAULT: '#3f3f46',  // Gray - not in word
          dark: '#27272a',
        },
        // Background colors
        dark: {
          100: '#27272a',
          200: '#1f1f23',
          300: '#18181b',
          400: '#121214',
          500: '#09090b',
        },
        // Accent colors
        primary: {
          DEFAULT: '#8b5cf6',
          light: '#a78bfa',
          dark: '#7c3aed',
        },
        // Cell colors
        cell: {
          empty: '#27272a',
          filled: '#3f3f46',
          border: '#52525b',
        },
      },
      
      // ===================
      // FONTS
      // ===================
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'display': ['Orbitron', 'sans-serif'],
        'game': ['Inter', 'sans-serif'],
      },
      
      // ===================
      // ANIMATIONS
      // ===================
      animation: {
        'flip': 'flip 0.6s ease forwards',
        'bounce-in': 'bounceIn 0.2s ease',
        'shake': 'shake 0.5s ease-in-out',
        'pop': 'pop 0.1s ease',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'pulse-border': 'pulseBorder 1s ease infinite',
        'celebrate': 'celebrate 0.5s ease forwards',
      },
      
      keyframes: {
        flip: {
          '0%': { transform: 'rotateX(0deg)' },
          '50%': { transform: 'rotateX(90deg)' },
          '100%': { transform: 'rotateX(0deg)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseBorder: {
          '0%, 100%': { borderColor: '#52525b' },
          '50%': { borderColor: '#8b5cf6' },
        },
        celebrate: {
          '0%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.1) rotate(-3deg)' },
          '50%': { transform: 'scale(1.1) rotate(3deg)' },
          '75%': { transform: 'scale(1.1) rotate(-3deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
      },
    },
  },
  
  plugins: [],
}
