// ==============================================
// GAME STATE STORE (Zustand)
// ==============================================
// Manages all game state for CodeWordle

import { create } from 'zustand';
import { GAME_CONFIG } from '../constants/gameConfig';
import { getRandomWord, isValidWord } from '../data/words';

const { CELL_STATE, GAME_STATE } = GAME_CONFIG;

/**
 * Create empty grid based on difficulty
 * @param {number} rows - Number of guess attempts
 * @param {number} cols - Word length
 */
const createEmptyGrid = (rows, cols) => {
  return Array(rows).fill(null).map(() => 
    Array(cols).fill(null).map(() => ({
      letter: '',
      state: CELL_STATE.EMPTY,
    }))
  );
};

/**
 * Initial state
 */
const initialState = {
  // Game state
  gameState: GAME_STATE.IDLE,
  difficulty: 'MEDIUM',
  
  // Current word to guess
  targetWord: null,
  targetHints: [],
  targetCategory: '',
  
  // Grid state
  grid: [],
  currentRow: 0,
  currentCol: 0,
  
  // Hint system - progressive hints
  visibleHints: 3,        // Number of hints currently visible
  wrongGuessCount: 0,     // Track wrong guesses for extra hints
  
  // Keyboard state (tracks letter states for visual feedback)
  keyboardState: {},
  
  // UI state
  isRevealing: false,
  shakingRow: -1,
  showToast: null,
  toastType: 'info',
  
  // Saved game indicator
  hasSavedGame: false,
  
  // Statistics
  stats: {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: [0, 0, 0, 0, 0, 0],
  },
};

/**
 * Create the Zustand store
 */
