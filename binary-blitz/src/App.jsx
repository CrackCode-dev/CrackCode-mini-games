import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useGameStore, { GAME_STATES } from './stores/gameStore';

// Screen Components
import StartScreen from './components/UI/StartScreen';
import GameBoard from './components/Game/GameBoard';
import GameOverScreen from './components/UI/GameOverScreen';

// Effect Components
import MatrixRain from './components/Effects/MatrixRain';

/*

 Routing between game screens based on game state
 Background effects (Matrix rain)
 Screen transitions
 */
const App = () => {
  // Get current game state from store
  const gameState = useGameStore(state => state.gameState);
  
  /*
   Render the appropriate screen based on game state
   */
  const renderScreen = () => {
    switch (gameState) {
      case GAME_STATES.IDLE:
        // Show start/menu screen
        return <StartScreen key="start" />;
        
      case GAME_STATES.PLAYING:
      case GAME_STATES.PAUSED:
        // Show game board (handles both playing and paused)
        return <GameBoard key="game" />;
        
      case GAME_STATES.GAMEOVER:
        // Show game over/results screen
        return <GameOverScreen key="gameover" />;
        
      default:
        // Fallback to start screen
        return <StartScreen key="start" />;
    }
  };
  
  return (
    <div className="min-h-screen bg-dark-500 text-white overflow-hidden relative">
      {/* Background Matrix Rain Effect */}
      <MatrixRain />
      
      {/* Scanline Overlay for CRT effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,0.3) 1px, rgba(0,0,0,0.3) 2px)'
        }}
      />
      
      {/* Vignette Effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0,0,0,0.5) 100%)'
        }}
      />
      
      {/* Main Content with Animated Transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={gameState}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {/* Footer Credit */}
      <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 z-50">
        <div className="text-gray-700 text-xs font-mono">
          Binary Blitz • CrackCode
        </div>
      </div>
    </div>
  );
};

export default App;
