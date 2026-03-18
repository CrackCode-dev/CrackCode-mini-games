# 🎮 Binary Blitz ⚡

A fast-paced number conversion arcade game! Master binary, decimal, and hexadecimal conversions under time pressure.

![Binary Blitz](https://img.shields.io/badge/Game-Binary%20Blitz-00d4ff?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwindcss)

## 🎯 Game Features

- **Multiple Conversion Types**: DEC↔BIN, DEC↔HEX, BIN↔HEX
- **4 Difficulty Levels**: Easy (4-bit) to Extreme (16-bit)
- **Streak System**: Build combos for score multipliers
- **Time Bonuses**: Correct answers add time
- **Freeze Penalties**: Wrong answers freeze your timer
- **Visual Effects**: Matrix rain, particles, glitch text, screen shake
- **Sound Effects**: Synthesized retro sounds
- **Local High Scores**: Saved per difficulty level
- **Keyboard Controls**: Full keyboard support

## 🚀 Quick Start

### Prerequisites

Make sure you have these installed:
- **Node.js** (version 18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation Steps

```bash
# 1. Navigate to the project directory
cd binary-blitz

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open your browser to http://localhost:3000
```

That's it! The game should open automatically in your browser.

## 📁 Project Structure

```
binary-blitz/
├── public/                     # Static assets
│   └── sounds/                 # Sound files (optional)
│
├── src/
│   ├── components/
│   │   ├── Effects/           # Visual effect components
│   │   │   ├── GlitchText.jsx
│   │   │   ├── MatrixRain.jsx
│   │   │   ├── ParticleExplosion.jsx
│   │   │   └── ScreenShake.jsx
│   │   │
│   │   ├── Game/              # Core game components
│   │   │   ├── AnswerInput.jsx
│   │   │   ├── ConversionType.jsx
│   │   │   ├── GameBoard.jsx
│   │   │   ├── NumberDisplay.jsx
│   │   │   └── Timer.jsx
│   │   │
│   │   └── UI/                # User interface components
│   │       ├── GameOverScreen.jsx
│   │       ├── ScoreBoard.jsx
│   │       ├── StartScreen.jsx
│   │       └── StreakMeter.jsx
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── useGameLoop.js
│   │   ├── useKeyboard.js
│   │   └── useSound.js
│   │
│   ├── stores/                # State management (Zustand)
│   │   └── gameStore.js
│   │
│   ├── utils/                 # Utility functions
│   │   ├── conversions.js     # Number conversion logic
│   │   ├── questionGenerator.js
│   │   └── scoring.js
│   │
│   ├── constants/             # Game configuration
│   │   └── gameConfig.js
│   │
│   ├── styles/
│   │   └── globals.css        # Global styles + Tailwind
│   │
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎮 How to Play

1. **Select Difficulty**: Choose from Easy, Medium, Hard, or Extreme
2. **Start Game**: Click "Start Game" or press `SPACE`/`ENTER`
3. **Convert Numbers**: Type the conversion of the displayed number
4. **Submit Answer**: Press `ENTER` or click Submit
5. **Build Streaks**: Consecutive correct answers increase your multiplier!

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `ENTER` | Submit answer / Start game |
| `ESC` | Pause / Resume |
| `TAB` | Skip question (resets streak) |
| `SPACE` | Start game (from menu) |

### Scoring System

| Streak | Multiplier | Points per Answer |
|--------|------------|-------------------|
| 0 | 1.0x | 100 |
| 1-2 | 1.5x | 150 |
| 3-4 | 2.0x | 200 |
| 5-9 | 2.5x+ | 250+ |
| 10+ | 3.0x+ | 300+ |
| 20+ | 5.0x (max) | 500 |

## 🛠 Development

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Framer Motion** - Animations
- **Howler.js** - Sound effects

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized static files.

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy! (Vercel auto-detects Vite)

### Deploy to GitHub Pages

1. Add `base: '/binary-blitz/'` to `vite.config.js`
2. Build the project: `npm run build`
3. Deploy the `dist` folder to GitHub Pages

### Deploy to Netlify

1. Connect your GitHub repo to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

## 🖼 Embedding in CrackCode (iframe)

Once deployed, embed the game using:

```html
<iframe 
  src="https://your-deployed-url.vercel.app" 
  width="100%" 
  height="700" 
  frameborder="0"
  allow="autoplay"
  title="Binary Blitz"
  style="border-radius: 12px; overflow: hidden;"
></iframe>
```

## 🎨 Customization

### Adjusting Difficulty

Edit `src/constants/gameConfig.js`:

```javascript
DIFFICULTY: {
  EASY: {
    minValue: 0,
    maxValue: 15,      // Increase for harder
    timeBonus: 3,      // Seconds added per correct
    freezePenalty: 2   // Seconds lost per wrong
  },
  // ... other difficulties
}
```

### Changing Colors

Edit `tailwind.config.js` to modify the color palette:

```javascript
colors: {
  cyber: {
    500: '#00d4ff',    // Main cyan
  },
  neon: {
    pink: '#ff00ff',   // Main pink
    green: '#00ff88',  // Success green
  }
}
```

### Adding New Conversion Types

Edit `src/constants/gameConfig.js`:

```javascript
CONVERSION_TYPES: [
  { from: 'DEC', to: 'BIN', label: 'Decimal → Binary' },
  { from: 'DEC', to: 'OCT', label: 'Decimal → Octal' }, // Add this!
  // ... more types
]
```

Then update `src/utils/conversions.js` to handle the new type.

## 🐛 Troubleshooting

### "Module not found" errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- --port 3001
```

### Sounds not playing
- Check browser autoplay settings
- Sounds are synthesized, no files needed

## 📝 License

MIT License - Feel free to use, modify, and distribute!

## 🙏 Credits

Built with ❤️ for **CrackCode**

---

**Happy Converting! 🔢⚡**
