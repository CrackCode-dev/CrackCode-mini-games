# 🛡️ Code Defense

A tower defense game where you defend your server from bugs by answering coding questions!

![Code Defense](https://img.shields.io/badge/Game-Code%20Defense-00ff88?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite)

## 🎮 Game Features

- **Tower Defense Gameplay**: Bugs march toward your server - stop them!
- **Coding Questions**: Answer IT/programming questions to fire the turret
- **Multiple Categories**: JavaScript, Python, HTML/CSS, SQL, Networking & more
- **4 Difficulty Levels**: Easy to Extreme
- **Wave System**: Survive increasingly difficult waves
- **Multiple Bug Types**: Basic bugs, beetles, spiders, and viruses
- **Visual Effects**: Lasers, explosions, screen shake
- **Sound Effects**: Synthesized retro sounds
- **High Scores**: Saved locally per difficulty

## 🎯 How to Play

1. **Bugs spawn** on the left and march toward your server
2. A **coding question** appears - answer correctly!
3. **Correct answer** = Turret fires and destroys a bug
4. **Wrong answer** = Bugs keep advancing
5. If bugs reach the server, it takes **damage**
6. Game over when **server health reaches 0**

## 🚀 Quick Start

### Prerequisites
- **Node.js** (version 18+) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation

```bash
# 1. Navigate to project folder
cd code-defense

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open http://localhost:3000 in your browser
```

## 📁 Project Structure

```
code-defense/
├── src/
│   ├── components/
│   │   ├── Game/              # Game components
│   │   │   ├── Battlefield.jsx    # Main game area
│   │   │   ├── Bug.jsx            # Enemy bugs
│   │   │   ├── Server.jsx         # Server to defend
│   │   │   ├── Turret.jsx         # Defensive turret
│   │   │   ├── LaserBeam.jsx      # Attack effect
│   │   │   └── QuestionPanel.jsx  # Question UI
│   │   │
│   │   └── UI/                # UI components
│   │       ├── StartScreen.jsx
│   │       ├── GameOverScreen.jsx
│   │       ├── PauseMenu.jsx
│   │       ├── WaveIndicator.jsx
│   │       └── ScoreDisplay.jsx
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── useGameLoop.js     # Main game loop
│   │   ├── useSound.js        # Sound effects
│   │   └── useKeyboard.js     # Keyboard controls
│   │
│   ├── stores/
│   │   └── gameStore.js       # Zustand state management
│   │
│   ├── data/
│   │   └── questions.js       # Question database (50+ questions!)
│   │
│   ├── constants/
│   │   └── gameConfig.js      # Game settings
│   │
│   ├── styles/
│   │   └── globals.css        # Global styles
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## ⌨️ Controls

| Key | Action |
|-----|--------|
| `1` `2` `3` `4` | Select answer |
| `ESC` | Pause / Resume |
| `ENTER` / `SPACE` | Start game |

## 🎚️ Difficulty Levels

| Level | Bug Speed | Question Time | Bug Damage |
|-------|-----------|---------------|------------|
| Easy | Slow | 20 sec | Low |
| Medium | Normal | 15 sec | Medium |
| Hard | Fast | 12 sec | High |
| Extreme | Very Fast | 10 sec | Very High |

## 🐛 Bug Types

| Bug | Emoji | Health | Speed | Damage |
|-----|-------|--------|-------|--------|
| Basic Bug | 🐛 | 1 | Normal | 10 |
| Spider | 🕷️ | 1 | Fast | 8 |
| Beetle | 🪲 | 2 | Slow | 15 |
| Virus | 🦠 | 3 | Very Slow | 25 |

## 📚 Question Categories

- **JavaScript**: Variables, functions, arrays, objects, DOM
- **Python**: Syntax, data structures, functions
- **HTML/CSS**: Tags, selectors, box model, flexbox
- **SQL**: Queries, joins, keys, normalization
- **General IT**: Hardware, software, debugging
- **Networking**: Protocols, ports, DNS
- **Data Structures**: Arrays, stacks, queues, trees
- **Algorithms**: Sorting, searching, Big O

## 🛠️ Development

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production
npm run preview
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Drag & drop `dist/` folder to [netlify.com/drop](https://netlify.com/drop)

### GitHub Pages
1. Update `base` in `vite.config.js`
2. Build and deploy `dist/` folder

## 🖼️ Embedding in CrackCode

```html
<iframe 
  src="https://your-code-defense.vercel.app" 
  width="100%" 
  height="700" 
  frameBorder="0"
  allow="autoplay"
  title="Code Defense"
  style="border-radius: 12px; background: #050a05;"
></iframe>
```

## 🎨 Customization

### Adding Questions

Edit `src/data/questions.js`:

```javascript
{
  id: 51,
  category: 'JavaScript',
  difficulty: 'medium',
  question: 'Your question here?',
  options: ['Option A', 'Option B', 'Option C', 'Option D'],
  correctIndex: 0, // Index of correct answer
}
```

### Adjusting Difficulty

Edit `src/constants/gameConfig.js`:

```javascript
DIFFICULTY: {
  EASY: {
    bugSpeed: 1.5,      // Lower = slower bugs
    questionTime: 20,   // Seconds to answer
    bugDamage: 8,       // Damage when bug reaches server
  },
}
```

### Adding Bug Types

Edit `src/constants/gameConfig.js`:

```javascript
BUG_TYPES: {
  BOSS: {
    id: 'boss',
    emoji: '👾',
    name: 'Boss Bug',
    health: 5,
    speed: 0.5,
    points: 500,
    damage: 50,
  },
}
```

## 📝 License

MIT License - Feel free to use and modify!

## 🙏 Credits

Built with ❤️ for **CrackCode**

---

**Defend your server! 🛡️🖥️**
