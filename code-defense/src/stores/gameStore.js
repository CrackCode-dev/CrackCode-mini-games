// GAME STATE STORE (Zustand)
// Central state management for Code Defense
// Handles bugs, server health, waves, and questions

import { create } from 'zustand';
import { GAME_CONFIG, getRandomBugType, getBugsForWave } from '../constants/gameConfig';
import { getRandomQuestion, shuffleOptions } from '../data/questions';

/**
 * Game States
 */
const GAME_STATES = {
  IDLE: 'IDLE',           // Main menu
  PLAYING: 'PLAYING',     // Game in progress
  ANSWERING: 'ANSWERING', // Answering a question
  PAUSED: 'PAUSED',       // Game paused
  GAMEOVER: 'GAMEOVER',   // Game ended
  VICTORY: 'VICTORY',     // Beat all waves (optional)
};

/**
 * Create a new bug entity
 */
const createBug = (id, waveNumber) => {
  const bugType = getRandomBugType(waveNumber);
  
  return {
    id,
    type: bugType.id,
    emoji: bugType.emoji,
    name: bugType.name,
    health: bugType.health,
    maxHealth: bugType.health,
    speed: bugType.speed,
    points: bugType.points,
    damage: bugType.damage,
    positionX: GAME_CONFIG.BUGS.SPAWN_POSITION_X,
    positionY: 20 + Math.random() * 60, // Random Y between 20-80%
    isAlive: true,
    createdAt: Date.now(),
  };
};

/**
 * Initial game state
 */
const initialState = {
  // Game state
  gameState: GAME_STATES.IDLE,
  difficulty: 'MEDIUM',
  
  // Server
  serverHealth: GAME_CONFIG.SERVER.MAX_HEALTH,
  maxServerHealth: GAME_CONFIG.SERVER.MAX_HEALTH,
  
  // Bugs/Enemies
  bugs: [],
  nextBugId: 1,
  
  // Wave system
  currentWave: 0,
  bugsRemainingInWave: 0,
  bugsSpawnedInWave: 0,
  isWaveActive: false,
  
  // Turret
  isTurretFiring: false,
  targetBugId: null,
  
  // Question system
  currentQuestion: null,
  questionTimeRemaining: 0,
  usedQuestionIds: [],
  
  // Scoring
  score: 0,
  bugsKilled: 0,
  questionsCorrect: 0,
  questionsWrong: 0,
  
  // Visual effects
  showExplosion: null,
  showDamageOverlay: false,
  isShaking: false,
  
  // High score
  isNewHighScore: false,
};

