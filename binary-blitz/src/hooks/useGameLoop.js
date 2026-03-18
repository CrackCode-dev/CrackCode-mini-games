// Manages the game timer - ticks every second
// Uses React's useEffect for the interval

import { useEffect, useRef } from 'react';
import useGameStore, { GAME_STATES } from '../stores/gameStore';

/*
Starts a 1-second interval when game is playing
Pauses when game is paused or frozen
Cleans up the interval when game ends
returns {Object} - Timer state and controls
*/
const useGameLoop = () => {
  // Get state and actions from store
  const gameState = useGameStore(state => state.gameState);
  const isFrozen = useGameStore(state => state.isFrozen);
  const tick = useGameStore(state => state.tick);
  
  // Ref to store interval ID 
  const intervalRef = useRef(null);
  
  // Effect runs when gameState or isFrozen changes
  useEffect(() => {
    // Only run timer when game is playing and not frozen
    if (gameState === GAME_STATES.PLAYING && !isFrozen) {
      // Start the interval - calls tick() every 2 second
      intervalRef.current = setInterval(() => {
        tick();
      }, 2000);
    }
    
    // Cleanup function - runs when effect re-runs or component unmounts
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [gameState, isFrozen, tick]);
  
  // Return current interval state
  return {
    isRunning: intervalRef.current !== null
  };
};

export default useGameLoop;
