import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import useSound from '../../hooks/useSound';

const AnswerInput = () => {
  // Ref for input element (to focus it)
  const inputRef = useRef(null);
  
  // Get state and actions from store
  const userInput = useGameStore(state => state.userInput);
  const setUserInput = useGameStore(state => state.setUserInput);
  const submitAnswer = useGameStore(state => state.submitAnswer);
  const currentQuestion = useGameStore(state => state.currentQuestion);
  const isShaking = useGameStore(state => state.isShaking);
  const showCelebration = useGameStore(state => state.showCelebration);
  
  // Sound effects
  const { playCorrect, playWrong, playClick } = useSound();
  
  // Focus input when question changes
  useEffect(() => {
    if (inputRef.current && currentQuestion) {
      inputRef.current.focus();
    }
  }, [currentQuestion?.id]);
  
  // Handle input change with validation
  const handleChange = (e) => {
    let value = e.target.value.toUpperCase();
    
    // Validate based on expected output type
    if (currentQuestion) {
      const { toType } = currentQuestion;
      
      switch (toType) {
        case 'BIN':
          // Only allow 0, 1, and spaces
          value = value.replace(/[^01\s]/g, '');
          break;
        case 'HEX':
          // Only allow 0-9, A-F, and spaces
          value = value.replace(/[^0-9A-F\s]/g, '');
          break;
        case 'DEC':
          // Only allow digits
          value = value.replace(/[^0-9]/g, '');
          break;
      }
    }
    
    setUserInput(value);
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (!userInput.trim()) return;
    
    playClick();
    submitAnswer(userInput);
  };
  
  // Get placeholder text based on expected type
  const getPlaceholder = () => {
    if (!currentQuestion) return 'Loading...';
    
    switch (currentQuestion.toType) {
      case 'BIN': return 'Enter binary (0s and 1s)';
      case 'HEX': return 'Enter hex (0-9, A-F)';
      case 'DEC': return 'Enter decimal number';
      default: return 'Enter your answer';
    }
  };
  
  // Get input styling based on state
  const getInputStyle = () => {
    if (showCelebration) {
      return 'border-neon-green shadow-neon-green bg-green-500/10';
    }
    if (isShaking) {
      return 'border-neon-red shadow-neon-red bg-red-500/10';
    }
    return 'border-cyber-500 focus:shadow-neon-cyan';
  };
  
  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg">
      <div className="flex flex-col gap-4">
        {/* Input Label */}
        <label className="text-center text-gray-500 text-sm font-mono uppercase tracking-widest">
          Your Answer ({currentQuestion?.toType || '...'})
        </label>
        
        {/* Input Field */}
        <motion.div
          animate={isShaking ? {
            x: [-5, 5, -5, 5, -3, 3, 0]
          } : showCelebration ? {
            scale: [1, 1.02, 1]
          } : {}}
          transition={{ duration: 0.3 }}
        >
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={handleChange}
            placeholder={getPlaceholder()}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
            className={`
              w-full px-6 py-4
              bg-dark-200 rounded-lg
              border-2 transition-all duration-200
              text-white text-2xl md:text-3xl text-center
              font-mono tracking-widest
              outline-none
              ${getInputStyle()}
            `}
          />
        </motion.div>
        
        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={!userInput.trim()}
          className={`
            px-8 py-3 rounded-lg
            font-display font-bold text-lg uppercase tracking-wider
            transition-all duration-200
            ${userInput.trim()
              ? 'bg-cyber-500 text-dark-500 hover:shadow-neon-cyan cursor-pointer'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }
          `}
          whileHover={userInput.trim() ? { scale: 1.02 } : {}}
          whileTap={userInput.trim() ? { scale: 0.98 } : {}}
        >
          Submit
          <span className="ml-2 text-xs opacity-70">(Enter)</span>
        </motion.button>
        
        {/* Helper Text */}
        <div className="flex justify-center gap-4 text-xs text-gray-600 font-mono">
          <span>
            <kbd className="px-1 bg-dark-300 rounded">TAB</kbd> Skip
          </span>
          <span>
            <kbd className="px-1 bg-dark-300 rounded">ESC</kbd> Pause
          </span>
        </div>
      </div>
    </form>
  );
};

export default AnswerInput;
