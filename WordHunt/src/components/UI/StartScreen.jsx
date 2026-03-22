// START SCREEN COMPONENT
// Main menu with difficulty selection and resume option

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import { GAME_CONFIG } from '../../constants/gameConfig';
import { playClick, playSelect, unlockAudioOnUserGesture } from '../../utils/soundManager';

/**
 * StartScreen Component
 * Shows:
 * - Game title
 * - Resume game button (if saved game exists)
 * - How to play guide
 * - Difficulty selection with grid sizes
 * - Start button
 */
const StartScreen = () => {
  const setDifficulty = useGameStore(state => state.setDifficulty);
  const startGame = useGameStore(state => state.startGame);
  const resumeGame = useGameStore(state => state.resumeGame);
  const checkSavedGame = useGameStore(state => state.checkSavedGame);
  const clearSavedGame = useGameStore(state => state.clearSavedGame);
  const difficulty = useGameStore(state => state.difficulty);
  const stats = useGameStore(state => state.stats);
  const hasSavedGame = useGameStore(state => state.hasSavedGame);

  const difficulties = Object.entries(GAME_CONFIG.DIFFICULTY);

  // Check for saved game on mount
  useEffect(() => {
    checkSavedGame();
    // Attach audio unlock listener so browsers allow WebAudio/Howler after first gesture
    if (typeof window !== 'undefined') unlockAudioOnUserGesture();
  }, [checkSavedGame]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  // Handle resume
  const handleResume = () => {
    playClick();
    resumeGame();
  };

  // Handle new game (clears saved game)
  const handleNewGame = () => {
    playClick();
    clearSavedGame();
    startGame();
  };

  const handleSelectDifficulty = (key) => {
    playSelect();
    setDifficulty(key);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-dark-500">
      <motion.div
        className="max-w-md w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Title */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-2">
            <span className="text-primary">Word</span>
            <span className="text-white">Hunt</span>
          </h1>
          <p className="text-zinc-400 text-sm">
            💻 Guess the programming term!
          </p>
        </motion.div>

        <div className='flex flex-row gap-10 justify-center items-end'>
          <div className='min-w-full'>
            {/* How to Play */}
            <motion.div
              variants={itemVariants}
              className="bg-dark-200 rounded-xl p-4 mb-6 border border-zinc-800"
            >
              <h2 className="font-semibold text-white mb-5 text-center">How to Play</h2>

              <div className="space-y-3 text-sm">
                {/* Correct example */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-8 h-8 bg-correct rounded flex items-center justify-center text-white font-bold text-sm">A</div>
                    <div className="w-8 h-8 bg-zinc-700 rounded flex items-center justify-center text-white font-bold text-sm">R</div>
                    <div className="w-8 h-8 bg-zinc-700 rounded flex items-center justify-center text-white font-bold text-sm">R</div>
                  </div>
                  <span className="text-zinc-400">
                    <span className="text-correct font-semibold">Green</span> = Correct spot
                  </span>
                </div>

                {/* Present example */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-8 h-8 bg-zinc-700 rounded flex items-center justify-center text-white font-bold text-sm">C</div>
                    <div className="w-8 h-8 bg-present rounded flex items-center justify-center text-white font-bold text-sm">O</div>
                    <div className="w-8 h-8 bg-zinc-700 rounded flex items-center justify-center text-white font-bold text-sm">D</div>
                  </div>
                  <span className="text-zinc-400">
                    <span className="text-present font-semibold">Yellow</span> = Wrong spot
                  </span>
                </div>

                {/* Absent example */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-8 h-8 bg-zinc-700 rounded flex items-center justify-center text-white font-bold text-sm">T</div>
                    <div className="w-8 h-8 bg-zinc-700 rounded flex items-center justify-center text-white font-bold text-sm">Y</div>
                    <div className="w-8 h-8 bg-absent rounded flex items-center justify-center text-zinc-500 font-bold text-sm">X</div>
                  </div>
                  <span className="text-zinc-400">
                    <span className="text-zinc-500 font-semibold">Gray</span> = Not in word
                  </span>
                </div>
              </div>

              {/* Hint info */}
              <div className="mt-4 pt-3 border-t border-zinc-700 text-xs text-zinc-500 text-center">
                💡 3 hints shown at start • More hints unlock after wrong guesses
              </div>
            </motion.div>
            {/* Resume Game Button (if saved game exists) */}
            {hasSavedGame && (
              <motion.div variants={itemVariants} className="mb-6">
                <motion.button
                  onClick={handleResume}
                  className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-500
                         text-white font-bold text-lg uppercase tracking-wider
                         transition-all duration-200 shadow-lg shadow-green-600/20
                         flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>▶️</span>
                  <span>Resume Game</span>
                </motion.button>
                <p className="text-xs text-zinc-500 text-center mt-2">
                  You have a game in progress
                </p>
              </motion.div>
            )}
          </div>

          <div className='min-w-full'>
            {/* Difficulty Selection */}
            <motion.div variants={itemVariants} className="mb-6">
              <h3 className="text-sm font-semibold text-zinc-400 mb-3 text-center uppercase tracking-wider">
                Select Difficulty
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {difficulties.map(([key, settings]) => (
                  <motion.button
                    key={key}
                    className={`difficulty-badge ${difficulty === key ? 'selected' : ''}`}
                    onClick={() => handleSelectDifficulty(key)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="font-bold">{settings.name}</div>
                    <div className="text-xs opacity-70">{settings.description}</div>
                    <div className="text-[10px] opacity-50 mt-1">
                      {settings.wordLength} letters • {settings.maxGuesses} tries
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Stats Preview */}
            {stats.gamesPlayed > 0 && (
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-4 gap-2 mb-6 bg-dark-200 rounded-xl p-4 border border-zinc-800"
              >
                <div className="stat-box">
                  <span className="stat-value text-xl">{stats.gamesPlayed}</span>
                  <span className="stat-label text-[10px]">Played</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value text-xl">
                    {stats.gamesPlayed > 0
                      ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
                      : 0}%
                  </span>
                  <span className="stat-label text-[10px]">Win %</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value text-xl">{stats.currentStreak}</span>
                  <span className="stat-label text-[10px]">Streak</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value text-xl">{stats.maxStreak}</span>
                  <span className="stat-label text-[10px]">Best</span>
                </div>
              </motion.div>
            )}

            {/* Start Button */}
            <motion.button
              variants={itemVariants}
              onClick={handleNewGame}
              className="w-full py-4 rounded-xl bg-primary hover:bg-primary-light
                     text-white font-bold text-lg uppercase tracking-wider
                     transition-all duration-200 shadow-lg shadow-primary/20"
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              🎮 {hasSavedGame ? 'New Game' : 'Start Game'}
            </motion.button>
          </div>
        </div>

        {/* Keyboard Hint */}
        <motion.div
          variants={itemVariants}
          className="mt-10 text-center text-zinc-600 text-xs"
        >
          Press <kbd className="px-2 py-1 bg-zinc-800 rounded">ENTER</kbd> to start
        </motion.div>

        {/* Footer */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-0 left-0 right-0 mt-8 mb-8 text-center text-zinc-700 text-xs"
        >
          CodeWordle • Built for CrackCode
        </motion.div>
      </motion.div>
    </div>
  );
};

export default StartScreen;
