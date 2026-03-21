// GAME CONFIGURATION
// All game settings in one place for easy tweaking

export const GAME_CONFIG = {
  // SERVER SETTINGS 
  SERVER: {
    MAX_HEALTH: 100,           // Server starting health
    POSITION_X: 85,            // Server position (% from left)
  },
  
  // BUG/ENEMY SETTINGS
  BUGS: {
    BASE_SPEED: 2,             // Base movement speed (% per second)
    SPAWN_POSITION_X: 5,       // Where bugs spawn (% from left)
    DAMAGE_TO_SERVER: 10,      // Damage when bug reaches server
    POINTS_PER_KILL: 50,       // Points for destroying a bug
  },
  
  // TURRET SETTINGS
  TURRET: {
    POSITION_X: 70,            // Turret position (% from left)
    FIRE_DURATION: 300,        // Laser animation duration (ms)
    BUGS_KILLED_PER_CORRECT: 1, // How many bugs destroyed per correct answer
  },
  
  // WAVE SETTINGS
  WAVES: {
    INITIAL_BUG_COUNT: 3,      // Bugs in wave 1
    BUGS_INCREMENT: 2,         // Additional bugs per wave
    MAX_BUGS_PER_WAVE: 15,     // Maximum bugs in any wave
    SPAWN_INTERVAL: 2000,      // Ms between bug spawns
    WAVE_DELAY: 3000,          // Ms delay between waves
  },
  
  // QUESTION SETTINGS
  QUESTIONS: {
    TIME_LIMIT: 15,            // Seconds to answer
    CORRECT_TIME_BONUS: 3,     // Extra seconds for correct answer
    OPTIONS_COUNT: 4,          // Number of answer options
  },
  
  // DIFFICULTY LEVELS
  DIFFICULTY: {
    EASY: {
      name: 'Easy',
      description: 'Basic concepts',
      bugSpeed: 1.5,
      questionTime: 20,
      bugDamage: 8,
    },
    MEDIUM: {
      name: 'Medium',
      description: 'Intermediate topics',
      bugSpeed: 2,
      questionTime: 15,
      bugDamage: 10,
    },
    HARD: {
      name: 'Hard',
      description: 'Advanced challenges',
      bugSpeed: 3,
      questionTime: 12,
      bugDamage: 15,
    },
    EXTREME: {
      name: 'Extreme',
      description: 'Expert level',
      bugSpeed: 4,
      questionTime: 10,
      bugDamage: 20,
    },
  },
  
  // CATEGORIES
  CATEGORIES: [
    'JavaScript',
    'Python',
    'HTML/CSS',
    'SQL',
    'General IT',
    'Networking',
    'Data Structures',
    'Algorithms',
  ],
  
  // VISUAL SETTINGS
  VISUALS: {
    EXPLOSION_DURATION: 500,
    SHAKE_DURATION: 500,
    LASER_DURATION: 300,
  },
  
  // STORAGE KEYS
  STORAGE_KEYS: {
    HIGH_SCORE: 'code_defense_high_score',
    SETTINGS: 'code_defense_settings',
    STATS: 'code_defense_stats',
  },
};

// BUG TYPES
// Different types of bugs with unique properties
export const BUG_TYPES = {
  BASIC: {
    id: 'basic',
    emoji: '🐛',
    name: 'Bug',
    health: 1,
    speed: 1,
    points: 50,
    damage: 10,
  },
  BEETLE: {
    id: 'beetle',
    emoji: '🪲',
    name: 'Beetle',
    health: 2,
    speed: 0.8,
    points: 100,
    damage: 15,
  },
  SPIDER: {
    id: 'spider',
    emoji: '🕷️',
    name: 'Spider',
    health: 1,
    speed: 1.5,
    points: 75,
    damage: 8,
  },
  VIRUS: {
    id: 'virus',
    emoji: '🦠',
    name: 'Virus',
    health: 3,
    speed: 0.6,
    points: 150,
    damage: 25,
  },
};

// HELPER FUNCTIONS

/**
 * Get bugs for a specific wave
 * @param {number} waveNumber - Current wave number
 * @returns {number} - Number of bugs to spawn
 */
export const getBugsForWave = (waveNumber) => {
  const { INITIAL_BUG_COUNT, BUGS_INCREMENT, MAX_BUGS_PER_WAVE } = GAME_CONFIG.WAVES;
  const count = INITIAL_BUG_COUNT + (waveNumber - 1) * BUGS_INCREMENT;
  return Math.min(count, MAX_BUGS_PER_WAVE);
};

/**
 * Get a random bug type based on wave number
 * @param {number} waveNumber - Current wave
 * @returns {Object} - Bug type configuration
 */
export const getRandomBugType = (waveNumber) => {
  const types = Object.values(BUG_TYPES);
  
  // Earlier waves have simpler bugs
  if (waveNumber <= 2) {
    return BUG_TYPES.BASIC;
  }
  
  if (waveNumber <= 4) {
    const available = [BUG_TYPES.BASIC, BUG_TYPES.SPIDER];
    return available[Math.floor(Math.random() * available.length)];
  }
  
  if (waveNumber <= 6) {
    const available = [BUG_TYPES.BASIC, BUG_TYPES.SPIDER, BUG_TYPES.BEETLE];
    return available[Math.floor(Math.random() * available.length)];
  }
  
  // Later waves can have any bug
  return types[Math.floor(Math.random() * types.length)];
};

export default GAME_CONFIG;
