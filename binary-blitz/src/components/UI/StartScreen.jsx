import React, { useState } from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { GAME_CONFIG } from '../../constants/gameConfig';
import { getHighScore } from '../../utils/scoring';
import GlitchText from '../Effects/GlitchText';
import useSound from '../../hooks/useSound';

/**

Game title with glitch effect
Difficulty selection buttons
High score for selected difficulty
Start button
Keyboard shortcut hints
 */
const StartScreen = () => {
  // Get actions from store
  const setDifficulty = useGameStore(state => state.setDifficulty);
  const startGame = useGameStore(state => state.startGame);
  const currentDifficulty = useGameStore(state => state.difficulty);
  
  // Sound hook
  const { playClick } = useSound();
  
  // Get high score for current difficulty
  const highScore = getHighScore(currentDifficulty);
  
  // Difficulty options from config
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
  
  // Animation variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };
  
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen p-4 relative z-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Game Title */}
      <motion.div variants={itemVariants} className="mb-8 text-center">
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-2">
          <GlitchText text="BINARY" className="text-cyber-500" />
        </h1>
        <h1 className="text-5xl md:text-7xl font-display font-bold">
          <GlitchText text="BLITZ" className="text-neon-pink" />
        </h1>
        <motion.p 
          className="text-gray-400 mt-4 font-mono text-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          ⚡ Master number conversions at lightning speed ⚡
        </motion.p>
      </motion.div>
      
      {/* Difficulty Selection */}
      <motion.div variants={itemVariants} className="mb-8 w-full max-w-md">
        <h2 className="text-center text-cyber-500 font-mono mb-4 text-sm uppercase tracking-widest">
          Select Difficulty
        </h2>
        
        <div className="grid grid-cols-2 gap-3">
          {difficulties.map(([key, settings]) => (
            <motion.button
              key={key}
              onClick={() => handleDifficultySelect(key)}
              className={`
                p-4 rounded-lg border-2 transition-all duration-300
                font-mono text-sm
                ${currentDifficulty === key
                  ? 'border-cyber-500 bg-cyber-500/20 text-cyber-500 shadow-neon-cyan'
                  : 'border-gray-600 bg-dark-200 text-gray-400 hover:border-gray-400'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="font-bold text-lg mb-1">{settings.name}</div>
              <div className="text-xs opacity-70">{settings.description}</div>
            </motion.button>
          ))}
        </div>
      </motion.div>
      
      {/* High Score Display */}
      <motion.div variants={itemVariants} className="mb-8 text-center">
        <div className="text-gray-500 text-sm font-mono mb-1">
          HIGH SCORE ({currentDifficulty})
        </div>
        <div className="text-3xl font-display font-bold text-neon-yellow">
          {highScore.score.toLocaleString()}
        </div>
        {highScore.date && (
          <div className="text-xs text-gray-600 mt-1">
            {new Date(highScore.date).toLocaleDateString()}
          </div>
        )}
      </motion.div>
      
      {/* Start Button */}
      <motion.button
        variants={itemVariants}
        onClick={handleStart}
        className="
          px-12 py-4 rounded-lg
          bg-gradient-to-r from-cyber-500 to-neon-pink
          text-dark-500 font-display font-bold text-xl
          uppercase tracking-widest
          shadow-lg hover:shadow-neon-cyan
          transition-all duration-300
        "
        whileHover={{ 
          scale: 1.05,
          boxShadow: '0 0 30px #00d4ff, 0 0 60px #ff00ff'
        }}
        whileTap={{ scale: 0.95 }}
      >
        Start Game
      </motion.button>
      
      {/* Keyboard Hints */}
      <motion.div 
        variants={itemVariants}
        className="mt-8 text-center text-gray-600 text-xs font-mono"
      >
        <div className="flex flex-wrap justify-center gap-4">
          <span>
            <kbd className="px-2 py-1 bg-dark-200 rounded">ENTER</kbd> Submit
          </span>
          <span>
            <kbd className="px-2 py-1 bg-dark-200 rounded">ESC</kbd> Pause
          </span>
          <span>
            <kbd className="px-2 py-1 bg-dark-200 rounded">TAB</kbd> Skip
          </span>
        </div>
      </motion.div>
      
      {/* Conversion Types Preview */}
      <motion.div 
        variants={itemVariants}
        className="mt-8 text-center"
      >
        <div className="text-gray-600 text-xs font-mono mb-2">
          CONVERSION CHALLENGES
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {['DEC→BIN', 'DEC→HEX', 'BIN→DEC', 'BIN→HEX', 'HEX→DEC', 'HEX→BIN'].map((type, i) => (
            <span 
              key={type}
              className="px-2 py-1 bg-dark-200 rounded text-xs font-mono text-gray-400"
            >
              {type}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default StartScreen;
