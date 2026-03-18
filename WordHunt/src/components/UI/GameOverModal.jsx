// ==============================================
// GAME OVER MODAL COMPONENT
// ==============================================
// Modal shown when game ends (win or lose)

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { GAME_CONFIG, getWinMessage } from '../../constants/gameConfig';

const { GAME_STATE } = GAME_CONFIG;

/**
 * GameOverModal Component
 * 
 * Shows:
 * - Win/Lose message
 * - The correct word
 * - Statistics
 * - Guess distribution
 * - Play again button
 */
const GameOverModal = () => {
  const gameState = useGameStore(state => state.gameState);
  const targetWord = useGameStore(state => state.targetWord);
  const currentRow = useGameStore(state => state.currentRow);
  const stats = useGameStore(state => state.stats);
  const startGame = useGameStore(state => state.startGame);
  const resetGame = useGameStore(state => state.resetGame);
  
  // Local state for confetti
  const [showConfetti, setShowConfetti] = useState(false);
  
  const isWin = gameState === GAME_STATE.WON;
  const isLose = gameState === GAME_STATE.LOST;
  const isOpen = isWin || isLose;
  
  // Show confetti on win
  useEffect(() => {
    if (isWin) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isWin]);
  
  // Generate confetti elements
  const renderConfetti = () => {
    if (!showConfetti) return null;
    
    const colors = ['#22c55e', '#eab308', '#8b5cf6', '#ec4899', '#3b82f6'];
    
    return Array.from({ length: 50 }).map((_, i) => (
      <div
        key={i}
        className="confetti"
        style={{
          left: `${Math.random() * 100}%`,
          backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          animationDelay: `${Math.random() * 2}s`,
        }}
      />
    ));
  };
  
  // Get max value for distribution bar scaling
  const maxDistribution = Math.max(...stats.guessDistribution, 1);
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Confetti */}
          {renderConfetti()}
          
          {/* Backdrop */}
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetGame}
          />
          
          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              transition={{ type: 'spring', stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="text-center mb-6">
                {isWin ? (
                  <>
                    <motion.div
                      className="text-5xl mb-2"
                      animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      🎉
                    </motion.div>
                    <h2 className="text-2xl font-bold text-correct">
                      {getWinMessage(currentRow)}
                    </h2>
                  </>
                ) : (
                  <>
                    <div className="text-5xl mb-2">😔</div>
                    <h2 className="text-2xl font-bold text-zinc-400">
                      {GAME_CONFIG.MESSAGES.LOSE}
                    </h2>
                  </>
                )}
              </div>
              
              {/* Correct Word */}
              <div className="text-center mb-6">
                <p className="text-sm text-zinc-500 mb-2">The word was:</p>
                <motion.div
                  className="inline-block px-6 py-3 bg-primary/20 border border-primary/30 rounded-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  <span className="text-2xl font-bold font-mono text-primary tracking-wider">
                    {targetWord}
                  </span>
                </motion.div>
              </div>
              
              {/* Statistics */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                <div className="stat-box">
                  <span className="stat-value">{stats.gamesPlayed}</span>
                  <span className="stat-label">Played</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value">
                    {stats.gamesPlayed > 0 
                      ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) 
                      : 0}
                  </span>
                  <span className="stat-label">Win %</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value">{stats.currentStreak}</span>
                  <span className="stat-label">Streak</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value">{stats.maxStreak}</span>
                  <span className="stat-label">Max</span>
                </div>
              </div>
              
              {/* Guess Distribution */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">
                  Guess Distribution
                </h3>
                <div className="space-y-1">
                  {stats.guessDistribution.map((count, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="w-4 text-sm font-mono text-zinc-500">
                        {index + 1}
                      </span>
                      <motion.div
                        className={`
                          h-6 rounded flex items-center justify-end px-2
                          ${isWin && index === currentRow - 1 
                            ? 'bg-correct' 
                            : 'bg-zinc-700'
                          }
                        `}
                        initial={{ width: 0 }}
                        animate={{ 
                          width: `${Math.max((count / maxDistribution) * 100, count > 0 ? 15 : 5)}%` 
                        }}
                        transition={{ delay: index * 0.1, duration: 0.3 }}
                      >
                        <span className="text-xs font-bold text-white">
                          {count}
                        </span>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.button
                  onClick={resetGame}
                  className="flex-1 py-3 rounded-lg border-2 border-zinc-600
                             text-zinc-400 font-semibold uppercase tracking-wider
                             hover:border-zinc-500 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Menu
                </motion.button>
                
                <motion.button
                  onClick={startGame}
                  className="flex-1 py-3 rounded-lg bg-primary
                             text-white font-semibold uppercase tracking-wider
                             hover:bg-primary-light transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Play Again
                </motion.button>
              </div>
              
              {/* Keyboard Hint */}
              <div className="mt-4 text-center text-zinc-600 text-xs">
                Press <kbd className="px-2 py-1 bg-zinc-800 rounded">ENTER</kbd> to play again
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GameOverModal;
