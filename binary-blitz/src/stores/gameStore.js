
// Central state management for the entire game
// Zustand is a lightweight alternative to Redux

import { create } from 'zustand';
import { GAME_CONFIG } from '../constants/gameConfig';
import { generateQuestion, checkAnswer } from '../utils/questionGenerator';
import { calculateScore, getStreakInfo, saveHighScore, saveStats } from '../utils/scoring';

const GAME_STATES = {
  IDLE: 'IDLE',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  GAMEOVER: 'GAMEOVER'
};

/*
 Initial state when game first loads
 */
const initialState = {
  // Current game state
  gameState: GAME_STATES.IDLE,
  
  // Difficulty setting
  difficulty: 'MEDIUM',
  
  // Current score
  score: 0,
  
  // Current streak (consecutive correct answers)
  streak: 0,
  
  // Highest streak this game
  maxStreak: 0,
  
  // Remaining time in seconds
  timeRemaining: GAME_CONFIG.INITIAL_TIME,
  
  // Current question
  currentQuestion: null,
  
  // Is timer currently frozen (after wrong answer)
  isFrozen: false,
  
  // Is screen shaking (wrong answer effect)
  isShaking: false,
  
  // Show correct answer celebration
  showCelebration: false,
  
  // Current streak level info
  streakInfo: null,
  
  // Stats for this game session
  stats: {
    correct: 0,
    wrong: 0,
    questionsAnswered: 0
  },
  
  // Was this a new high score?
  isNewHighScore: false,
  
  // User's current input
  userInput: ''
};

/*
 * Zustand for simple function that returns the state and actions
 * The 'set' function is used to update state
 * The 'get' function is used to access current state
 */
