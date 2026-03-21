// WAVE INDICATOR COMPONENT
// Shows current wave number and bugs remaining

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

/**
 * WaveIndicator Component
 * Displays:
 * - Current wave number
 * - Bugs remaining in wave
 * - Visual progress indicator
 */
const WaveIndicator = () => {
  // Get state from store
  const currentWave = useGameStore(state => state.currentWave);
  const bugsRemainingInWave = useGameStore(state => state.bugsRemainingInWave);
  const isWaveActive = useGameStore(state => state.isWaveActive);
  
  return (
    <motion.div
      className="wave-indicator rounded-lg p-4"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      {/* Wave Number */}
      <div className="flex items-center gap-3">
        <div className="text-xs font-mono text-gray-500 uppercase tracking-wider">
          Wave
        </div>
        <motion.div
          className="text-3xl font-display font-bold text-green-400"
          key={currentWave}
          initial={{ scale: 1.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          {currentWave}
        </motion.div>
      </div>
      
      {/* Bugs Remaining */}
      <div className="mt-2 flex items-center gap-2">
        <span className="text-lg">🐛</span>
        <span className="font-mono text-sm text-gray-400">
          {bugsRemainingInWave} remaining
        </span>
      </div>
      
      {/* Wave Status */}
      <div className="mt-2">
        <motion.div
          className={`
            text-xs font-mono uppercase tracking-wider
            ${isWaveActive ? 'text-red-400' : 'text-green-400'}
          `}
          animate={isWaveActive ? { opacity: [1, 0.5, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          {isWaveActive ? '⚠️ INCOMING' : '✓ CLEAR'}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WaveIndicator;
