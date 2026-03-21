// useKeyboard HOOK
// Keyboard shortcut handling for the game

import { useEffect, useCallback } from 'react';
import useGameStore, { GAME_STATES } from '../stores/gameStore';

/**
 * Custom hook for keyboard controls
 * Shortcuts:
 * - 1, 2, 3, 4: Select answer options
 * - ESC: Pause/Resume
 * - ENTER/SPACE: Start game / Select
 */
const useKeyboard = () => {
  const gameState = useGameStore(state => state.gameState);
  const pauseGame = useGameStore(state => state.pauseGame);
  const resumeGame = useGameStore(state => state.resumeGame);
  const startGame = useGameStore(state => state.startGame);
  const answerQuestion = useGameStore(state => state.answerQuestion);
  const currentQuestion = useGameStore(state => state.currentQuestion);
  
  const handleKeyDown = useCallback((event) => {
    switch (event.key) {
      case 'Escape':
        if (gameState === GAME_STATES.PLAYING || gameState === GAME_STATES.ANSWERING) {
          event.preventDefault();
          pauseGame();
        } else if (gameState === GAME_STATES.PAUSED) {
          event.preventDefault();
          resumeGame();
        }
        break;
        
      case 'Enter':
      case ' ':
        if (gameState === GAME_STATES.IDLE || gameState === GAME_STATES.GAMEOVER) {
          event.preventDefault();
          startGame();
        }
        break;
        
      case '1':
      case '2':
      case '3':
      case '4':
        if (gameState === GAME_STATES.ANSWERING && currentQuestion) {
          event.preventDefault();
          const index = parseInt(event.key, 10) - 1;
          if (index < currentQuestion.options.length) {
            answerQuestion(index);
          }
        }
        break;
        
      default:
        break;
    }
  }, [gameState, pauseGame, resumeGame, startGame, answerQuestion, currentQuestion]);
  
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
  
  return null;
};

export default useKeyboard;
