// SCORE DISPLAY COMPONENT
// Shows current score and stats during gameplay

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

/**
 * ScoreDisplay Component
 * Displays:
 * - Current score
 * - Bugs killed count
 * - Questions answered correctly
 */
const ScoreDisplay = () => {
  // Get state from store
  const score = useGameStore(state => state.score);
  const bugsKilled = useGameStore(state => state.bugsKilled);
  const questionsCorrect = useGameStore(state => state.questionsCorrect);
  
  return (
    <div className="flex items-center gap-6">
      {/* Score */}
      <div className="text-right">
        <div className="text-xs font-mono text-gray-500 uppercase tracking-wider">
          Score
        </div>
        <motion.div
          className="text-2xl font-display font-bold text-green-400"
          key={score}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {score.toLocaleString()}
        </motion.div>
      </div>
      
      {/* Bugs Killed */}
      <div className="text-center px-3 border-l border-gray-700">
        <div className="text-xs font-mono text-gray-500">💀</div>
        <motion.div
          className="text-lg font-mono text-red-400"
          key={bugsKilled}
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
        >
          {bugsKilled}
        </motion.div>
      </div>
      
      {/* Correct Answers */}
      <div className="text-center px-3 border-l border-gray-700">
        <div className="text-xs font-mono text-gray-500">✓</div>
        <motion.div
          className="text-lg font-mono text-green-400"
          key={questionsCorrect}
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
        >
          {questionsCorrect}
        </motion.div>
      </div>
    </div>
  );
};

export default ScoreDisplay;
