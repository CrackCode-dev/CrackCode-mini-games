// GAME OVER SCREEN COMPONENT
// Shown when server health reaches zero

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import useSound from '../../hooks/useSound';

/**
 * GameOverScreen Component
 * Shows:
 * - Game over message
 * - Final score and stats
 * - High score indicator
 * - Play again button
 */
const GameOverScreen = () => {
  // Get state from store
  const score = useGameStore(state => state.score);
  const bugsKilled = useGameStore(state => state.bugsKilled);
  const questionsCorrect = useGameStore(state => state.questionsCorrect);
  const questionsWrong = useGameStore(state => state.questionsWrong);
  const currentWave = useGameStore(state => state.currentWave);
  const isNewHighScore = useGameStore(state => state.isNewHighScore);
  const difficulty = useGameStore(state => state.difficulty);
  
  // Get actions
  const startGame = useGameStore(state => state.startGame);
  const resetGame = useGameStore(state => state.resetGame);
  
  // Sound effects
  const { playGameOver, playClick } = useSound();
  
  // Play game over sound
  useEffect(() => {
    playGameOver();
  }, [playGameOver]);
  
  // Calculate accuracy
  const totalQuestions = questionsCorrect + questionsWrong;
  const accuracy = totalQuestions > 0 
    ? Math.round((questionsCorrect / totalQuestions) * 100) 
    : 0;
  
  // Handle play again
  const handlePlayAgain = () => {
    playClick();
    startGame();
  };
  
  // Handle main menu
  const handleMainMenu = () => {
    playClick();
    resetGame();
  };
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 grid-background">
      <motion.div
        className="text-center max-w-lg w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Game Over Title */}
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-red-500 mb-2"
              style={{ textShadow: '0 0 20px #ff3333' }}>
            SYSTEM
          </h1>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-red-400"
              style={{ textShadow: '0 0 20px #ff3333' }}>
            BREACHED
          </h1>
          <div className="text-5xl mt-4">💥🖥️💥</div>
        </motion.div>
        
        {/* New High Score Banner */}
        {isNewHighScore && (
          <motion.div
            variants={itemVariants}
            className="mb-6 px-6 py-3 bg-yellow-500/20 border border-yellow-500 rounded-lg inline-block"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            <span className="text-yellow-400 font-display font-bold text-xl">
              🏆 NEW HIGH SCORE! 🏆
            </span>
          </motion.div>
        )}
        
        {/* Final Score */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="text-gray-500 text-sm font-mono uppercase tracking-widest mb-2">
            Final Score
          </div>
          <motion.div
            className="text-5xl md:text-7xl font-display font-bold text-green-400"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
            style={{ textShadow: '0 0 20px #00ff88' }}
          >
            {score.toLocaleString()}
          </motion.div>
        </motion.div>
        
        {/* Stats Grid */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {/* Wave Reached */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-400">{currentWave}</div>
            <div className="text-xs text-gray-500 font-mono uppercase">Wave</div>
          </div>
          
          {/* Bugs Killed */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-red-400">{bugsKilled}</div>
            <div className="text-xs text-gray-500 font-mono uppercase">Bugs 💀</div>
          </div>
          
          {/* Accuracy */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-400">{accuracy}%</div>
            <div className="text-xs text-gray-500 font-mono uppercase">Accuracy</div>
          </div>
          
          {/* Questions */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-yellow-400">
              {questionsCorrect}/{totalQuestions}
            </div>
            <div className="text-xs text-gray-500 font-mono uppercase">Correct</div>
          </div>
        </motion.div>
        
        {/* Performance Message */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="text-gray-400 font-mono text-sm">
            {accuracy >= 80 ? '🌟 Excellent debugging skills!' :
             accuracy >= 60 ? '💪 Good job, keep practicing!' :
             accuracy >= 40 ? '📚 Review your fundamentals!' :
             '🔧 Time to hit the books!'}
          </p>
        </motion.div>
        
        {/* Action Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            onClick={handlePlayAgain}
            className="btn-primary px-8 py-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🔄 Play Again
          </motion.button>
          
          <motion.button
            onClick={handleMainMenu}
            className="px-8 py-3 border-2 border-gray-600 rounded-lg
                       text-gray-400 hover:border-green-500 hover:text-green-400
                       font-display font-bold uppercase tracking-wider transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🏠 Main Menu
          </motion.button>
        </motion.div>
        
        {/* Keyboard Hint */}
        <motion.div 
          variants={itemVariants}
          className="mt-6 text-gray-600 text-xs font-mono"
        >
          Press <kbd className="px-2 py-1 bg-gray-800 rounded">ENTER</kbd> to play again
        </motion.div>
        
        {/* Tip */}
        <motion.div 
          variants={itemVariants}
          className="mt-8 text-gray-600 text-xs font-mono"
        >
          💡 Tip: Answer questions faster to destroy bugs before they reach the server!
        </motion.div>
      </motion.div>
    </div>
  );
};

export default GameOverScreen;
