// Functions for calculating scores, multipliers, and managing high scores

import { GAME_CONFIG } from '../constants/gameConfig';

/*
Calculate score for a correct answer

Score formula: BASE_SCORE × (1 + streak × STREAK_MULTIPLIER)
Capped at MAX_MULTIPLIER
streak - Current streak count
difficultyKey - Current difficulty level
returns  - Score details { points, multiplier }
 */
export const calculateScore = (streak, difficultyKey = 'MEDIUM') => {
  // Calculate multiplier based on streak
  const rawMultiplier = 1 + (streak * GAME_CONFIG.STREAK_MULTIPLIER);
  
  // Cap at maximum multiplier
  const multiplier = Math.min(rawMultiplier, GAME_CONFIG.MAX_MULTIPLIER);
  
  // Difficulty bonus (harder = more points)
  const difficultyBonus = {
    'EASY': 1,
    'MEDIUM': 1.5,
    'HARD': 2,
    'EXTREME': 3
  };
  
  // Calculate final points
  const basePoints = GAME_CONFIG.BASE_SCORE;
  const points = Math.round(basePoints * multiplier * (difficultyBonus[difficultyKey] || 1));
  
  return {
    points,
    multiplier: Math.round(multiplier * 10) / 10, // Round to 1 decimal
    streak
  };
};

/*
 Get the streak level and associated message
streak - Current streak count
return {Object|null} - Streak level info or null if no level reached
 */
export const getStreakInfo = (streak) => {
  const { STREAK_LEVELS } = GAME_CONFIG;
  
  if (streak >= STREAK_LEVELS.LEGENDARY) {
    return {
      level: 'LEGENDARY',
      message: '🌟 LEGENDARY! 🌟',
      color: 'neon-pink',
      bgColor: 'bg-pink-500/20',
      textColor: 'text-pink-400',
      emoji: '🌟',
      intensity: 4
    };
  }
  
  if (streak >= STREAK_LEVELS.AMAZING) {
    return {
      level: 'AMAZING',
      message: '⚡ AMAZING! ⚡',
      color: 'neon-purple',
      bgColor: 'bg-purple-500/20',
      textColor: 'text-purple-400',
      emoji: '⚡',
      intensity: 3
    };
  }
  
  if (streak >= STREAK_LEVELS.GREAT) {
    return {
      level: 'GREAT',
      message: '🔥 GREAT! 🔥',
      color: 'neon-orange',
      bgColor: 'bg-orange-500/20',
      textColor: 'text-orange-400',
      emoji: '🔥',
      intensity: 2
    };
  }
  
  if (streak >= STREAK_LEVELS.GOOD) {
    return {
      level: 'GOOD',
      message: '✨ Good! ✨',
      color: 'neon-green',
      bgColor: 'bg-green-500/20',
      textColor: 'text-green-400',
      emoji: '✨',
      intensity: 1
    };
  }
  
  return null;
};

/*
{number} score - Score to potentially save
{string} difficulty - Difficulty level played
{boolean} - True if new high score
 */
export const saveHighScore = (score, difficulty) => {
  const key = `${GAME_CONFIG.STORAGE_KEYS.HIGH_SCORE}_${difficulty}`;
  
  try {
    const currentHigh = localStorage.getItem(key);
    const currentHighScore = currentHigh ? parseInt(currentHigh, 10) : 0;
    
    if (score > currentHighScore) {
      localStorage.setItem(key, String(score));
      
      // Also save the date
      const dateKey = `${key}_date`;
      localStorage.setItem(dateKey, new Date().toISOString());
      
      return true; // New high score!
    }
    
    return false;
  } catch (error) {
    // localStorage might be disabled
    console.warn('Could not save high score:', error);
    return false;
  }
};

/*
Get high score from localStorage

difficulty - Difficulty level
returns {Object} - High score info { score, date }
 */
export const getHighScore = (difficulty) => {
  const key = `${GAME_CONFIG.STORAGE_KEYS.HIGH_SCORE}_${difficulty}`;
  
  try {
    const score = localStorage.getItem(key);
    const dateKey = `${key}_date`;
    const date = localStorage.getItem(dateKey);
    
    return {
      score: score ? parseInt(score, 10) : 0,
      date: date ? new Date(date) : null
    };
  } catch (error) {
    console.warn('Could not load high score:', error);
    return { score: 0, date: null };
  }
};

/*
Get all high scores across difficulties
returns {Object} - Object with difficulty keys and score values
 */
export const getAllHighScores = () => {
  const difficulties = Object.keys(GAME_CONFIG.DIFFICULTY);
  const scores = {};
  
  difficulties.forEach(diff => {
    scores[diff] = getHighScore(diff);
  });
  
  return scores;
};

/*
Save game statistics
 
return {Object} stats - Game statistics to save
 */
export const saveStats = (stats) => {
  const key = GAME_CONFIG.STORAGE_KEYS.STATS;
  
  try {
    // Get existing stats
    const existing = localStorage.getItem(key);
    const existingStats = existing ? JSON.parse(existing) : {
      gamesPlayed: 0,
      totalScore: 0,
      totalCorrect: 0,
      totalWrong: 0,
      bestStreak: 0,
      totalTimePlayed: 0
    };
    
    // Merge new stats
    const updated = {
      gamesPlayed: existingStats.gamesPlayed + 1,
      totalScore: existingStats.totalScore + (stats.score || 0),
      totalCorrect: existingStats.totalCorrect + (stats.correct || 0),
      totalWrong: existingStats.totalWrong + (stats.wrong || 0),
      bestStreak: Math.max(existingStats.bestStreak, stats.maxStreak || 0),
      totalTimePlayed: existingStats.totalTimePlayed + (stats.timePlayed || 0),
      lastPlayed: new Date().toISOString()
    };
    
    localStorage.setItem(key, JSON.stringify(updated));
  } catch (error) {
    console.warn('Could not save stats:', error);
  }
};

/*
Get lifetime statistics
returns {Object} - Lifetime stats
 */
export const getStats = () => {
  const key = GAME_CONFIG.STORAGE_KEYS.STATS;
  
  try {
    const stats = localStorage.getItem(key);
    return stats ? JSON.parse(stats) : null;
  } catch (error) {
    console.warn('Could not load stats:', error);
    return null;
  }
};

/*
 Format score with thousand separators
score - Score to format
returns {string} - Formatted score string
 */
export const formatScore = (score) => {
  return score.toLocaleString();
};

/*
 Calculate accuracy percentage
correct - Correct answers
total - Total answers
returns {number} - Accuracy percentage (0-100)
 */
export const calculateAccuracy = (correct, total) => {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
};

export default {
  calculateScore,
  getStreakInfo,
  saveHighScore,
  getHighScore,
  getAllHighScores,
  saveStats,
  getStats,
  formatScore,
  calculateAccuracy
};
