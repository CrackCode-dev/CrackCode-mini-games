// ==============================================
// HINT PANEL COMPONENT
// ==============================================
// Displays progressive hints for the target word

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { GAME_CONFIG } from '../../constants/gameConfig';

/**
 * HintPanel Component
 * 
 * Shows:
 * - Category badge
 * - Progressive hints (initial hints shown, more revealed after wrong guesses)
 * - Locked hints indicator
 * - Word length indicator
 */
const HintPanel = () => {
  // Get state from store
  const targetHints = useGameStore(state => state.targetHints);
  const targetCategory = useGameStore(state => state.targetCategory);
  const difficulty = useGameStore(state => state.difficulty);
  const visibleHints = useGameStore(state => state.visibleHints);
  const wrongGuessCount = useGameStore(state => state.wrongGuessCount);
  const getWordLength = useGameStore(state => state.getWordLength);
  const getMaxGuesses = useGameStore(state => state.getMaxGuesses);
  
  const wordLength = getWordLength();
  const maxGuesses = getMaxGuesses();
  const settings = GAME_CONFIG.DIFFICULTY[difficulty];
  
  // Calculate how many more wrong guesses until next hint
  const nextHintIn = settings.extraHintInterval - (wrongGuessCount % settings.extraHintInterval);
  const hasMoreHints = visibleHints < targetHints.length;
  
  return (
    <motion.div
      className="hint-panel w-full max-w-md"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">💡</span>
          <span className="text-sm font-semibold text-zinc-300">Hints</span>
          <span className="text-xs text-zinc-500">
            ({visibleHints}/{targetHints.length})
          </span>
        </div>
        
        {/* Category Badge */}
        <span className="hint-tag">
          {targetCategory}
        </span>
      </div>
      
      {/* Word Info */}
      <div className="text-xs text-zinc-500 mb-3 flex items-center justify-between">
        <span>{wordLength} letters • {maxGuesses} attempts</span>
        <span className="text-zinc-600">{settings.name}</span>
      </div>
      
      {/* Visible Hints */}
      <div className="space-y-2">
        <AnimatePresence>
          {targetHints.slice(0, visibleHints).map((hint, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-2 p-2 rounded-lg bg-primary/10 border border-primary/30"
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              transition={{ duration: 0.3, delay: index === visibleHints - 1 ? 0.3 : 0 }}
            >
              {/* Hint Number */}
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-primary text-white flex-shrink-0">
                {index + 1}
              </span>
              
              {/* Hint Text */}
              <span className="text-sm text-zinc-200">
                {hint}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Locked Hints */}
        {targetHints.slice(visibleHints).map((_, index) => (
          <div
            key={`locked-${index}`}
            className="flex items-center gap-2 p-2 rounded-lg bg-zinc-800/30 border border-zinc-700/50"
          >
            {/* Locked Number */}
            <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-zinc-700 text-zinc-500 flex-shrink-0">
              🔒
            </span>
            
            {/* Locked Text */}
            <span className="text-sm text-zinc-600 italic">
              Hint locked
            </span>
          </div>
        ))}
      </div>
      
      {/* Next Hint Indicator */}
      {hasMoreHints && wrongGuessCount > 0 && (
        <motion.div 
          className="mt-3 text-xs text-zinc-500 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {nextHintIn === settings.extraHintInterval ? (
            <span>Keep guessing to unlock more hints!</span>
          ) : (
            <span>
              Next hint in <span className="text-primary font-bold">{nextHintIn}</span> wrong {nextHintIn === 1 ? 'guess' : 'guesses'}
            </span>
          )}
        </motion.div>
      )}
      
      {/* All hints revealed */}
      {!hasMoreHints && targetHints.length > 3 && (
        <div className="mt-3 text-xs text-zinc-600 text-center">
          ✨ All hints revealed!
        </div>
      )}
    </motion.div>
  );
};

export default HintPanel;
