import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { GAME_CONFIG } from '../../constants/gameConfig';

const Timer = () => {
  // Get state from store
  const timeRemaining = useGameStore(state => state.timeRemaining);
  const isFrozen = useGameStore(state => state.isFrozen);
  
  // Calculate percentage for circular progress
  const maxTime = GAME_CONFIG.INITIAL_TIME + 30; // Account for time bonuses
  const percentage = (timeRemaining / GAME_CONFIG.INITIAL_TIME) * 100;
  
  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Determine color based on time remaining
  const getColor = () => {
    if (isFrozen) return '#00bfff'; // Frozen blue
    if (timeRemaining <= 10) return '#ff0044'; // Critical red
    if (timeRemaining <= 20) return '#ff8800'; // Warning orange
    if (timeRemaining <= 30) return '#ffff00'; // Caution yellow
    return '#00ff88'; // Safe green
  };
  
  // Circle SVG parameters
  const size = 120;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="relative inline-flex items-center justify-center">
      {/* SVG Circular Progress */}
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={strokeWidth}
        />
        
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={getColor()}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            filter: `drop-shadow(0 0 10px ${getColor()})`,
            transition: isFrozen ? 'none' : 'stroke-dashoffset 0.5s ease'
          }}
        />
      </svg>
      
      {/* Time Display */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        animate={isFrozen ? {
          scale: [1, 1.1, 1],
          filter: ['hue-rotate(0deg)', 'hue-rotate(180deg)', 'hue-rotate(180deg)']
        } : timeRemaining <= 10 ? {
          scale: [1, 1.05, 1]
        } : {}}
        transition={timeRemaining <= 10 ? {
          repeat: Infinity,
          duration: 0.5
        } : {
          duration: 0.3
        }}
      >
        {/* Frozen indicator */}
        {isFrozen && (
          <motion.div
            className="text-xs font-mono text-cyan-400 mb-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ❄️ FROZEN
          </motion.div>
        )}
        
        {/* Time */}
        <div 
          className="text-2xl font-display font-bold"
          style={{ 
            color: getColor(),
            textShadow: `0 0 10px ${getColor()}`
          }}
        >
          {formatTime(timeRemaining)}
        </div>
        
        {/* Label */}
        <div className="text-xs text-gray-500 font-mono uppercase">
          {isFrozen ? '-3 SEC' : 'Time'}
        </div>
      </motion.div>
      
      {/* Low time warning pulse */}
      {timeRemaining <= 10 && !isFrozen && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            border: `2px solid ${getColor()}`,
            boxShadow: `0 0 20px ${getColor()}`
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            repeat: Infinity,
            duration: 0.5
          }}
        />
      )}
    </div>
  );
};

export default Timer;
