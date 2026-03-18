import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { getHighScore, calculateAccuracy } from '../../utils/scoring';
import GlitchText from '../Effects/GlitchText';
import useSound from '../../hooks/useSound';

/**
Final score (with new high score celebration)
Game statistics (correct, wrong, accuracy, max streak)
Play again button
Return to menu option
 */
const GameOverScreen = () => {
  // Get state from store
  const score = useGameStore(state => state.score);
  const stats = useGameStore(state => state.stats);
  const maxStreak = useGameStore(state => state.maxStreak);
  const difficulty = useGameStore(state => state.difficulty);
  const isNewHighScore = useGameStore(state => state.isNewHighScore);
  
  // Get actions
  const startGame = useGameStore(state => state.startGame);
  const resetGame = useGameStore(state => state.resetGame);
  
  // Sound hook
  const { playGameOver, playHighScore, playClick } = useSound();
  
  // Get high score
  const highScore = getHighScore(difficulty);
  
  // Calculate accuracy
  const accuracy = calculateAccuracy(stats.correct, stats.questionsAnswered);
  
  // Play appropriate sound on mount
  useEffect(() => {
    if (isNewHighScore) {
      playHighScore();
    } else {
      playGameOver();
    }
  }, [isNewHighScore, playGameOver, playHighScore]);
  
  // Handle play again
  const handlePlayAgain = () => {
    playClick();
    startGame();
  };
  
  // Handle return to menu
  const handleMenu = () => {
    playClick();
    resetGame();
  };
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };
  
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen p-4 relative z-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Game Over Title */}
      <motion.div variants={itemVariants} className="mb-6 text-center">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-2">
          <GlitchText 
            text="GAME OVER" 
            className={isNewHighScore ? 'text-neon-pink' : 'text-cyber-500'} 
          />
        </h1>
        
        {/* New High Score Banner */}
        {isNewHighScore && (
          <motion.div
            className="mt-4 px-6 py-2 bg-neon-pink/20 border border-neon-pink rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <span className="text-neon-pink font-display font-bold text-xl">
              🏆 NEW HIGH SCORE! 🏆
            </span>
          </motion.div>
        )}
      </motion.div>
      
      {/* Final Score */}
      <motion.div 
        variants={itemVariants}
        className="mb-8 text-center"
      >
        <div className="text-gray-500 text-sm font-mono mb-2 uppercase tracking-widest">
          Final Score
        </div>
        <motion.div 
          className="text-6xl md:text-8xl font-display font-bold"
          style={{
            background: 'linear-gradient(90deg, #00d4ff, #ff00ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
          animate={isNewHighScore ? {
            textShadow: [
              '0 0 20px #ff00ff',
              '0 0 40px #00d4ff',
              '0 0 20px #ff00ff'
            ]
          } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {score.toLocaleString()}
        </motion.div>
      </motion.div>
      
      {/* Statistics Grid */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 w-full max-w-2xl"
      >
        {/* Correct Answers */}
        <div className="bg-dark-200 rounded-lg p-4 text-center border border-green-500/30">
          <div className="text-2xl font-bold text-neon-green">
            {stats.correct}
          </div>
          <div className="text-xs text-gray-500 font-mono uppercase">
            Correct
          </div>
        </div>
        
        {/* Wrong Answers */}
        <div className="bg-dark-200 rounded-lg p-4 text-center border border-red-500/30">
          <div className="text-2xl font-bold text-neon-red">
            {stats.wrong}
          </div>
          <div className="text-xs text-gray-500 font-mono uppercase">
            Wrong
          </div>
        </div>
        
        {/* Accuracy */}
        <div className="bg-dark-200 rounded-lg p-4 text-center border border-cyber-500/30">
          <div className="text-2xl font-bold text-cyber-500">
            {accuracy}%
          </div>
          <div className="text-xs text-gray-500 font-mono uppercase">
            Accuracy
          </div>
        </div>
        
        {/* Max Streak */}
        <div className="bg-dark-200 rounded-lg p-4 text-center border border-orange-500/30">
          <div className="text-2xl font-bold text-neon-orange">
            {maxStreak}
          </div>
          <div className="text-xs text-gray-500 font-mono uppercase">
            Max Streak
          </div>
        </div>
      </motion.div>
      
      {/* High Score Comparison */}
      <motion.div 
        variants={itemVariants}
        className="mb-8 text-center"
      >
        <div className="text-gray-600 text-xs font-mono">
          BEST: {highScore.score.toLocaleString()} ({difficulty})
        </div>
      </motion.div>
      
      {/* Action Buttons */}
      <motion.div 
        variants={itemVariants}
        className="flex flex-col sm:flex-row gap-4"
      >
        {/* Play Again Button */}
        <motion.button
          onClick={handlePlayAgain}
          className="
            px-8 py-3 rounded-lg
            bg-gradient-to-r from-cyber-500 to-neon-pink
            text-dark-500 font-display font-bold text-lg
            uppercase tracking-wider
            shadow-lg
          "
          whileHover={{ 
            scale: 1.05,
            boxShadow: '0 0 30px #00d4ff'
          }}
          whileTap={{ scale: 0.95 }}
        >
          Play Again
        </motion.button>
        
        {/* Menu Button */}
        <motion.button
          onClick={handleMenu}
          className="
            px-8 py-3 rounded-lg
            border-2 border-gray-600
            text-gray-400 font-display font-bold text-lg
            uppercase tracking-wider
            hover:border-cyber-500 hover:text-cyber-500
            transition-colors
          "
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Main Menu
        </motion.button>
      </motion.div>
      
      {/* Keyboard Hint */}
      <motion.div 
        variants={itemVariants}
        className="mt-8 text-gray-600 text-xs font-mono"
      >
        Press <kbd className="px-2 py-1 bg-dark-200 rounded">ENTER</kbd> to play again
      </motion.div>
      
      {/* Fun Message Based on Performance */}
      <motion.div 
        variants={itemVariants}
        className="mt-6 text-center"
      >
        <div className="text-gray-500 text-sm font-mono italic">
          {accuracy >= 90 ? '🌟 Incredible accuracy! You\'re a conversion master!' :
           accuracy >= 70 ? '🔥 Great job! Keep practicing!' :
           accuracy >= 50 ? '💪 Not bad! Room for improvement!' :
           '📚 Practice makes perfect! Try again!'}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GameOverScreen;
