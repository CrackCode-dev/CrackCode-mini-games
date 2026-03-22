// PAUSE MENU COMPONENT
// Overlay shown when game is paused

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import useSound from '../../hooks/useSound';

/**
 * PauseMenu Component
 * Shows:
 * - Pause indicator
 * - Resume button
 * - Quit to menu button
 * - Current stats
 */
const PauseMenu = () => {
  // Get state and actions
  const resumeGame = useGameStore(state => state.resumeGame);
  const resetGame = useGameStore(state => state.resetGame);
  const score = useGameStore(state => state.score);
  const currentWave = useGameStore(state => state.currentWave);
  const serverHealth = useGameStore(state => state.serverHealth);
  
  // Sound effects
  const { playClick } = useSound();
  
  // Handle resume
  const handleResume = () => {
    playClick();
    resumeGame();
  };
  
  // Handle quit
  const handleQuit = () => {
    playClick();
    resetGame();
  };
  
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      
      {/* Menu Panel */}
      <motion.div
        className="relative bg-gray-900 border-2 border-green-500 rounded-xl p-8 max-w-md w-full mx-4
                   shadow-glow-green"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        {/* Pause Title */}
        <h2 className="text-4xl font-display font-bold text-green-400 text-center mb-6"
            style={{ textShadow: '0 0 15px #00ff88' }}>
          ⏸ PAUSED
        </h2>
        
        {/* Current Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="text-center">
            <div className="text-xl font-bold text-green-400">{score}</div>
            <div className="text-xs text-gray-500 font-mono uppercase">Score</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-blue-400">{currentWave}</div>
            <div className="text-xs text-gray-500 font-mono uppercase">Wave</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-red-400">{Math.round(serverHealth)}%</div>
            <div className="text-xs text-gray-500 font-mono uppercase">Health</div>
          </div>
        </div>
        
        {/* Buttons */}
        <div className="space-y-3">
          <motion.button
            onClick={handleResume}
            className="w-full btn-primary py-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            ▶️ Resume Game
          </motion.button>
          
          <motion.button
            onClick={handleQuit}
            className="w-full py-3 border-2 border-gray-600 rounded-lg
                       text-gray-400 hover:border-red-500 hover:text-red-400
                       font-display font-bold uppercase tracking-wider transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            🚪 Quit to Menu
          </motion.button>
        </div>
        
        {/* Keyboard Hint */}
        <div className="mt-6 text-center text-gray-600 text-xs font-mono">
          Press <kbd className="px-2 py-1 bg-gray-800 rounded">ESC</kbd> to resume
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PauseMenu;
