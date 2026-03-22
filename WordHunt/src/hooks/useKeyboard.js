// useKeyboard HOOK
// Handles physical keyboard input

import { useEffect, useCallback } from 'react';
import useGameStore from '../stores/gameStore';
import { GAME_CONFIG } from '../constants/gameConfig';
import { playType, playBackspace, playClick } from '../utils/soundManager';

const { GAME_STATE } = GAME_CONFIG;

/**
 * Custom hook for keyboard input handling
 */
const useKeyboard = () => {
  const gameState = useGameStore(state => state.gameState);
  const addLetter = useGameStore(state => state.addLetter);
  const removeLetter = useGameStore(state => state.removeLetter);
  const submitGuess = useGameStore(state => state.submitGuess);
  const startGame = useGameStore(state => state.startGame);

  const handleKeyDown = useCallback((event) => {
    // Ignore if typing in an input field
    if (event.target.tagName === 'INPUT') return;

    const key = event.key.toUpperCase();

    // Start game with Enter from menu
    if (gameState === GAME_STATE.IDLE) {
      if (key === 'ENTER' || key === ' ') {
        event.preventDefault();
        playClick();
        startGame();
      }
      return;
    }

    // Game controls
    if (gameState === GAME_STATE.PLAYING) {
      if (key === 'ENTER') {
        event.preventDefault();
        playClick();
        submitGuess();
      } else if (key === 'BACKSPACE') {
        event.preventDefault();
        playBackspace();
        removeLetter();
      } else if (/^[A-Z]$/.test(key)) {
        event.preventDefault();
        playType();
        addLetter(key);
      }
    }

    // Play again after game over
    if (gameState === GAME_STATE.WON || gameState === GAME_STATE.LOST) {
      if (key === 'ENTER') {
        event.preventDefault();
        playClick();
        startGame();
      }
    }
  }, [gameState, addLetter, removeLetter, submitGuess, startGame]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};

export default useKeyboard;
