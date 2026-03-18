import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import useGameLoop from '../../hooks/useGameLoop';
import useKeyboard from '../../hooks/useKeyboard';
import useSound from '../../hooks/useSound';

// Game Components
import Timer from './Timer';
import NumberDisplay from './NumberDisplay';
import ConversionType from './ConversionType';
import AnswerInput from './AnswerInput';

// UI Components
import ScoreBoard from '../UI/ScoreBoard';
import StreakMeter from '../UI/StreakMeter';

// Effect Components
import ScreenShake from '../Effects/ScreenShake';
import ParticleExplosion from '../Effects/ParticleExplosion';

const GameBoard = () => {
  // Start the game loop (timer)
  useGameLoop();
  
  // Get state from store
  const isShaking = useGameStore(state => state.isShaking);
  const showCelebration = useGameStore(state => state.showCelebration);
  const streak = useGameStore(state => state.streak);
  const userInput = useGameStore(state => state.userInput);
  const submitAnswer = useGameStore(state => state.submitAnswer);
  const pauseGame = useGameStore(state => state.pauseGame);
  const gameState = useGameStore(state => state.gameState);
  const resumeGame = useGameStore(state => state.resumeGame);
  const difficulty = useGameStore(state => state.difficulty);
  
  // Sound effects
  const { playCorrect, playWrong, playStreak } = useSound();
  
  // Set up keyboard controls
  useKeyboard({
    onSubmit: () => {
      if (userInput.trim()) {
        submitAnswer(userInput);
      }
    }
  });
  
  // Play sounds on state changes
  useEffect(() => {
    if (showCelebration) {
      playCorrect();
      // Play streak sound for milestones
      if (streak === 3 || streak === 5 || streak === 10 || streak === 20) {
        setTimeout(playStreak, 100);
      }
    }
  }, [showCelebration, streak, playCorrect, playStreak]);
  
  useEffect(() => {
    if (isShaking) {
      playWrong();
    }
  }, [isShaking, playWrong]);
  
  return (
    <ScreenShake isShaking={isShaking} className="min-h-screen relative z-10">
      <div className="container mx-auto px-4 py-6 flex flex-col min-h-screen">
        
        {/* Top Bar - Timer, Score, and Pause */}
        <motion.div 
          className="flex justify-between items-start mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Timer (Left) */}
          <Timer />
          
          {/* Score and Streak (Right) */}
          <div className="flex flex-col items-end gap-2">
            <ScoreBoard />
            
            {/* Pause Button */}
            <motion.button
              onClick={pauseGame}
              className="
                px-4 py-2 rounded-lg
                border border-gray-600 text-gray-400
                hover:border-cyber-500 hover:text-cyber-500
                font-mono text-sm uppercase tracking-wide
                transition-colors
              "
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ⏸ Pause
            </motion.button>
          </div>
        </motion.div>
        
        {/* Main Game Area */}
        <div className="flex-1 flex flex-col items-center justify-center relative">
          
          {/* Particle Celebration Effect */}
          <ParticleExplosion 
            trigger={showCelebration} 
            count={15}
            x="50%"
            y="30%"
          />
          
          {/* Difficulty Badge */}
          <motion.div
            className="absolute top-0 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="px-3 py-1 bg-dark-200 rounded-full text-xs font-mono text-gray-500 uppercase">
              {difficulty} Mode
            </div>
          </motion.div>
          
          {/* Conversion Type Indicator */}
          <ConversionType />
          
          {/* Number to Convert */}
          <div className="my-8">
            <NumberDisplay />
          </div>
          
          {/* Answer Input */}
          <AnswerInput />
          
          {/* Streak Meter */}
          <div className="mt-8 w-full max-w-md">
            <StreakMeter />
          </div>
        </div>
        
        {/* Bottom Info */}
        <motion.div 
          className="text-center text-gray-600 text-xs font-mono py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-neon-green">+{streak > 0 ? `${100 + streak * 50}` : '100'}</span> points per correct answer
          {' • '}
          <span className="text-neon-red">-3 sec</span> for wrong answers
        </motion.div>
      </div>
      
      {/* Pause Overlay */}
      <AnimatePresence>
        {gameState === 'PAUSED' && (
          <motion.div
            className="fixed inset-0 bg-dark-500/90 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h2 className="text-4xl font-display font-bold text-cyber-500 mb-8">
                PAUSED
              </h2>
              
              <motion.button
                onClick={resumeGame}
                className="
                  px-8 py-4 rounded-lg
                  bg-cyber-500 text-dark-500
                  font-display font-bold text-xl uppercase tracking-wider
                  hover:shadow-neon-cyan
                "
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Resume Game
              </motion.button>
              
              <div className="mt-4 text-gray-500 text-sm font-mono">
                Press <kbd className="px-2 py-1 bg-dark-200 rounded">ESC</kbd> to resume
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenShake>
  );
};

export default GameBoard;
