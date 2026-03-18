import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

const NumberDisplay = () => {
  // Get current question from store
  const currentQuestion = useGameStore(state => state.currentQuestion);
  
  // If no question, show placeholder
  if (!currentQuestion) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl text-gray-600">Loading...</div>
      </div>
    );
  }
  
  const { formattedDisplay, fromType } = currentQuestion;
  
  // Get color based on number type
  const getTypeColor = (type) => {
    switch (type) {
      case 'DEC': return 'text-cyber-500';
      case 'BIN': return 'text-neon-green';
      case 'HEX': return 'text-neon-pink';
      default: return 'text-white';
    }
  };
  
  // Get glow based on number type
  const getTypeGlow = (type) => {
    switch (type) {
      case 'DEC': return '0 0 30px #00d4ff';
      case 'BIN': return '0 0 30px #00ff88';
      case 'HEX': return '0 0 30px #ff00ff';
      default: return '0 0 30px #ffffff';
    }
  };
  
  // Get background based on number type
  const getTypeBg = (type) => {
    switch (type) {
      case 'DEC': return 'bg-cyber-500/10 border-cyber-500/30';
      case 'BIN': return 'bg-green-500/10 border-green-500/30';
      case 'HEX': return 'bg-pink-500/10 border-pink-500/30';
      default: return 'bg-white/10 border-white/30';
    }
  };
  
  // Get label for type
  const getTypeLabel = (type) => {
    switch (type) {
      case 'DEC': return 'DECIMAL';
      case 'BIN': return 'BINARY';
      case 'HEX': return 'HEXADECIMAL';
      default: return type;
    }
  };
  
  return (
    <div className="text-center">
      {/* Type Badge */}
      <motion.div
        className={`
          inline-block px-4 py-1 rounded-full mb-4
          text-xs font-mono uppercase tracking-widest
          border ${getTypeBg(fromType)} ${getTypeColor(fromType)}
        `}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {getTypeLabel(fromType)}
      </motion.div>
      
      {/* Number Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          className={`
            text-5xl md:text-7xl lg:text-8xl
            font-mono font-bold
            ${getTypeColor(fromType)}
            tracking-wider
          `}
          style={{
            textShadow: getTypeGlow(fromType)
          }}
          initial={{ opacity: 0, scale: 0.5, rotateX: -90 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.5, rotateX: 90 }}
          transition={{ 
            type: 'spring',
            stiffness: 200,
            damping: 20
          }}
        >
          {/* Prefix for hex numbers */}
          {fromType === 'HEX' && (
            <span className="text-gray-500 text-4xl md:text-5xl">0x</span>
          )}
          
          {/* The actual number */}
          {formattedDisplay}
          
          {/* Suffix for binary numbers */}
          {fromType === 'BIN' && (
            <span className="text-gray-500 text-2xl md:text-3xl align-baseline ml-2">₂</span>
          )}
        </motion.div>
      </AnimatePresence>
      
      {/* Bit count hint (for binary) */}
      {fromType === 'BIN' && (
        <motion.div
          className="text-gray-600 text-xs font-mono mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {currentQuestion.displayValue.length} bits
        </motion.div>
      )}
    </div>
  );
};

export default NumberDisplay;
