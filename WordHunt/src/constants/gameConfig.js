// ==============================================
// GAME CONFIGURATION
// ==============================================

export const GAME_CONFIG = {
  // ===================
  // DIFFICULTY LEVELS
  // Grid format: wordLength x maxGuesses
  // ===================
  DIFFICULTY: {
    EASY: {
      name: 'Easy',
      wordLength: 3,        // 3-letter words
      maxGuesses: 4,        // 4 attempts
      description: '3×4 grid',
      color: 'green',
      hintsAtStart: 3,      // Initial hints shown
      extraHintInterval: 2, // Give extra hint every N wrong guesses
    },
    MEDIUM: {
      name: 'Medium',
      wordLength: 4,        // 4-letter words
      maxGuesses: 6,        // 6 attempts
      description: '4×6 grid',
      color: 'yellow',
      hintsAtStart: 3,
      extraHintInterval: 2,
    },
    HARD: {
      name: 'Hard',
      wordLength: 5,        // 5-letter words
      maxGuesses: 6,        // 6 attempts
      description: '5×6 grid',
      color: 'orange',
      hintsAtStart: 3,
      extraHintInterval: 2,
    },
    EXPERT: {
      name: 'Expert',
      wordLength: 6,        // 6-letter words
      maxGuesses: 6,        // 6 attempts
      description: '6×6 grid',
      color: 'red',
      hintsAtStart: 3,
      extraHintInterval: 2,
    },
  },
  
  // ===================
  // CELL STATES
  // ===================
  CELL_STATE: {
    EMPTY: 'empty',
    FILLED: 'filled',
    CORRECT: 'correct',   // Green - right letter, right position
    PRESENT: 'present',   // Yellow - right letter, wrong position
    ABSENT: 'absent',     // Gray - letter not in word
  },
  
  // ===================
  // GAME STATES
  // ===================
  GAME_STATE: {
    IDLE: 'IDLE',         // Menu/Start screen
    PLAYING: 'PLAYING',   // Game in progress
    PAUSED: 'PAUSED',     // Game paused (returned to menu)
    WON: 'WON',           // Player guessed correctly
    LOST: 'LOST',         // Out of guesses
  },
  
  // ===================
  // KEYBOARD LAYOUT
  // ===================
  KEYBOARD: {
    ROW_1: ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ROW_2: ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ROW_3: ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
  },
  
  // ===================
  // ANIMATION TIMINGS
  // ===================
  ANIMATION: {
    FLIP_DELAY: 250,      // Delay between each cell flip
    FLIP_DURATION: 500,   // Duration of flip animation
    SHAKE_DURATION: 500,  // Invalid word shake
    POP_DURATION: 100,    // Letter entry pop
  },
  
  // ===================
  // STORAGE KEYS
  // ===================
  STORAGE_KEYS: {
    STATS: 'codewordle_stats',
    SETTINGS: 'codewordle_settings',
    SAVED_GAME: 'codewordle_saved_game',
  },
  
  // ===================
  // MESSAGES
  // ===================
  MESSAGES: {
    WIN: [
      'Genius! 🧠',
      'Magnificent! ✨',
      'Impressive! 🎯',
      'Splendid! 🌟',
      'Great! 👍',
      'Phew! 😅',
    ],
    LOSE: 'Better luck next time! 💪',
    INVALID_WORD: 'Not a valid word! ❌',
    NOT_ENOUGH_LETTERS: 'Not enough letters! ⚠️',
    NEW_HINT: 'New hint unlocked! 💡',
  },
};

/**
 * Get win message based on number of guesses
 * @param {number} guesses - Number of guesses taken
 * @returns {string} - Win message
 */
export const getWinMessage = (guesses) => {
  const messages = GAME_CONFIG.MESSAGES.WIN;
  const index = Math.min(guesses - 1, messages.length - 1);
  return messages[index];
};

export default GAME_CONFIG;
