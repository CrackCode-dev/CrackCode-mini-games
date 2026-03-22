// BATTLEFIELD COMPONENT
// Main game area containing all game elements

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore, { GAME_STATES } from '../../stores/gameStore';
import useGameLoop from '../../hooks/useGameLoop';
import useKeyboard from '../../hooks/useKeyboard';
import useSound from '../../hooks/useSound';

// Game Components
import Bug from './Bug';
import Server from './Server';
import Turret from './Turret';
import LaserBeam from './LaserBeam';
import QuestionPanel from './QuestionPanel';

// UI Components
import WaveIndicator from '../UI/WaveIndicator';
import ScoreDisplay from '../UI/ScoreDisplay';
import PauseMenu from '../UI/PauseMenu';

/**
 * Battlefield Component
 * The main game area that contains:
 * - Bugs (enemies)
 * - Server (defend this)
 * - Turret (shoots bugs)
 * - Laser beams (attack effects)
 * - Question panels
 * - Score and wave displays
 */
const Battlefield = () => {
  // Start the game loop
  useGameLoop();
  
  // Set up keyboard controls
  useKeyboard();
  
  // Get state from store
  const gameState = useGameStore(state => state.gameState);
  const bugs = useGameStore(state => state.bugs);
  const targetBugId = useGameStore(state => state.targetBugId);
  const showExplosion = useGameStore(state => state.showExplosion);
  const showDamageOverlay = useGameStore(state => state.showDamageOverlay);
  const isShaking = useGameStore(state => state.isShaking);
  const currentWave = useGameStore(state => state.currentWave);
  const pauseGame = useGameStore(state => state.pauseGame);
  
  // Sound effects
  const { playExplosion, playLaser, playDamage, playWave } = useSound();
  
  // Play sound effects
  useEffect(() => {
    if (showExplosion) {
      playExplosion();
    }
  }, [showExplosion, playExplosion]);
  
  useEffect(() => {
    if (targetBugId) {
      playLaser();
    }
  }, [targetBugId, playLaser]);
  
  useEffect(() => {
    if (showDamageOverlay) {
      playDamage();
    }
  }, [showDamageOverlay, playDamage]);
  
  // Play wave sound when wave changes
  useEffect(() => {
    if (currentWave > 0) {
      playWave();
    }
  }, [currentWave, playWave]);
  
  return (
    <motion.div
      className={`
        relative w-full h-screen overflow-hidden
        grid-background
        ${isShaking ? 'animate-shake' : ''}
      `}
      animate={isShaking ? { x: [-5, 5, -5, 5, 0] } : {}}
      transition={{ duration: 0.3 }}
    >
      {/* Top Bar - Score and Wave Info */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex justify-between items-start">
        <WaveIndicator />
        <div className="flex items-center gap-4">
          <ScoreDisplay />
          <motion.button
            onClick={pauseGame}
            className="px-4 py-2 bg-gray-800/50 border border-gray-600 rounded-lg
                       text-gray-400 hover:text-white hover:border-green-500
                       font-mono text-sm transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ⏸ Pause
          </motion.button>
        </div>
      </div>
      
      {/* Game Area */}
      <div className="relative w-full h-full">
        {/* Server */}
        <Server />
        
        {/* Turret */}
        <Turret />
        
        {/* Laser Beam */}
        <LaserBeam />
        
        {/* Bugs */}
        <AnimatePresence>
          {bugs.filter(b => b.isAlive).map(bug => (
            <Bug 
              key={bug.id} 
              bug={bug} 
              isTarget={bug.id === targetBugId}
            />
          ))}
        </AnimatePresence>
        
        {/* Explosion Effect */}
        <AnimatePresence>
          {showExplosion && (
            <motion.div
              className="explosion"
              style={{
                left: `${showExplosion.x}%`,
                top: `${showExplosion.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </AnimatePresence>
        
        {/* Path indicator (dotted line from spawn to server) */}
        <div 
          className="absolute top-1/2 left-5 right-20 border-t-2 border-dashed border-gray-800 opacity-30"
          style={{ transform: 'translateY(-50%)' }}
        />
      </div>
      
      {/* Question Panel Overlay */}
      <QuestionPanel />
      
      {/* Pause Menu Overlay */}
      {gameState === GAME_STATES.PAUSED && <PauseMenu />}
      
      {/* Damage Overlay */}
      <AnimatePresence>
        {showDamageOverlay && (
          <motion.div
            className="damage-overlay"
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>
      
      {/* Bottom Info Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-4">
        <div className="flex justify-between items-center text-xs font-mono text-gray-600">
          <div>
            <span className="text-green-500">●</span> Correct = Destroy Bug
            <span className="mx-3">|</span>
            <span className="text-red-500">●</span> Wrong = Bug Advances
          </div>
          <div>
            Press <kbd className="px-2 py-1 bg-gray-800 rounded">ESC</kbd> to pause
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Battlefield;
