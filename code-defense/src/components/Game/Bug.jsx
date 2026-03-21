// BUG COMPONENT
// Represents an enemy bug moving toward the server

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Bug Component
 * Displays a bug enemy with:
 * - Emoji representation
 * - Health bar (for multi-health bugs)
 * - Walking animation
 * - Position based on game state
 * @param {Object} props - Component props
 * @param {Object} props.bug - Bug data from game state
 * @param {boolean} props.isTarget - Is this bug being targeted by turret
 */
const Bug = ({ bug, isTarget = false }) => {
  const { emoji, positionX, positionY, health, maxHealth, name } = bug;
  
  // Show health bar only for bugs with more than 1 max health
  const showHealthBar = maxHealth > 1;
  const healthPercentage = (health / maxHealth) * 100;
  
  return (
    <motion.div
      className={`
        absolute transform -translate-x-1/2 -translate-y-1/2
        bug-entity cursor-default select-none
        ${isTarget ? 'scale-125' : ''}
      `}
      style={{
        left: `${positionX}%`,
        top: `${positionY}%`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: isTarget ? 1.3 : 1, 
        opacity: 1,
        rotate: [0, -5, 5, -5, 0], // Wiggle animation
      }}
      transition={{
        scale: { duration: 0.2 },
        rotate: { 
          duration: 0.5, 
          repeat: Infinity, 
          ease: 'easeInOut' 
        },
      }}
      exit={{ scale: 0, opacity: 0 }}
    >
      {/* Bug Emoji */}
      <div 
        className="text-4xl md:text-5xl"
        role="img"
        aria-label={name}
        title={name}
      >
        {emoji}
      </div>
      
      {/* Health Bar (for stronger bugs) */}
      {showHealthBar && (
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-10">
          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-red-500"
              initial={{ width: '100%' }}
              animate={{ width: `${healthPercentage}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </div>
      )}
      
      {/* Target indicator when being fired upon */}
      {isTarget && (
        <motion.div
          className="absolute inset-0 border-2 border-green-400 rounded-full"
          initial={{ scale: 1.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
          style={{
            width: '60px',
            height: '60px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      )}
    </motion.div>
  );
};

export default Bug;
