// ==============================================
// APP COMPONENT
// ==============================================
// Main application component

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useGameStore from './stores/gameStore';
import { GAME_CONFIG } from './constants/gameConfig';

const { GAME_STATE } = GAME_CONFIG;

// Components
import StartScreen from './components/UI/StartScreen';
import GameBoard from './components/Game/GameBoard';

/**
 * App Component
 * 
 * Handles routing between:
 * - Start screen (IDLE state)
 * - Game board (PLAYING, WON, LOST states)
 */
const App = () => {
  const gameState = useGameStore(state => state.gameState);
  const loadStats = useGameStore(state => state.loadStats);
  
  // Load stats on mount
  useEffect(() => {
    loadStats();
  }, [loadStats]);
  
  // Render appropriate screen
  const renderScreen = () => {
    if (gameState === GAME_STATE.IDLE) {
      return <StartScreen key="start" />;
    }
    return <GameBoard key="game" />;
  };
  
  return (
    <div className="min-h-screen bg-dark-500">
      <AnimatePresence mode="wait">
        <motion.div
          key={gameState === GAME_STATE.IDLE ? 'start' : 'game'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default App;
