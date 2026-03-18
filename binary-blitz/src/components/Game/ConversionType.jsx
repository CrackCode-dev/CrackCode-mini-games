// Shows what type of conversion is needed
// Example: "DEC → BIN" or "Decimal → Binary"

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

const ConversionType = () => {
  // Get current question from store
  const currentQuestion = useGameStore(state => state.currentQuestion);
  
  if (!currentQuestion) return null;
  
  const { fromType, toType, label } = currentQuestion;
  
  // Get color for each type
  const getTypeStyle = (type) => {
    switch (type) {
      case 'DEC':
        return {
          color: '#00d4ff',
          bg: 'bg-cyan-500/20',
          border: 'border-cyan-500/50',
          label: 'DEC'
        };
      case 'BIN':
        return {
          color: '#00ff88',
          bg: 'bg-green-500/20',
          border: 'border-green-500/50',
          label: 'BIN'
        };
      case 'HEX':
        return {
          color: '#ff00ff',
          bg: 'bg-pink-500/20',
          border: 'border-pink-500/50',
          label: 'HEX'
        };
      default:
        return {
          color: '#ffffff',
          bg: 'bg-white/20',
          border: 'border-white/50',
          label: type
        };
    }
  };
  
  const fromStyle = getTypeStyle(fromType);
  const toStyle = getTypeStyle(toType);
  
  return (
    <motion.div
      className="flex items-center justify-center gap-4 my-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* From Type */}
      <motion.div
        className={`
          px-4 py-2 rounded-lg
          ${fromStyle.bg} ${fromStyle.border}
          border font-display font-bold text-xl
        `}
        style={{ color: fromStyle.color }}
        whileHover={{ scale: 1.05 }}
      >
        {fromStyle.label}
      </motion.div>
      
      {/* Arrow */}
      <motion.div
        className="flex items-center"
        animate={{ x: [0, 5, 0] }}
        transition={{ 
          repeat: Infinity, 
          duration: 1,
          ease: 'easeInOut'
        }}
      >
        <svg 
          width="40" 
          height="24" 
          viewBox="0 0 40 24" 
          fill="none"
          className="text-gray-400"
        >
          <path
            d="M2 12H38M38 12L28 2M38 12L28 22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
      
      {/* To Type */}
      <motion.div
        className={`
          px-4 py-2 rounded-lg
          ${toStyle.bg} ${toStyle.border}
          border font-display font-bold text-xl
        `}
        style={{ 
          color: toStyle.color,
          boxShadow: `0 0 20px ${toStyle.color}40`
        }}
        animate={{
          boxShadow: [
            `0 0 10px ${toStyle.color}40`,
            `0 0 25px ${toStyle.color}60`,
            `0 0 10px ${toStyle.color}40`
          ]
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: 'easeInOut'
        }}
      >
        {toStyle.label}
      </motion.div>
    </motion.div>
  );
};

export default ConversionType;