const useGameStore = create((set, get) => ({
  // Spread initial state
  ...initialState,

  setDifficulty: (difficulty) => {
    set({ difficulty });
  },
  

 //Start a new game
  
  startGame: () => {
    const { difficulty } = get();
    const difficultySettings = GAME_CONFIG.DIFFICULTY[difficulty];
    
    // Generate first question
    const question = generateQuestion(difficulty);
    
    set({
      gameState: GAME_STATES.PLAYING,
      score: 0,
      streak: 0,
      maxStreak: 0,
      timeRemaining: GAME_CONFIG.INITIAL_TIME,
      currentQuestion: question,
      isFrozen: false,
      isShaking: false,
      showCelebration: false,
      streakInfo: null,
      stats: {
        correct: 0,
        wrong: 0,
        questionsAnswered: 0
      },
      isNewHighScore: false,
      userInput: ''
    });
  },
  
 // Pause the game
  
  pauseGame: () => {
    set({ gameState: GAME_STATES.PAUSED });
  },
  

  // Resume from pause
  
  resumeGame: () => {
    set({ gameState: GAME_STATES.PLAYING });
  },
  

  // End the game (time's up or manual quit)
  
  endGame: () => {
    const { score, difficulty, stats, maxStreak } = get();
    
    // Check if new high score
    const isNewHighScore = saveHighScore(score, difficulty);
    
    // Save game statistics
    saveStats({
      score,
      correct: stats.correct,
      wrong: stats.wrong,
      maxStreak,
      timePlayed: GAME_CONFIG.INITIAL_TIME
    });
    
    set({
      gameState: GAME_STATES.GAMEOVER,
      isNewHighScore
    });
  },
  
  
  // Reset to initial state
  
  resetGame: () => {
    set({ ...initialState });
  },
  
   //{string} input - User's typed answer
   
  setUserInput: (input) => {
    set({ userInput: input });
  },
  
//{string} answer - User's answer

  submitAnswer: (answer) => {
    const state = get();
    const { currentQuestion, streak, difficulty, stats } = state;
    
    // Check if answer is correct
    const isCorrect = checkAnswer(answer, currentQuestion);
    
    if (isCorrect) {
      // Calculate new score
      const scoreResult = calculateScore(streak + 1, difficulty);
      const newStreak = streak + 1;
      const newMaxStreak = Math.max(state.maxStreak, newStreak);
      const streakInfo = getStreakInfo(newStreak);
      
      // Get time bonus from difficulty settings
      const diffSettings = GAME_CONFIG.DIFFICULTY[difficulty];
      const timeBonus = diffSettings.timeBonus;
      
      // Generate next question
      const nextQuestion = generateQuestion(difficulty, currentQuestion);
      
      set({
        score: state.score + scoreResult.points,
        streak: newStreak,
        maxStreak: newMaxStreak,
        streakInfo,
        currentQuestion: nextQuestion,
        timeRemaining: Math.min(
          state.timeRemaining + timeBonus,
          GAME_CONFIG.INITIAL_TIME + 30 // Cap at initial time + 30 seconds
        ),
        showCelebration: true,
        stats: {
          ...stats,
          correct: stats.correct + 1,
          questionsAnswered: stats.questionsAnswered + 1
        },
        userInput: ''
      });
      
      // Reset celebration flag after animation
      setTimeout(() => {
        set({ showCelebration: false });
      }, 500);
      
    } else {
      // Wrong answer - freeze timer and shake screen
      const diffSettings = GAME_CONFIG.DIFFICULTY[difficulty];
      const freezePenalty = diffSettings.freezePenalty;
      
      set({
        streak: 0,
        streakInfo: null,
        isFrozen: true,
        isShaking: true,
        timeRemaining: Math.max(0, state.timeRemaining - freezePenalty),
        stats: {
          ...stats,
          wrong: stats.wrong + 1,
          questionsAnswered: stats.questionsAnswered + 1
        }
      });
      
      // Reset shake effect
      setTimeout(() => {
        set({ isShaking: false });
      }, GAME_CONFIG.SHAKE_DURATION);
      
      // Reset freeze effect
      setTimeout(() => {
        set({ isFrozen: false });
      }, GAME_CONFIG.FREEZE_DURATION + 200);
    }
  },
  
  // Skip current question (penalty applied)
  
  skipQuestion: () => {
    const { difficulty, currentQuestion, stats } = get();
    
    // Generate new question
    const nextQuestion = generateQuestion(difficulty, currentQuestion);
    
    set({
      currentQuestion: nextQuestion,
      streak: 0,
      streakInfo: null,
      userInput: '',
      stats: {
        ...stats,
        wrong: stats.wrong + 1,
        questionsAnswered: stats.questionsAnswered + 1
      }
    });
  },
  
//Decrease timer by 1 second (called every second)
  tick: () => {
    const { timeRemaining, gameState, isFrozen } = get();
    
    // Don't tick if not playing or frozen
    if (gameState !== GAME_STATES.PLAYING || isFrozen) {
      return;
    }
    
    if (timeRemaining <= 1) {
      // Time's up!
      get().endGame();
    } else {
      set({ timeRemaining: timeRemaining - 1 });
    }
  },
  

// Check if game is currently active

  isPlaying: () => get().gameState === GAME_STATES.PLAYING,
  
  
// Check if game is paused

  isPaused: () => get().gameState === GAME_STATES.PAUSED,
  
  
  //  Check if game is over
   
  isGameOver: () => get().gameState === GAME_STATES.GAMEOVER,
  
  
   // Get current multiplier
   
  getMultiplier: () => {
    const { streak } = get();
    return Math.min(
      1 + (streak * GAME_CONFIG.STREAK_MULTIPLIER),
      GAME_CONFIG.MAX_MULTIPLIER
    );
  },
  
  
   //Get difficulty settings
   
  getDifficultySettings: () => {
    const { difficulty } = get();
    return GAME_CONFIG.DIFFICULTY[difficulty];
  }
}));

// Export GAME_STATES for use in components
export { GAME_STATES };

export default useGameStore;
