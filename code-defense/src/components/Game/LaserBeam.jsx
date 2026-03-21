// LASER BEAM COMPONENT
// The laser effect when turret fires at a bug

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

/**
 * LaserBeam Component
 * Draws a laser line from turret to target bug
 */
const LaserBeam = () => {
  // Get state from store
  const isTurretFiring = useGameStore(state => state.isTurretFiring);
  const targetBugId = useGameStore(state => state.targetBugId);
  const bugs = useGameStore(state => state.bugs);
  
  // Don't render if not firing
  if (!isTurretFiring || !targetBugId) return null;
  
  // Find target bug
  const targetBug = bugs.find(b => b.id === targetBugId);
  if (!targetBug) return null;
  
  // Turret position (center of turret)
  const turretX = 70;
  const turretY = 50;
  
  // Bug position
  const bugX = targetBug.positionX;
  const bugY = targetBug.positionY;
  
  // Calculate laser line properties
  const deltaX = bugX - turretX;
  const deltaY = bugY - turretY;
  const length = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
  
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${turretX}%`,
        top: `${turretY}%`,
        width: `${length}%`,
        height: '4px',
        transformOrigin: 'left center',
        transform: `rotate(${angle}deg)`,
      }}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      {/* Main laser beam */}
      <div 
        className="w-full h-full rounded-full"
        style={{
          background: 'linear-gradient(90deg, #00ff88, #00ffaa, #00ff88)',
          boxShadow: '0 0 10px #00ff88, 0 0 20px #00ff88, 0 0 30px #00ff88',
        }}
      />
      
      {/* Laser glow effect */}
      <div 
        className="absolute inset-0 rounded-full blur-sm"
        style={{
          background: 'linear-gradient(90deg, transparent, #00ff88, transparent)',
        }}
      />
    </motion.div>
  );
};

export default LaserBeam;
