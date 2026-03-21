// TURRET COMPONENT
// The code turret that fires lasers at bugs

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

/**
 * Turret Component
 * Displays the defensive turret with:
 * - Turret emoji
 * - Firing animation
 * - Rotation toward target
 */
const Turret = () => {
  // Get turret state from store
  const isTurretFiring = useGameStore(state => state.isTurretFiring);
  const targetBugId = useGameStore(state => state.targetBugId);
  const bugs = useGameStore(state => state.bugs);
  
  // Find target bug position for rotation
  const targetBug = bugs.find(b => b.id === targetBugId);
  
  // Calculate rotation angle to target
  const getRotation = () => {
    if (!targetBug) return 0;
    
    const turretX = 70; // Turret position
    const turretY = 50;
    const bugX = targetBug.positionX;
    const bugY = targetBug.positionY;
    
    const angle = Math.atan2(bugY - turretY, bugX - turretX) * (180 / Math.PI);
    return angle;
  };
  
  return (
    <motion.div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
      style={{
        left: '70%',
        top: '50%',
      }}
    >
      {/* Turret Label */}
      <div className="text-xs font-mono text-green-400 mb-2 uppercase tracking-wider">
        Turret
      </div>
      
      {/* Turret Base */}
      <div className="relative">
        {/* Turret Icon */}
        <motion.div
          className={`
            text-5xl md:text-6xl turret-entity
            ${isTurretFiring ? 'shadow-glow-green' : ''}
          `}
          animate={isTurretFiring ? {
            scale: [1, 1.2, 1],
            rotate: [0, -5, 5, 0],
          } : {}}
          transition={{ duration: 0.3 }}
        >
          🔫
        </motion.div>
        
        {/* Firing Effect */}
        {isTurretFiring && (
          <motion.div
            className="absolute top-1/2 left-full transform -translate-y-1/2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="w-4 h-4 bg-green-400 rounded-full blur-sm" />
          </motion.div>
        )}
      </div>
      
      {/* Status Indicator */}
      <div className="mt-2 flex items-center gap-1">
        <motion.div
          className={`w-2 h-2 rounded-full ${isTurretFiring ? 'bg-green-400' : 'bg-green-600'}`}
          animate={{
            scale: isTurretFiring ? [1, 1.5, 1] : 1,
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
        <span className="text-xs font-mono text-gray-500">
          {isTurretFiring ? 'FIRING' : 'READY'}
        </span>
      </div>
    </motion.div>
  );
};

export default Turret;
