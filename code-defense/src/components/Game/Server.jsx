// SERVER COMPONENT
// The server that players must protect from bugs

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

/**
 * Server Component
 * Displays the server with:
 * - Server emoji
 * - Health bar
 * - Damage effects when hit
 * - Glow effects based on health
 */
const Server = () => {
  // Get server health from store
  const serverHealth = useGameStore(state => state.serverHealth);
  const maxServerHealth = useGameStore(state => state.maxServerHealth);
  const showDamageOverlay = useGameStore(state => state.showDamageOverlay);
  
  // Calculate health percentage
  const healthPercentage = (serverHealth / maxServerHealth) * 100;
  
  // Determine health color
  const getHealthColor = () => {
    if (healthPercentage > 60) return 'bg-green-500';
    if (healthPercentage > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  // Determine glow color based on health
  const getGlowClass = () => {
    if (healthPercentage > 60) return 'shadow-glow-blue';
    if (healthPercentage > 30) return 'shadow-glow-orange';
    return 'shadow-glow-red';
  };
  
  return (
    <motion.div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
      style={{
        left: '85%',
        top: '50%',
      }}
      animate={showDamageOverlay ? {
        x: [-5, 5, -5, 5, 0],
        filter: ['brightness(1)', 'brightness(2)', 'brightness(1)'],
      } : {}}
      transition={{ duration: 0.3 }}
    >
      {/* Server Label */}
      <div className="text-xs font-mono text-green-400 mb-2 uppercase tracking-wider">
        Server
      </div>
      
      {/* Server Icon */}
      <motion.div
        className={`
          text-6xl md:text-7xl server-entity
          ${getGlowClass()}
          rounded-lg p-2
        `}
        animate={{
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        🖥️
      </motion.div>
      
      {/* Health Bar */}
      <div className="mt-3 w-24">
        <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
          <span>HP</span>
          <span>{Math.round(serverHealth)}/{maxServerHealth}</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden border border-gray-600">
          <motion.div
            className={`h-full ${getHealthColor()} transition-colors duration-300`}
            initial={{ width: '100%' }}
            animate={{ width: `${healthPercentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
      
      {/* Status LEDs */}
      <div className="flex gap-2 mt-2">
        <motion.div
          className={`w-2 h-2 rounded-full ${healthPercentage > 0 ? 'bg-green-500' : 'bg-gray-600'}`}
          animate={healthPercentage > 0 ? {
            opacity: [1, 0.5, 1],
          } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        />
        <motion.div
          className={`w-2 h-2 rounded-full ${healthPercentage > 50 ? 'bg-green-500' : 'bg-red-500'}`}
          animate={{
            opacity: [1, 0.5, 1],
          }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
        <motion.div
          className="w-2 h-2 rounded-full bg-blue-500"
          animate={{
            opacity: [1, 0.3, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
};

export default Server;
