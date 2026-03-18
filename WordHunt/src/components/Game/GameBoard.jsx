// ==============================================
// GAMEBOARD COMPONENT
// ==============================================
// Main game screen layout with back button

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import useKeyboard from '../../hooks/useKeyboard';
import { GAME_CONFIG } from '../../constants/gameConfig';

// Components
import Grid from './Grid';
import Keyboard from './Keyboard';
import HintPanel from './HintPanel';
import Toast from '../UI/Toast';
import GameOverModal from '../UI/GameOverModal';

/**
 * GameBoard Component
 * 
 * Main game layout with:
 * - Header with back button
 * - Hint panel at top
 * - Word grid in center
 * - Virtual keyboard at bottom
 * - Game over modal
 * - Pause confirmation modal
 */
const GameBoard = () => {
  // Enable keyboard input
  useKeyboard();
  
  // Get game state
  const currentRow = useGameStore(state => state.currentRow);
  const getMaxGuesses = useGameStore(state => state.getMaxGuesses);
  const pauseGame = useGameStore(state => state.pauseGame);
  const difficulty = useGameStore(state => state.difficulty);
  
  // Local state for pause confirmation
  const [showPauseConfirm, setShowPauseConfirm] = useState(false);
  
  const maxGuesses = getMaxGuesses();
  const settings = GAME_CONFIG.DIFFICULTY[difficulty];
  
  // Handle back button click
  const handleBackClick = () => {
    setShowPauseConfirm(true);
  };
  
  // Confirm pause and save
  const confirmPause = () => {
    setShowPauseConfirm(false);
    pauseGame();
  };
  
  // Cancel pause
  const cancelPause = () => {
    setShowPauseConfirm(false);
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-dark-500">
      {/* Header */}
      <header className="p-4 border-b border-zinc-800">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          {/* Back Button */}
          <motion.button
            onClick={handleBackClick}
            className="flex items-center gap-2 px-3 py-2 rounded-lg
                       text-zinc-400 hover:text-white hover:bg-zinc-800
                       transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>←</span>
            <span className="text-sm font-medium">Back</span>
          </motion.button>
          
          {/* Title */}
          <h1 className="text-xl font-display font-bold text-white">
            <span className="text-primary">Code</span>Wordle
          </h1>
          
          {/* Progress indicator */}
          <div className="text-sm font-mono text-zinc-500 min-w-[60px] text-right">
            {currentRow}/{maxGuesses}
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-1 flex flex-row items-center justify-center p-4 gap-10">
        {/* Hints */}
        <HintPanel />
        
        {/* Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Grid />
        </motion.div>
      </main>
      
      {/* Keyboard */}
      <footer className="p-4 pb-8">
        <Keyboard />
      </footer>
      
      {/* Toast Messages */}
      <Toast />
      
      {/* Game Over Modal */}
      <GameOverModal />
      
      {/* Pause Confirmation Modal */}
      <AnimatePresence>
        {showPauseConfirm && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={cancelPause}
            />
            
            {/* Modal */}
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-dark-200 border border-zinc-700 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                transition={{ type: 'spring', stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Icon */}
                <div className="text-4xl text-center mb-4">⏸️</div>
                
                {/* Title */}
                <h2 className="text-xl font-bold text-white text-center mb-2">
                  Pause Game?
                </h2>
                
                {/* Message */}
                <p className="text-zinc-400 text-sm text-center mb-6">
                  Your progress will be saved and you can resume later.
                </p>
                
                {/* Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    onClick={cancelPause}
                    className="flex-1 py-3 rounded-lg border-2 border-zinc-600
                               text-zinc-400 font-semibold
                               hover:border-zinc-500 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Continue
                  </motion.button>
                  
                  <motion.button
                    onClick={confirmPause}
                    className="flex-1 py-3 rounded-lg bg-primary
                               text-white font-semibold
                               hover:bg-primary-light transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Save & Exit
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GameBoard;
