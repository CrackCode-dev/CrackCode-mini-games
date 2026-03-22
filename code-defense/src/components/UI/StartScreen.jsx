// START SCREEN COMPONENT
// Main menu shown when game loads

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { GAME_CONFIG } from '../../constants/gameConfig';
import useSound from '../../hooks/useSound';

/**
 * StartScreen Component
 * Shows:
 * - Game title
 * - Difficulty selection
 * - High score
 * - Start button
 * - How to play instructions
 */
const StartScreen = () => {
  // Get actions from store
  const setDifficulty = useGameStore(state => state.setDifficulty);
  const startGame = useGameStore(state => state.startGame);
  const currentDifficulty = useGameStore(state => state.difficulty);
  
  // Sound effects
  const { playClick } = useSound();
  
  // Get high score
  const getHighScore = () => {
    try {
      const key = `${GAME_CONFIG.STORAGE_KEYS.HIGH_SCORE}_${currentDifficulty}`;
      const score = localStorage.getItem(key);
      return score ? parseInt(score, 10) : 0;
    } catch {
      return 0;
    }
  };
  
  // Difficulty options
  const difficulties = Object.entries(GAME_CONFIG.DIFFICULTY);
  
  // Handle difficulty selection
  const handleDifficultySelect = (key) => {
    playClick();
    setDifficulty(key);
  };
  
  // Handle start game
  const handleStart = () => {
    playClick();
    startGame();
  };
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 grid-background relative">
      {/* Scanline effect */}
      <div className="absolute inset-0 scanlines pointer-events-none" />
      
      <motion.div
        className="text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Game Title */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-green-400 mb-2"
              style={{ textShadow: '0 0 20px #00ff88, 0 0 40px #00ff88' }}>
            CODE
          </h1>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-green-300"
              style={{ textShadow: '0 0 20px #00ff88, 0 0 40px #00ff88' }}>
            DEFENSE
          </h1>
          <p className="mt-4 text-gray-400 font-mono text-sm md:text-base">
            🛡️ Defend your server from bugs with code! 🛡️
          </p>
        </motion.div>
        
        {/* Game Preview Icons */}
        <motion.div 
          variants={itemVariants}
          className="flex items-center justify-center gap-4 mb-8 text-4xl"
        >
          <motion.span
            animate={{ x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            🐛
          </motion.span>
          <span className="text-gray-600">→</span>
          <span>🔫</span>
          <span className="text-gray-600">→</span>
          <span>💥</span>
          <span className="text-gray-600">→</span>
          <span>🖥️</span>
        </motion.div>
        
        {/* Difficulty Selection */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-green-500 font-mono text-sm uppercase tracking-widest mb-4">
            Select Difficulty
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {difficulties.map(([key, settings]) => (
              <motion.button
                key={key}
                onClick={() => handleDifficultySelect(key)}
                className={`
                  p-3 rounded-lg border-2 transition-all duration-300
                  font-mono text-sm
                  ${currentDifficulty === key
                    ? 'border-green-500 bg-green-500/20 text-green-400 shadow-glow-green'
                    : 'border-gray-700 bg-gray-900/50 text-gray-400 hover:border-gray-500'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="font-bold">{settings.name}</div>
                <div className="text-xs opacity-70 mt-1">{settings.description}</div>
              </motion.button>
            ))}
          </div>
        </motion.div>
        
        {/* High Score */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="text-gray-500 text-sm font-mono">HIGH SCORE ({currentDifficulty})</div>
          <div className="text-3xl font-display font-bold text-yellow-400">
            {getHighScore().toLocaleString()}
          </div>
        </motion.div>
        
        {/* Start Button */}
        <motion.button
          variants={itemVariants}
          onClick={handleStart}
          className="btn-primary text-xl px-12 py-4 rounded-lg"
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px #00ff88' }}
          whileTap={{ scale: 0.95 }}
        >
          🚀 START DEFENSE
        </motion.button>
        
        {/* Keyboard Hint */}
        <motion.div 
          variants={itemVariants}
          className="mt-6 text-gray-600 text-xs font-mono"
        >
          Press <kbd className="px-2 py-1 bg-gray-800 rounded">SPACE</kbd> or 
          <kbd className="px-2 py-1 bg-gray-800 rounded ml-1">ENTER</kbd> to start
        </motion.div>
        
        {/* How to Play */}
        <motion.div variants={itemVariants} className="mt-8 max-w-md mx-auto">
          <h3 className="text-green-500 font-mono text-sm uppercase tracking-widest mb-3">
            How to Play
          </h3>
          <div className="text-left text-gray-400 text-sm font-mono space-y-2">
            <p>🐛 Bugs approach your server</p>
            <p>❓ Answer coding questions correctly</p>
            <p>✓ Correct = Turret destroys a bug</p>
            <p>✗ Wrong = Bugs keep advancing</p>
            <p>🖥️ Don't let bugs reach the server!</p>
          </div>
        </motion.div>
        
        {/* Categories Preview */}
        <motion.div variants={itemVariants} className="mt-8">
          <div className="text-gray-600 text-xs font-mono mb-2">QUESTION CATEGORIES</div>
          <div className="flex flex-wrap justify-center gap-2">
            {GAME_CONFIG.CATEGORIES.map((cat) => (
              <span 
                key={cat}
                className="px-2 py-1 bg-gray-800/50 rounded text-xs font-mono text-gray-500"
              >
                {cat}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default StartScreen;
