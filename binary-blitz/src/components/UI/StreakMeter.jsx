import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { GAME_CONFIG } from '../../constants/gameConfig';

/**
Progress bar to next streak level
Current streak level message
Fire/particle effects for high streaks
 */
const StreakMeter = () => {
  // Get state from store
  const streak = useGameStore(state => state.streak);
  const streakInfo = useGameStore(state => state.streakInfo);
  
  // Calculate progress to next level
  const { STREAK_LEVELS } = GAME_CONFIG;
  const levels = [
    STREAK_LEVELS.GOOD,
    STREAK_LEVELS.GREAT,
    STREAK_LEVELS.AMAZING,
    STREAK_LEVELS.LEGENDARY
  ];
  
  // Find current and next level
  let currentLevel = 0;
  let nextLevel = levels[0];
  
  for (let i = levels.length - 1; i >= 0; i--) {
    if (streak >= levels[i]) {
      currentLevel = levels[i];
      nextLevel = levels[i + 1] || levels[i];
      break;
    }
  }
  
  // Calculate progress percentage
  const progress = currentLevel === nextLevel 
    ? 100 
    : ((streak - currentLevel) / (nextLevel - currentLevel)) * 100;
  
  // Get color based on streak
  const getColor = () => {
    if (streak >= STREAK_LEVELS.LEGENDARY) return 'from-pink-500 to-purple-500';
    if (streak >= STREAK_LEVELS.AMAZING) return 'from-purple-500 to-blue-500';
    if (streak >= STREAK_LEVELS.GREAT) return 'from-orange-500 to-red-500';
    if (streak >= STREAK_LEVELS.GOOD) return 'from-green-500 to-cyan-500';
    return 'from-gray-600 to-gray-500';
  };
  
  // Get glow color
  const getGlow = () => {
    if (streak >= STREAK_LEVELS.LEGENDARY) return 'shadow-neon-pink';
    if (streak >= STREAK_LEVELS.AMAZING) return 'shadow-neon-purple';
    if (streak >= STREAK_LEVELS.GREAT) return 'shadow-neon-orange';
    if (streak >= STREAK_LEVELS.GOOD) return 'shadow-neon-green';
    return '';
  };
  
  return (
    <div className="w-full max-w-md">
      {/* Streak Message */}
      <AnimatePresence mode="wait">
        {streakInfo && (
          <motion.div
            key={streakInfo.level}
            className={`text-center mb-2 font-display font-bold text-lg ${streakInfo.textColor}`}
            initial={{ opacity: 0, y: -20, scale: 0.5 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              textShadow: [
                '0 0 10px currentColor',
                '0 0 20px currentColor',
                '0 0 10px currentColor'
              ]
            }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {streakInfo.message}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Progress Bar Container */}
      <div className="relative">
        {/* Background Track */}
        <div className="h-2 bg-dark-200 rounded-full overflow-hidden">
          {/* Progress Fill */}
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${getColor()} ${getGlow()}`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          />
        </div>
        
        {/* Level Markers */}
        <div className="absolute top-0 left-0 w-full h-full flex justify-between items-center px-1">
          {levels.map((level, index) => {
            const position = index === 0 ? 0 : ((level - levels[0]) / (levels[levels.length - 1] - levels[0])) * 100;
            const isReached = streak >= level;
            
            return (
              <div
                key={level}
                className="absolute transform -translate-x-1/2"
                style={{ left: `${position}%` }}
              >
                <motion.div
                  className={`
                    w-3 h-3 rounded-full border-2
                    ${isReached 
                      ? 'bg-white border-white' 
                      : 'bg-dark-300 border-gray-600'}
                  `}
                  animate={isReached ? {
                    scale: [1, 1.3, 1],
                    boxShadow: ['0 0 0px #fff', '0 0 10px #fff', '0 0 0px #fff']
                  } : {}}
                  transition={{ duration: 0.3 }}
                />
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Level Labels */}
      <div className="flex justify-between mt-2 text-xs font-mono text-gray-600">
        <span>0</span>
        <span className={streak >= STREAK_LEVELS.GOOD ? 'text-green-500' : ''}>
          {STREAK_LEVELS.GOOD}
        </span>
        <span className={streak >= STREAK_LEVELS.GREAT ? 'text-orange-500' : ''}>
          {STREAK_LEVELS.GREAT}
        </span>
        <span className={streak >= STREAK_LEVELS.AMAZING ? 'text-purple-500' : ''}>
          {STREAK_LEVELS.AMAZING}
        </span>
        <span className={streak >= STREAK_LEVELS.LEGENDARY ? 'text-pink-500' : ''}>
          {STREAK_LEVELS.LEGENDARY}+
        </span>
      </div>
    </div>
  );
};

export default StreakMeter;
