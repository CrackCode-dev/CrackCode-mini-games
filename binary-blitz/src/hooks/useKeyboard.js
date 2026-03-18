// Handles keyboard shortcuts and input

import { useEffect, useCallback } from 'react';
import useGameStore, { GAME_STATES } from '../stores/gameStore';
/*
Enter: Submit answer
Escape: Pause/Resume game
Tab: Skip question (when playing)
Space: Start game (from menu)

 */
const useKeyboard = ({ onSubmit } = {}) => {
  // Get state from store
  const gameState = useGameStore(state => state.gameState);
  const pauseGame = useGameStore(state => state.pauseGame);
  const resumeGame = useGameStore(state => state.resumeGame);
  const startGame = useGameStore(state => state.startGame);
  const skipQuestion = useGameStore(state => state.skipQuestion);
  
  // Handle keydown events
  const handleKeyDown = useCallback((event) => {
    // Get current game state
    const state = gameState;
    
    switch (event.key) {
      case 'Enter':
        // Submit answer if playing
        if (state === GAME_STATES.PLAYING && onSubmit) {
          event.preventDefault();
          onSubmit();
        }
        // Start game if idle
        if (state === GAME_STATES.IDLE) {
          event.preventDefault();
          startGame();
        }
        // Restart if game over
        if (state === GAME_STATES.GAMEOVER) {
          event.preventDefault();
          startGame();
        }
        break;
        
      case 'Escape':
        // Toggle pause
        if (state === GAME_STATES.PLAYING) {
          event.preventDefault();
          pauseGame();
        } else if (state === GAME_STATES.PAUSED) {
          event.preventDefault();
          resumeGame();
        }
        break;
        
      case 'Tab':
        // Skip question if playing (with penalty)
        if (state === GAME_STATES.PLAYING) {
          event.preventDefault();
          skipQuestion();
        }
        break;
        
      case ' ':
        // Space to start (only from menu)
        if (state === GAME_STATES.IDLE) {
          event.preventDefault();
          startGame();
        }
        break;
        
      default:
        // so Don't interfere with other keys
        break;
    }
  }, [gameState, onSubmit, pauseGame, resumeGame, startGame, skipQuestion]);
  
  // Set up event listener
  useEffect(() => {
    // Add listener to window
    window.addEventListener('keydown', handleKeyDown);
    
    // Cleanup on unmount
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
  
  // Return nothing 
  return null;
};

export default useKeyboard;
