// useGameLoop HOOK
// Main game loop - handles bug movement, spawning, and wave logic

import { useEffect, useRef } from 'react';
import useGameStore, { GAME_STATES } from '../stores/gameStore';
import { GAME_CONFIG } from '../constants/gameConfig';

/**
 * Custom hook that runs the main game loop
 * Handles:
 * - Bug movement (60fps)
 * - Bug spawning (every few seconds)
 * - Wave completion checks
 * - Question prompts
 */
const useGameLoop = () => {
  // Get state and actions from store
  const gameState = useGameStore(state => state.gameState);
  const isWaveActive = useGameStore(state => state.isWaveActive);
  const bugs = useGameStore(state => state.bugs);
  const bugsSpawnedInWave = useGameStore(state => state.bugsSpawnedInWave);
  const currentWave = useGameStore(state => state.currentWave);
  const currentQuestion = useGameStore(state => state.currentQuestion);
  
  const moveBugs = useGameStore(state => state.moveBugs);
  const spawnBug = useGameStore(state => state.spawnBug);
  const checkWaveComplete = useGameStore(state => state.checkWaveComplete);
  const showQuestion = useGameStore(state => state.showQuestion);
  
  // Refs for intervals
  const gameLoopRef = useRef(null);
  const spawnIntervalRef = useRef(null);
  const questionIntervalRef = useRef(null);
  
  // Main game loop (60fps for smooth movement)
  useEffect(() => {
    if (gameState === GAME_STATES.PLAYING) {
      gameLoopRef.current = setInterval(() => {
        moveBugs();
        checkWaveComplete();
      }, 16); // ~60fps
    }
    
    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameState, moveBugs, checkWaveComplete]);
  
  // Bug spawning interval
  useEffect(() => {
    if (gameState === GAME_STATES.PLAYING && isWaveActive) {
      // Spawn first bug immediately
      spawnBug();
      
      // Then spawn at intervals
      spawnIntervalRef.current = setInterval(() => {
        spawnBug();
      }, GAME_CONFIG.WAVES.SPAWN_INTERVAL);
    }
    
    return () => {
      if (spawnIntervalRef.current) {
        clearInterval(spawnIntervalRef.current);
      }
    };
  }, [gameState, isWaveActive, currentWave, spawnBug]);
  
  // Question prompts (every few seconds when bugs are present)
  useEffect(() => {
    if (gameState === GAME_STATES.PLAYING && bugs.length > 0 && !currentQuestion) {
      questionIntervalRef.current = setInterval(() => {
        const state = useGameStore.getState();
        // Only show question if playing and bugs exist
        if (state.gameState === GAME_STATES.PLAYING && state.bugs.length > 0) {
          showQuestion();
        }
      }, 3000); // Show question every 3 seconds
    }
    
    return () => {
      if (questionIntervalRef.current) {
        clearInterval(questionIntervalRef.current);
      }
    };
  }, [gameState, bugs.length, currentQuestion, showQuestion]);
  
  return null;
};

export default useGameLoop;
