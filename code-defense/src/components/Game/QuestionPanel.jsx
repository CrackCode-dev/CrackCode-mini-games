// QUESTION PANEL COMPONENT
// Displays the coding question with answer options

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore, { GAME_STATES } from '../../stores/gameStore';
import useSound from '../../hooks/useSound';

/**
 * QuestionPanel Component
 * Shows:
 * - Question text
 * - Multiple choice answers
 * - Timer countdown
 * - Category indicator
 */
const QuestionPanel = () => {
  // Get state and actions from store
  const gameState = useGameStore(state => state.gameState);
  const currentQuestion = useGameStore(state => state.currentQuestion);
  const questionTimeRemaining = useGameStore(state => state.questionTimeRemaining);
  const answerQuestion = useGameStore(state => state.answerQuestion);
  const questionTick = useGameStore(state => state.questionTick);
  
  // Sound effects
  const { playCorrect, playWrong, playClick } = useSound();
  
  // Question timer
  useEffect(() => {
    if (gameState !== GAME_STATES.ANSWERING) return;
    
    const timer = setInterval(() => {
      questionTick();
    }, 1000);
    
    return () => clearInterval(timer);
  }, [gameState, questionTick]);
  
  // Handle answer selection
  const handleAnswer = (index) => {
    playClick();
    
    // Check if correct and play sound
    if (currentQuestion && index === currentQuestion.correctIndex) {
      setTimeout(playCorrect, 100);
    } else {
      setTimeout(playWrong, 100);
    }
    
    answerQuestion(index);
  };
  
  // Don't render if not answering or no question
  if (gameState !== GAME_STATES.ANSWERING || !currentQuestion) {
    return null;
  }
  
  const { question, options, category, difficulty } = currentQuestion;
  
  // Timer color based on time remaining
  const getTimerColor = () => {
    if (questionTimeRemaining <= 3) return 'text-red-500';
    if (questionTimeRemaining <= 5) return 'text-yellow-500';
    return 'text-green-400';
  };
  
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        
        {/* Question Panel */}
        <motion.div
          className="relative question-panel rounded-xl p-6 max-w-2xl w-full mx-auto"
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            {/* Category Badge */}
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-mono uppercase">
                {category}
              </span>
              <span className={`
                px-2 py-1 rounded text-xs font-mono uppercase
                ${difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                  difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'}
              `}>
                {difficulty}
              </span>
            </div>
            
            {/* Timer */}
            <motion.div
              className={`text-2xl font-display font-bold ${getTimerColor()}`}
              animate={questionTimeRemaining <= 5 ? {
                scale: [1, 1.1, 1],
              } : {}}
              transition={{ repeat: Infinity, duration: 0.5 }}
            >
              {questionTimeRemaining}s
            </motion.div>
          </div>
          
          {/* Question Text */}
          <div className="mb-6">
            <h2 className="text-xl md:text-2xl font-mono text-white leading-relaxed">
              {question}
            </h2>
          </div>
          
          {/* Answer Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {options.map((option, index) => (
              <motion.button
                key={index}
                onClick={() => handleAnswer(index)}
                className="answer-button p-4 rounded-lg text-left font-mono text-sm md:text-base"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="inline-block w-8 h-8 mr-3 rounded bg-green-500/20 text-green-400 text-center leading-8 font-bold">
                  {index + 1}
                </span>
                {option}
              </motion.button>
            ))}
          </div>
          
          {/* Keyboard Hint */}
          <div className="mt-4 text-center text-gray-500 text-xs font-mono">
            Press <kbd className="px-2 py-1 bg-gray-800 rounded">1</kbd>
            <kbd className="px-2 py-1 bg-gray-800 rounded mx-1">2</kbd>
            <kbd className="px-2 py-1 bg-gray-800 rounded mx-1">3</kbd>
            <kbd className="px-2 py-1 bg-gray-800 rounded">4</kbd>
            to select
          </div>
          
          {/* Warning Message */}
          <div className="mt-4 text-center text-yellow-500 text-sm font-mono animate-pulse">
            ⚠️ Bugs are approaching! Answer quickly!
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuestionPanel;
