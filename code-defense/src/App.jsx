// ==============================================
// APP COMPONENT - Main Application Entry
// ==============================================
// Root component that handles screen routing

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useGameStore, { GAME_STATES } from './stores/gameStore';

// Screen Components
import StartScreen from './components/UI/StartScreen';
import Battlefield from './components/Game/Battlefield';
import GameOverScreen from './components/UI/GameOverScreen';

/**
 * App Component
 * 
 * Handles routing between game screens:
 * - IDLE: Start/Menu screen
 * - PLAYING/PAUSED/ANSWERING: Battlefield
 * - GAMEOVER: Game Over screen
 */
const App = () => {
  // Get current game state
  const gameState = useGameStore(state => state.gameState);
  
  /**
   * Render appropriate screen based on game state
   */
  const renderScreen = () => {
    switch (gameState) {
      case GAME_STATES.IDLE:
        return <StartScreen key="start" />;
        
      case GAME_STATES.PLAYING:
      case GAME_STATES.PAUSED:
      case GAME_STATES.ANSWERING:
        return <Battlefield key="game" />;
        
      case GAME_STATES.GAMEOVER:
        return <GameOverScreen key="gameover" />;
        
      default:
        return <StartScreen key="start" />;
    }
  };
  
  return (
    <div className="min-h-screen bg-dark-500 text-white overflow-hidden">
      {/* Animated Screen Transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={gameState}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {/* Footer Credit */}
      <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
        <div className="text-gray-700 text-xs font-mono">
          Code Defense • CrackCode
        </div>
      </div>
    </div>
  );
};

export default App;
