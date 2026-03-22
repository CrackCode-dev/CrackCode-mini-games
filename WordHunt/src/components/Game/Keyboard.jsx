// ==============================================
// KEYBOARD COMPONENT
// ==============================================
// Virtual keyboard with color-coded keys

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { GAME_CONFIG } from '../../constants/gameConfig';
import { playType, playBackspace, playClick } from '../../utils/soundManager';

const { CELL_STATE } = GAME_CONFIG;

/**
 * Keyboard Component
 * 
 * Displays a virtual keyboard with:
 * - Color-coded keys based on guess results
 * - Click/tap support for mobile
 * - Enter and Backspace keys
 */
const Keyboard = () => {
  // Get state and actions from store
  const keyboardState = useGameStore(state => state.keyboardState);
  const addLetter = useGameStore(state => state.addLetter);
  const removeLetter = useGameStore(state => state.removeLetter);
  const submitGuess = useGameStore(state => state.submitGuess);
  const isRevealing = useGameStore(state => state.isRevealing);

  const { KEYBOARD } = GAME_CONFIG;

  // Handle key press
  const handleKeyPress = (key) => {
    if (isRevealing) return;

    if (key === 'ENTER') {
      playClick();
      submitGuess();
    } else if (key === 'BACK') {
      playBackspace();
      removeLetter();
    } else {
      playType();
      addLetter(key);
    }
  };

  // Get key styling based on state
  const getKeyClass = (key) => {
    const state = keyboardState[key];

    switch (state) {
      case CELL_STATE.CORRECT:
        return 'key-correct';
      case CELL_STATE.PRESENT:
        return 'key-present';
      case CELL_STATE.ABSENT:
        return 'key-absent';
      default:
        return 'key-default';
    }
  };

  // Render a single key
  const renderKey = (key) => {
    const isActionKey = key === 'ENTER' || key === 'BACK';
    const displayText = key === 'BACK' ? '⌫' : key;

    return (
      <motion.button
        key={key}
        className={`key ${isActionKey ? 'key-action' : getKeyClass(key)}`}
        onClick={() => handleKeyPress(key)}
        whileTap={{ scale: 0.95 }}
        disabled={isRevealing}
      >
        {displayText}
      </motion.button>
    );
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-lg mx-auto px-2">
      {/* Row 1: Q-P */}
      <div className="flex gap-1.5 justify-center">
        {KEYBOARD.ROW_1.map(key => renderKey(key))}
      </div>

      {/* Row 2: A-L */}
      <div className="flex gap-1.5 justify-center">
        {KEYBOARD.ROW_2.map(key => renderKey(key))}
      </div>

      {/* Row 3: Enter, Z-M, Backspace */}
      <div className="flex gap-1.5 justify-center">
        {KEYBOARD.ROW_3.map(key => renderKey(key))}
      </div>
    </div>
  );
};

export default Keyboard;
