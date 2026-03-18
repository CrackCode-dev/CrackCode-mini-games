import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

/**
Current score with animated updates
Current multiplier
Points popup on score change
 */
const ScoreBoard = () => {
  // Get state from store
  const score = useGameStore(state => state.score);
  const streak = useGameStore(state => state.streak);
  const getMultiplier = useGameStore(state => state.getMultiplier);
  
  // Track previous score for animation
  const [prevScore, setPrevScore] = useState(score);
  const [pointsAdded, setPointsAdded] = useState(null);
  
  // Calculate multiplier
  const multiplier = getMultiplier();
  
  // Detect score changes and show popup
  useEffect(() => {
    if (score > prevScore) {
      const diff = score - prevScore;
      setPointsAdded(diff);
      
      // Clear popup after animation
      const timeout = setTimeout(() => {
        setPointsAdded(null);
      }, 1000);
      
      setPrevScore(score);
      return () => clearTimeout(timeout);
    }
    setPrevScore(score);
  }, [score, prevScore]);
  
  return (
    <div className="flex items-center gap-6">
      {/* Score Display */}
      <div className="relative">
        <div className="text-gray-500 text-xs font-mono uppercase tracking-widest mb-1">
          Score
        </div>
        <motion.div
          className="text-3xl md:text-4xl font-display font-bold text-white"
          key={score}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.2 }}
        >
          {score.toLocaleString()}
        </motion.div>
        
        {/* Points Added Popup */}
        <AnimatePresence>
          {pointsAdded && (
            <motion.div
              className="absolute -top-2 -right-4 text-neon-green font-bold font-mono"
              initial={{ opacity: 0, y: 10, scale: 0.5 }}
              animate={{ opacity: 1, y: -20, scale: 1 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
            >
              +{pointsAdded}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Multiplier Display */}
      <div className="text-center">
        <div className="text-gray-500 text-xs font-mono uppercase tracking-widest mb-1">
          Multiplier
        </div>
        <motion.div
          className={`
            text-2xl md:text-3xl font-display font-bold
            ${multiplier >= 5 ? 'text-neon-pink' :
              multiplier >= 3 ? 'text-neon-orange' :
              multiplier >= 2 ? 'text-neon-green' :
              'text-cyber-500'}
          `}
          key={multiplier}
          animate={multiplier > 1 ? {
            scale: [1, 1.2, 1],
            textShadow: [
              '0 0 10px currentColor',
              '0 0 20px currentColor',
              '0 0 10px currentColor'
            ]
          } : {}}
          transition={{ duration: 0.3 }}
        >
          x{multiplier.toFixed(1)}
        </motion.div>
      </div>
      
      {/* Streak Counter */}
      <div className="text-center">
        <div className="text-gray-500 text-xs font-mono uppercase tracking-widest mb-1">
          Streak
        </div>
        <motion.div
          className={`
            text-2xl md:text-3xl font-display font-bold
            ${streak >= 20 ? 'text-neon-pink' :
              streak >= 10 ? 'text-neon-purple' :
              streak >= 5 ? 'text-neon-orange' :
              streak >= 3 ? 'text-neon-green' :
              'text-gray-400'}
          `}
          key={streak}
          animate={streak > 0 ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.2 }}
        >
          {streak}
          {/* Fire emoji for high streaks */}
          {streak >= 5 && <span className="ml-1">🔥</span>}
        </motion.div>
      </div>
    </div>
  );
};

export default ScoreBoard;
