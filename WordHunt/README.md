# 💻 CodeWordle

A Wordle-style game designed for programmers! Guess programming terms, syntax, and coding concepts.

![CodeWordle](https://img.shields.io/badge/Game-CodeWordle-8b5cf6?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite)

## 🎮 Game Features

- **Programming Words**: 100+ words related to coding, syntax, and IT concepts
- **4 Difficulty Levels**: 4-letter (Easy) to 7-letter (Expert) words
- **Hint System**: 3 hints per word to help you guess
- **Color-Coded Feedback**: 
  - 🟩 Green = Correct letter, correct position
  - 🟨 Yellow = Correct letter, wrong position
  - ⬜ Gray = Letter not in word
- **Live Keyboard**: Visual feedback on used letters
- **Statistics**: Track your wins, streaks, and guess distribution
- **Responsive Design**: Works on desktop and mobile

## 🎯 How to Play

1. **Select difficulty** (4, 5, 6, or 7 letter words)
2. **Read the hints** to help narrow down the word
3. **Type your guess** using keyboard or on-screen keys
4. **Press ENTER** to submit
5. **Use the colors** to guide your next guess:
   - 🟩 **Green** = Right letter, right spot
   - 🟨 **Yellow** = Right letter, wrong spot
   - ⬜ **Gray** = Letter not in word
6. **Guess the word** in 6 tries or less!

## 🚀 Quick Start

### Prerequisites
- **Node.js** (version 18+)
- **npm** (comes with Node.js)

### Installation

```bash
# 1. Navigate to project folder
cd code-wordle

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open http://localhost:3000
```

## 📁 Project Structure

```
code-wordle/
├── src/
│   ├── components/
│   │   ├── Game/
│   │   │   ├── Cell.jsx          # Individual grid cell
│   │   │   ├── Grid.jsx          # Word grid
│   │   │   ├── Keyboard.jsx      # Virtual keyboard
│   │   │   ├── HintPanel.jsx     # Hints display
│   │   │   └── GameBoard.jsx     # Main game layout
│   │   │
│   │   └── UI/
│   │       ├── StartScreen.jsx   # Main menu
│   │       ├── GameOverModal.jsx # Results modal
│   │       └── Toast.jsx         # Notifications
│   │
│   ├── hooks/
│   │   └── useKeyboard.js        # Keyboard input handler
│   │
│   ├── stores/
│   │   └── gameStore.js          # Zustand state management
│   │
│   ├── data/
│   │   └── words.js              # 100+ programming words!
│   │
│   ├── constants/
│   │   └── gameConfig.js         # Game settings
│   │
│   ├── styles/
│   │   └── globals.css           # Global styles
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
| `A-Z` | Type letter |
| `ENTER` | Submit guess |
| `BACKSPACE` | Delete letter |

## 🎚️ Difficulty Levels

| Level | Word Length | Example Words |
|-------|-------------|---------------|
| Easy | 4 letters | CODE, LOOP, NULL |
| Medium | 5 letters | ARRAY, CLASS, ASYNC |
| Hard | 6 letters | STRING, OBJECT, FILTER |
| Expert | 7 letters | BOOLEAN, PROMISE, CLOSURE |

## 📚 Word Categories

- **Types**: String, Boolean, Integer, Float
- **Data Structures**: Array, Stack, Queue, Tree
- **Control Flow**: Loop, While, Switch, Break
- **Functions**: Return, Lambda, Closure
- **OOP**: Class, Object, Static, Private
- **Async**: Promise, Async, Await, Fetch
- **Frameworks**: React, Angular, Express
- **Git**: Commit, Branch, Merge, Clone
- **Networking**: HTTP, Socket, Port, Proxy
- **And many more!**

## 📊 Color Coding System

```
┌───┬───┬───┬───┬───┐
│ A │ R │ R │ A │ Y │  ← Your guess
└───┴───┴───┴───┴───┘
  🟩   ⬜   🟨   ⬜   ⬜

🟩 A is in position 1 (CORRECT!)
⬜ R is not in the word
🟨 R is in the word but wrong position
⬜ A is already used (only one A)
⬜ Y is not in the word
```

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
  src="https://your-code-wordle.vercel.app" 
  width="100%" 
  height="700" 
  frameBorder="0"
  title="CodeWordle"
  style="border-radius: 12px; background: #09090b;"
></iframe>
```

## 🎨 Customization

### Adding New Words

Edit `src/data/words.js`:

```javascript
// Add to WORDS_5 array (5-letter words)
{ 
  word: 'FLASK', 
  hints: [
    'Python web framework', 
    'Lightweight and simple',
    'Not Django'
  ], 
  category: 'Framework' 
},
```

### Adjusting Difficulty

Edit `src/constants/gameConfig.js`:

```javascript
DIFFICULTY: {
  EASY: {
    name: 'Easy',
    wordLength: 4,
    maxGuesses: 8,  // More guesses = easier
    description: '4-letter words',
  },
}
```

### Changing Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  correct: '#22c55e',   // Green
  present: '#eab308',   // Yellow
  absent: '#3f3f46',    // Gray
}
```

## 📝 License

MIT License - Feel free to use and modify!

## 🙏 Credits

Built with ❤️ for **CrackCode**

Inspired by [Wordle](https://www.nytimes.com/games/wordle/index.html)

---

**Happy Coding! 💻**
