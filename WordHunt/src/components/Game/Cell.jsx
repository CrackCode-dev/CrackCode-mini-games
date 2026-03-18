// ==============================================
// CELL COMPONENT
// ==============================================
// Individual cell in the word grid

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GAME_CONFIG } from '../../constants/gameConfig';

const { CELL_STATE } = GAME_CONFIG;

/**
 * Cell Component
 * 
 * Displays a single letter cell with:
 * - Appropriate background color based on state
 * - Flip animation when revealing
 * - Pop animation when typing
 * 
 * @param {Object} props
 * @param {string} props.letter - Letter in the cell
 * @param {string} props.state - Cell state (empty, filled, correct, present, absent)
 * @param {number} props.index - Cell index (for animation delay)
 * @param {boolean} props.isRevealing - Whether this row is being revealed
 * @param {boolean} props.isActive - Whether this is the active row
 */
const Cell = ({ letter, state, index = 0, isRevealing = false, isActive = false }) => {
  // Local state for flip animation
  const [isFlipping, setIsFlipping] = useState(false);
  const [showResult, setShowResult] = useState(false);
  
  // Trigger flip animation when revealing
  useEffect(() => {
    if (isRevealing && state !== CELL_STATE.EMPTY && state !== CELL_STATE.FILLED) {
      const flipDelay = index * GAME_CONFIG.ANIMATION.FLIP_DELAY;
      
      // Start flip
      const flipTimer = setTimeout(() => {
        setIsFlipping(true);
      }, flipDelay);
      
      // Show result color at midpoint of flip
      const colorTimer = setTimeout(() => {
        setShowResult(true);
      }, flipDelay + GAME_CONFIG.ANIMATION.FLIP_DURATION / 2);
      
      // End flip
      const endTimer = setTimeout(() => {
        setIsFlipping(false);
      }, flipDelay + GAME_CONFIG.ANIMATION.FLIP_DURATION);
      
      return () => {
        clearTimeout(flipTimer);
        clearTimeout(colorTimer);
        clearTimeout(endTimer);
      };
    }
  }, [isRevealing, state, index]);
  
  // Reset showResult when state changes back to filled/empty
  useEffect(() => {
    if (state === CELL_STATE.EMPTY || state === CELL_STATE.FILLED) {
      setShowResult(false);
      setIsFlipping(false);
    }
    // If state is already a result state (from previous submission), show it
    if (state === CELL_STATE.CORRECT || state === CELL_STATE.PRESENT || state === CELL_STATE.ABSENT) {
      if (!isRevealing) {
        setShowResult(true);
      }
    }
  }, [state, isRevealing]);
  
  // Get CSS class based on state
  const getStateClass = () => {
    // During flip or after reveal, show the result color
    if (showResult || (!isRevealing && state !== CELL_STATE.EMPTY && state !== CELL_STATE.FILLED)) {
      switch (state) {
        case CELL_STATE.CORRECT:
          return 'bg-correct border-correct text-white';
        case CELL_STATE.PRESENT:
          return 'bg-present border-present text-white';
        case CELL_STATE.ABSENT:
          return 'bg-absent border-absent text-white';
        default:
          break;
      }
    }
    
    // Before reveal
    if (state === CELL_STATE.FILLED || letter) {
      return 'bg-cell-filled border-zinc-500 text-white';
    }
    
    return 'bg-dark-200 border-cell-border text-white';
  };
  
  // Active cell styling
  const activeClass = isActive && !letter ? 'border-primary animate-pulse' : '';
  
  return (
    <motion.div
      className={`cell border-2 ${getStateClass()} ${activeClass}`}
      initial={false}
      animate={{
        rotateX: isFlipping ? [0, 90, 0] : 0,
        scale: letter && !isFlipping && state === CELL_STATE.FILLED ? [1, 1.1, 1] : 1,
      }}
      transition={{
        rotateX: { duration: 0.6, times: [0, 0.5, 1] },
        scale: { duration: 0.1 },
      }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <span className="font-mono font-bold">{letter}</span>
    </motion.div>
  );
};

export default Cell;