const useGameStore = create((set, get) => ({
  ...initialState,
  
  // GAME ACTIONS

  setDifficulty: (difficulty) => {
    set({ difficulty });
  },
  
  /**
   * Start a new game
   */
  startGame: () => {
    set({
      ...initialState,
      gameState: GAME_STATES.PLAYING,
      difficulty: get().difficulty,
      currentWave: 0,
    });
    
    // Start first wave after a short delay
    setTimeout(() => {
      get().startNextWave();
    }, 1000);
  },
  
  // Start the next wave
  
  startNextWave: () => {
    const { currentWave, difficulty } = get();
    const newWave = currentWave + 1;
    const bugsCount = getBugsForWave(newWave);
    
    set({
      currentWave: newWave,
      bugsRemainingInWave: bugsCount,
      bugsSpawnedInWave: 0,
      isWaveActive: true,
    });
  },
  

   // Spawn a new bug

  spawnBug: () => {
    const { nextBugId, currentWave, bugsSpawnedInWave, bugsRemainingInWave, bugs } = get();
    
    // Check if we should spawn more bugs
    if (bugsSpawnedInWave >= getBugsForWave(currentWave)) {
      return;
    }
    
    const newBug = createBug(nextBugId, currentWave);
    
    set({
      bugs: [...bugs, newBug],
      nextBugId: nextBugId + 1,
      bugsSpawnedInWave: bugsSpawnedInWave + 1,
    });
  },
  
  
   // Move all bugs toward the server
   
  moveBugs: () => {
    const { bugs, difficulty, gameState } = get();
    
    if (gameState !== GAME_STATES.PLAYING) return;
    
    const diffSettings = GAME_CONFIG.DIFFICULTY[difficulty];
    const speed = GAME_CONFIG.BUGS.BASE_SPEED * diffSettings.bugSpeed * 0.016; // Per frame
    
    const updatedBugs = bugs.map(bug => {
      if (!bug.isAlive) return bug;
      
      const newX = bug.positionX + (speed * bug.speed);
      
      // Check if bug reached server
      if (newX >= GAME_CONFIG.SERVER.POSITION_X - 5) {
        // Bug damages server
        get().bugReachesServer(bug);
        return { ...bug, isAlive: false };
      }
      
      return { ...bug, positionX: newX };
    });
    
    // Remove dead bugs
    const aliveBugs = updatedBugs.filter(bug => bug.isAlive);
    
    set({ bugs: aliveBugs });
  },
  
 
   // Bug reaches the server and deals damage
  
  bugReachesServer: (bug) => {
    const { serverHealth, difficulty } = get();
    const diffSettings = GAME_CONFIG.DIFFICULTY[difficulty];
    const damage = bug.damage * (diffSettings.bugDamage / 10);
    
    const newHealth = Math.max(0, serverHealth - damage);
    
    set({
      serverHealth: newHealth,
      showDamageOverlay: true,
      isShaking: true,
      bugsRemainingInWave: get().bugsRemainingInWave - 1,
    });
    
    // Reset visual effects
    setTimeout(() => {
      set({ showDamageOverlay: false, isShaking: false });
    }, 500);
    
    // Check for game over
    if (newHealth <= 0) {
      get().endGame();
    }
  },
  

   // Show a question to the player
  
  showQuestion: () => {
    const { usedQuestionIds, difficulty } = get();
    const diffSettings = GAME_CONFIG.DIFFICULTY[difficulty];
    
    // Get a random question
    const question = shuffleOptions(getRandomQuestion(null, null, usedQuestionIds));
    
    set({
      gameState: GAME_STATES.ANSWERING,
      currentQuestion: question,
      questionTimeRemaining: diffSettings.questionTime,
      usedQuestionIds: [...usedQuestionIds, question.id],
    });
  },
  
 
   // Answer a question
  
  answerQuestion: (selectedIndex) => {
    const { currentQuestion, bugs, score, questionsCorrect, questionsWrong, bugsRemainingInWave } = get();
    
    if (!currentQuestion) return;
    
    const isCorrect = selectedIndex === currentQuestion.correctIndex;
    
    if (isCorrect) {
      // Find the closest bug to destroy
      const aliveBugs = bugs.filter(b => b.isAlive);
      if (aliveBugs.length > 0) {
        // Sort by position (closest to server first)
        const sortedBugs = [...aliveBugs].sort((a, b) => b.positionX - a.positionX);
        const targetBug = sortedBugs[0];
        
        // Fire turret at bug
        get().fireTurret(targetBug.id);
      }
      
      set({
        questionsCorrect: questionsCorrect + 1,
      });
    } else {
      // Wrong answer - bugs move faster temporarily or spawn extra
      set({
        questionsWrong: questionsWrong + 1,
        isShaking: true,
      });
      
      setTimeout(() => {
        set({ isShaking: false });
      }, 500);
    }
    
    // Return to playing state
    set({
      gameState: GAME_STATES.PLAYING,
      currentQuestion: null,
    });
  },
  

   // Question timer tick

  questionTick: () => {
    const { questionTimeRemaining, gameState } = get();
    
    if (gameState !== GAME_STATES.ANSWERING) return;
    
    if (questionTimeRemaining <= 1) {
      // Time's up - treat as wrong answer
      get().answerQuestion(-1);
    } else {
      set({ questionTimeRemaining: questionTimeRemaining - 1 });
    }
  },
  
  
   // Fire the turret at a bug

  fireTurret: (bugId) => {
    const { bugs, score, bugsKilled, bugsRemainingInWave } = get();
    
    set({
      isTurretFiring: true,
      targetBugId: bugId,
    });
    
    // After laser animation, destroy the bug
    setTimeout(() => {
      const bug = bugs.find(b => b.id === bugId);
      
      if (bug) {
        // Show explosion
        set({
          showExplosion: { x: bug.positionX, y: bug.positionY },
        });
        
        // Update bug health
        const updatedBugs = bugs.map(b => {
          if (b.id === bugId) {
            const newHealth = b.health - 1;
            if (newHealth <= 0) {
              return { ...b, isAlive: false };
            }
            return { ...b, health: newHealth };
          }
          return b;
        });
        
        // Check if bug was killed
        const targetBug = updatedBugs.find(b => b.id === bugId);
        const wasKilled = !targetBug || !targetBug.isAlive;
        
        set({
          bugs: updatedBugs.filter(b => b.isAlive),
          isTurretFiring: false,
          targetBugId: null,
          score: wasKilled ? score + bug.points : score,
          bugsKilled: wasKilled ? bugsKilled + 1 : bugsKilled,
          bugsRemainingInWave: wasKilled ? bugsRemainingInWave - 1 : bugsRemainingInWave,
        });
        
        // Clear explosion
        setTimeout(() => {
          set({ showExplosion: null });
        }, 500);
      } else {
        set({
          isTurretFiring: false,
          targetBugId: null,
        });
      }
    }, GAME_CONFIG.VISUALS.LASER_DURATION);
  },
  
 
   // Check if wave is complete
  
  checkWaveComplete: () => {
    const { bugsRemainingInWave, bugs, isWaveActive, gameState } = get();
    
    if (gameState !== GAME_STATES.PLAYING && gameState !== GAME_STATES.ANSWERING) return;
    
    // Wave is complete when all bugs are spawned and killed
    if (isWaveActive && bugsRemainingInWave <= 0 && bugs.filter(b => b.isAlive).length === 0) {
      set({ isWaveActive: false });
      
      // Start next wave after delay
      setTimeout(() => {
        if (get().gameState === GAME_STATES.PLAYING || get().gameState === GAME_STATES.ANSWERING) {
          get().startNextWave();
        }
      }, GAME_CONFIG.WAVES.WAVE_DELAY);
    }
  },
  
 
   // Pause the game
  
  pauseGame: () => {
    set({ gameState: GAME_STATES.PAUSED });
  },
  

   // Resume from pause
   
  resumeGame: () => {
    const { currentQuestion } = get();
    set({ 
      gameState: currentQuestion ? GAME_STATES.ANSWERING : GAME_STATES.PLAYING 
    });
  },
  
  
   // End the game
  
  endGame: () => {
    const { score, difficulty } = get();
    
    // Check high score
    let isNewHighScore = false;
    try {
      const key = `${GAME_CONFIG.STORAGE_KEYS.HIGH_SCORE}_${difficulty}`;
      const currentHigh = localStorage.getItem(key);
      if (!currentHigh || score > parseInt(currentHigh, 10)) {
        localStorage.setItem(key, String(score));
        isNewHighScore = true;
      }
    } catch (e) {
      console.warn('Could not save high score');
    }
    
    set({
      gameState: GAME_STATES.GAMEOVER,
      isNewHighScore,
    });
  },
  

   // Reset to main menu

  resetGame: () => {
    set({ ...initialState });
  },
  
  // SELECTORS
  
  isPlaying: () => get().gameState === GAME_STATES.PLAYING,
  isAnswering: () => get().gameState === GAME_STATES.ANSWERING,
  isPaused: () => get().gameState === GAME_STATES.PAUSED,
  isGameOver: () => get().gameState === GAME_STATES.GAMEOVER,
  
  getHealthPercentage: () => {
    const { serverHealth, maxServerHealth } = get();
    return (serverHealth / maxServerHealth) * 100;
  },
  
  getAliveBugs: () => {
    return get().bugs.filter(b => b.isAlive);
  },
}));

export { GAME_STATES };
export default useGameStore;