const useGameStore = create((set, get) => ({
  ...initialState,
  
  // ===================
  // ACTIONS
  // ===================
  
  /**
   * Set difficulty level
   */
  setDifficulty: (difficulty) => {
    set({ difficulty });
  },
  
  /**
   * Start a new game
   */
  startGame: () => {
    const { difficulty } = get();
    const settings = GAME_CONFIG.DIFFICULTY[difficulty];
    const wordData = getRandomWord(settings.wordLength);
    
    console.log('🎮 New game started!');
    console.log('🎯 Target word:', wordData.word);
    console.log('📊 Grid size:', `${settings.wordLength}×${settings.maxGuesses}`);
    
    // Clear any saved game
    try {
      localStorage.removeItem(GAME_CONFIG.STORAGE_KEYS.SAVED_GAME);
    } catch (e) {}
    
    set({
      gameState: GAME_STATE.PLAYING,
      targetWord: wordData.word.toUpperCase(),
      targetHints: wordData.hints,
      targetCategory: wordData.category,
      grid: createEmptyGrid(settings.maxGuesses, settings.wordLength),
      currentRow: 0,
      currentCol: 0,
      visibleHints: settings.hintsAtStart,
      wrongGuessCount: 0,
      keyboardState: {},
      isRevealing: false,
      shakingRow: -1,
      showToast: null,
      hasSavedGame: false,
    });
  },
  
  /**
   * Resume a saved game
   */
  resumeGame: () => {
    try {
      const saved = localStorage.getItem(GAME_CONFIG.STORAGE_KEYS.SAVED_GAME);
      if (saved) {
        const gameData = JSON.parse(saved);
        set({
          ...gameData,
          gameState: GAME_STATE.PLAYING,
          isRevealing: false,
          shakingRow: -1,
          showToast: null,
        });
        console.log('🔄 Game resumed!');
      }
    } catch (e) {
      console.error('Failed to resume game:', e);
    }
  },
  
  /**
   * Save current game state and go to menu
   */
  pauseGame: () => {
    const { 
      gameState, difficulty, targetWord, targetHints, targetCategory,
      grid, currentRow, currentCol, visibleHints, wrongGuessCount, keyboardState 
    } = get();
    
    // Only save if actually playing
    if (gameState !== GAME_STATE.PLAYING) {
      set({ gameState: GAME_STATE.IDLE });
      return;
    }
    
    // Save game state
    const gameData = {
      difficulty,
      targetWord,
      targetHints,
      targetCategory,
      grid,
      currentRow,
      currentCol,
      visibleHints,
      wrongGuessCount,
      keyboardState,
    };
    
    try {
      localStorage.setItem(GAME_CONFIG.STORAGE_KEYS.SAVED_GAME, JSON.stringify(gameData));
      console.log('💾 Game saved!');
    } catch (e) {
      console.error('Failed to save game:', e);
    }
    
    set({ 
      gameState: GAME_STATE.IDLE,
      hasSavedGame: true,
    });
  },
  
  /**
   * Check if there's a saved game
   */
  checkSavedGame: () => {
    try {
      const saved = localStorage.getItem(GAME_CONFIG.STORAGE_KEYS.SAVED_GAME);
      set({ hasSavedGame: !!saved });
      return !!saved;
    } catch (e) {
      return false;
    }
  },
  
  /**
   * Clear saved game
   */
  clearSavedGame: () => {
    try {
      localStorage.removeItem(GAME_CONFIG.STORAGE_KEYS.SAVED_GAME);
    } catch (e) {}
    set({ hasSavedGame: false });
  },
  
  /**
   * Add a letter to current position
   */
  addLetter: (letter) => {
    const { gameState, grid, currentRow, currentCol, difficulty, isRevealing } = get();
    
    if (gameState !== GAME_STATE.PLAYING || isRevealing) return;
    
    const settings = GAME_CONFIG.DIFFICULTY[difficulty];
    
    if (currentCol >= settings.wordLength) return;
    
    const newGrid = grid.map((row, rowIndex) => {
      if (rowIndex !== currentRow) return row;
      return row.map((cell, colIndex) => {
        if (colIndex !== currentCol) return cell;
        return {
          letter: letter.toUpperCase(),
          state: CELL_STATE.FILLED,
        };
      });
    });
    
    set({
      grid: newGrid,
      currentCol: currentCol + 1,
    });
  },
  
  /**
   * Remove last letter (backspace)
   */
  removeLetter: () => {
    const { gameState, grid, currentRow, currentCol, isRevealing } = get();
    
    if (gameState !== GAME_STATE.PLAYING || isRevealing) return;
    if (currentCol <= 0) return;
    
    const newGrid = grid.map((row, rowIndex) => {
      if (rowIndex !== currentRow) return row;
      return row.map((cell, colIndex) => {
        if (colIndex !== currentCol - 1) return cell;
        return {
          letter: '',
          state: CELL_STATE.EMPTY,
        };
      });
    });
    
    set({
      grid: newGrid,
      currentCol: currentCol - 1,
    });
  },
  
  /**
   * Submit current guess
   */
  submitGuess: () => {
    const { 
      gameState, grid, currentRow, currentCol, 
      difficulty, targetWord, keyboardState, isRevealing,
      wrongGuessCount, visibleHints, targetHints
    } = get();
    
    if (gameState !== GAME_STATE.PLAYING || isRevealing) return;
    
    const settings = GAME_CONFIG.DIFFICULTY[difficulty];
    const wordLength = settings.wordLength;
    const maxGuesses = settings.maxGuesses;
    
    // Check if word is complete
    if (currentCol < wordLength) {
      get().showMessage(GAME_CONFIG.MESSAGES.NOT_ENOUGH_LETTERS, 'error');
      set({ shakingRow: currentRow });
      setTimeout(() => set({ shakingRow: -1 }), 600);
      return;
    }
    
    // Get the guessed word
    const guessedWord = grid[currentRow].map(cell => cell.letter).join('');
    
    // ========================================
    // VALIDATE WORD - Must be in word list!
    // ========================================
    if (!isValidWord(guessedWord, wordLength)) {
      get().showMessage(GAME_CONFIG.MESSAGES.INVALID_WORD, 'error');
      set({ shakingRow: currentRow });
      setTimeout(() => set({ shakingRow: -1 }), 600);
      return;
    }
    
    console.log(`📝 Guess #${currentRow + 1}: ${guessedWord} (Target: ${targetWord})`);
    
    // Start reveal animation
    set({ isRevealing: true });
    
    // === CALCULATE COLOR STATES ===
    const targetLetters = targetWord.split('');
    const guessLetters = guessedWord.split('');
    const cellStates = new Array(wordLength).fill(CELL_STATE.ABSENT);
    const usedTargetIndices = new Set();
    
    // PASS 1: Find CORRECT (green) letters
    for (let i = 0; i < wordLength; i++) {
      if (guessLetters[i] === targetLetters[i]) {
        cellStates[i] = CELL_STATE.CORRECT;
        usedTargetIndices.add(i);
      }
    }
    
    // PASS 2: Find PRESENT (yellow) letters
    for (let i = 0; i < wordLength; i++) {
      if (cellStates[i] === CELL_STATE.CORRECT) continue;
      
      const guessLetter = guessLetters[i];
      
      for (let j = 0; j < wordLength; j++) {
        if (!usedTargetIndices.has(j) && targetLetters[j] === guessLetter) {
          cellStates[i] = CELL_STATE.PRESENT;
          usedTargetIndices.add(j);
          break;
        }
      }
    }
    
    // === UPDATE GRID ===
    const newGrid = grid.map((row, rowIndex) => {
      if (rowIndex !== currentRow) return row;
      return row.map((cell, colIndex) => ({
        ...cell,
        state: cellStates[colIndex],
      }));
    });
    
    // === UPDATE KEYBOARD ===
    const newKeyboardState = { ...keyboardState };
    
    for (let i = 0; i < wordLength; i++) {
      const letter = guessLetters[i];
      const newState = cellStates[i];
      const currentState = newKeyboardState[letter];
      
      if (newState === CELL_STATE.CORRECT) {
        newKeyboardState[letter] = CELL_STATE.CORRECT;
      } else if (newState === CELL_STATE.PRESENT && currentState !== CELL_STATE.CORRECT) {
        newKeyboardState[letter] = CELL_STATE.PRESENT;
      } else if (!currentState) {
        newKeyboardState[letter] = CELL_STATE.ABSENT;
      }
    }
    
    // Check if this is a win
    const isWin = guessedWord === targetWord;
    
    // === PROGRESSIVE HINT SYSTEM ===
    let newWrongGuessCount = wrongGuessCount;
    let newVisibleHints = visibleHints;
    
    if (!isWin) {
      newWrongGuessCount++;
      
      // Check if we should reveal another hint
      const extraHintInterval = settings.extraHintInterval;
      if (newWrongGuessCount > 0 && 
          newWrongGuessCount % extraHintInterval === 0 &&
          newVisibleHints < targetHints.length) {
        newVisibleHints++;
        // Show toast about new hint
        setTimeout(() => {
          get().showMessage(GAME_CONFIG.MESSAGES.NEW_HINT, 'info');
        }, wordLength * GAME_CONFIG.ANIMATION.FLIP_DELAY + 500);
      }
    }
    
    // Apply updates
    set({ 
      grid: newGrid, 
      keyboardState: newKeyboardState,
      wrongGuessCount: newWrongGuessCount,
      visibleHints: newVisibleHints,
    });
    
    // Check win/loss after animation
    const revealDelay = wordLength * GAME_CONFIG.ANIMATION.FLIP_DELAY + 300;
    
    setTimeout(() => {
      const isLastGuess = currentRow >= maxGuesses - 1;
      
      console.log(`🎯 Win: ${isWin}, Last guess: ${isLastGuess}, Row: ${currentRow + 1}/${maxGuesses}`);
      
      if (isWin) {
        console.log('🎉 Player won!');
        get().handleWin(currentRow + 1);
      } else if (isLastGuess) {
        console.log('😢 Player lost! Word was:', targetWord);
        get().handleLoss();
      } else {
        set({
          currentRow: currentRow + 1,
          currentCol: 0,
          isRevealing: false,
        });
      }
    }, revealDelay);
  },
  
  /**
   * Handle winning the game
   */
  handleWin: (guessCount) => {
    const { stats } = get();
    
    const newStats = {
      ...stats,
      gamesPlayed: stats.gamesPlayed + 1,
      gamesWon: stats.gamesWon + 1,
      currentStreak: stats.currentStreak + 1,
      maxStreak: Math.max(stats.maxStreak, stats.currentStreak + 1),
      guessDistribution: [...stats.guessDistribution],
    };
    newStats.guessDistribution[guessCount - 1]++;
    
    try {
      localStorage.setItem(GAME_CONFIG.STORAGE_KEYS.STATS, JSON.stringify(newStats));
      localStorage.removeItem(GAME_CONFIG.STORAGE_KEYS.SAVED_GAME);
    } catch (e) {}
    
    set({
      gameState: GAME_STATE.WON,
      stats: newStats,
      isRevealing: false,
      hasSavedGame: false,
    });
  },
  
  /**
   * Handle losing the game
   */
  handleLoss: () => {
    const { stats } = get();
    
    const newStats = {
      ...stats,
      gamesPlayed: stats.gamesPlayed + 1,
      currentStreak: 0,
    };
    
    try {
      localStorage.setItem(GAME_CONFIG.STORAGE_KEYS.STATS, JSON.stringify(newStats));
      localStorage.removeItem(GAME_CONFIG.STORAGE_KEYS.SAVED_GAME);
    } catch (e) {}
    
    set({
      gameState: GAME_STATE.LOST,
      stats: newStats,
      isRevealing: false,
      hasSavedGame: false,
    });
  },
  
  /**
   * Show toast notification
   */
  showMessage: (message, type = 'info') => {
    set({ showToast: message, toastType: type });
    
    setTimeout(() => {
      set({ showToast: null });
    }, 2000);
  },
  
  /**
   * Reset game to menu
   */
  resetGame: () => {
    const { stats, difficulty } = get();
    
    // Clear saved game
    try {
      localStorage.removeItem(GAME_CONFIG.STORAGE_KEYS.SAVED_GAME);
    } catch (e) {}
    
    set({ 
      ...initialState,
      stats,
      difficulty,
      hasSavedGame: false,
    });
  },
  
  /**
   * Load stats from localStorage
   */
  loadStats: () => {
    try {
      const saved = localStorage.getItem(GAME_CONFIG.STORAGE_KEYS.STATS);
      if (saved) {
        set({ stats: JSON.parse(saved) });
      }
    } catch (e) {}
    
    // Also check for saved game
    get().checkSavedGame();
  },
  
  // ===================
  // SELECTORS
  // ===================
  
  getWordLength: () => {
    const { difficulty } = get();
    return GAME_CONFIG.DIFFICULTY[difficulty].wordLength;
  },
  
  getMaxGuesses: () => {
    const { difficulty } = get();
    return GAME_CONFIG.DIFFICULTY[difficulty].maxGuesses;
  },
  
  getRemainingGuesses: () => {
    const { currentRow, difficulty } = get();
    return GAME_CONFIG.DIFFICULTY[difficulty].maxGuesses - currentRow;
  },
  
  getVisibleHintsArray: () => {
    const { targetHints, visibleHints } = get();
    return targetHints.slice(0, visibleHints);
  },
  
  getTotalHints: () => {
    const { targetHints } = get();
    return targetHints.length;
  },
}));

export { GAME_STATE, CELL_STATE };
export default useGameStore;
