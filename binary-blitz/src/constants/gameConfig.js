// Adjust these values to change game difficulty and behavior

export const GAME_CONFIG = {
  // TIMER SETTINGS

  INITIAL_TIME: 60,          // Starting time in seconds
  FREEZE_PENALTY: 3,         // Seconds lost on wrong answer
  TIME_BONUS: 2,             // Seconds gained on correct answer
  MIN_TIME_PER_QUESTION: 3,  // Minimum seconds allowed per question
  
// SCORING SETTINGS

  BASE_SCORE: 100,           // Points for correct answer 
  STREAK_MULTIPLIER: 0.5,    // Additional multiplier per streak level
  MAX_MULTIPLIER: 5,         // Maximum score multiplier
  
  // Different visual effects trigger at these streak levels
  STREAK_LEVELS: {
    GOOD: 3,      // Good message
    GREAT: 5,     // Great message + fire effect
    AMAZING: 10,  // Amazing message + intense effects
    LEGENDARY: 20 // LEGENDARY message + maximum effects
  },
  
  DIFFICULTY: {
    EASY: {
      name: 'Easy',
      description: 'Numbers 0-15 (4-bit)',
      minValue: 0,
      maxValue: 15,
      timeBonus: 3,
      freezePenalty: 2
    },
    MEDIUM: {
      name: 'Medium',
      description: 'Numbers 0-255 (8-bit)',
      minValue: 0,
      maxValue: 255,
      timeBonus: 2,
      freezePenalty: 3
    },
    HARD: {
      name: 'Hard',
      description: 'Numbers 0-4095 (12-bit)',
      minValue: 0,
      maxValue: 4095,
      timeBonus: 1,
      freezePenalty: 4
    },
    EXTREME: {
      name: 'Extreme',
      description: 'Numbers 0-65535 (16-bit)',
      minValue: 0,
      maxValue: 65535,
      timeBonus: 1,
      freezePenalty: 5
    }
  },
  

  // All possible conversion challenges
  CONVERSION_TYPES: [
    { from: 'DEC', to: 'BIN', label: 'Decimal → Binary' },
    { from: 'DEC', to: 'HEX', label: 'Decimal → Hex' },
    { from: 'BIN', to: 'DEC', label: 'Binary → Decimal' },
    { from: 'BIN', to: 'HEX', label: 'Binary → Hex' },
    { from: 'HEX', to: 'DEC', label: 'Hex → Decimal' },
    { from: 'HEX', to: 'BIN', label: 'Hex → Binary' }
  ],
  
  // VISUAL SETTINGS

  PARTICLE_COUNT: 20,        // Number of celebration particles
  SHAKE_DURATION: 500,       // Screen shake duration in ms
  FREEZE_DURATION: 300,      // Freeze effect duration in ms
  


  // Keys for localStorage (high scores, settings, etc.)
  STORAGE_KEYS: {
    HIGH_SCORE: 'binary_blitz_high_score',
    SETTINGS: 'binary_blitz_settings',
    STATS: 'binary_blitz_stats'
  }
};


// HELPER FUNCTIONS
/*
streak - Current streak count
returns {number} - Calculated score with multiplier
 */
export const calculateScore = (streak) => {
  const multiplier = Math.min(
    1 + (streak * GAME_CONFIG.STREAK_MULTIPLIER),
    GAME_CONFIG.MAX_MULTIPLIER
  );
  return Math.round(GAME_CONFIG.BASE_SCORE * multiplier);
};

/*
returns {string} - Streak level name
 */
export const getStreakLevel = (streak) => {
  const { STREAK_LEVELS } = GAME_CONFIG;
  
  if (streak >= STREAK_LEVELS.LEGENDARY) return 'LEGENDARY';
  if (streak >= STREAK_LEVELS.AMAZING) return 'AMAZING';
  if (streak >= STREAK_LEVELS.GREAT) return 'GREAT';
  if (streak >= STREAK_LEVELS.GOOD) return 'GOOD';
  return null;
};

/*
returns {string} - Tailwind color class
 */
export const getStreakColor = (streak) => {
  const level = getStreakLevel(streak);
  
  switch (level) {
    case 'LEGENDARY': return 'text-neon-pink';
    case 'AMAZING': return 'text-neon-purple';
    case 'GREAT': return 'text-neon-orange';
    case 'GOOD': return 'text-neon-green';
    default: return 'text-cyber-500';
  }
};

export default GAME_CONFIG;
