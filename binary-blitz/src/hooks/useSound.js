// Manages game sound effects using Howler.js

import { useRef, useCallback, useEffect } from 'react';
import { Howl } from 'howler';

/*
 * used Web Audio API synthesis for sounds instead of files
 * This keeps the bundle small and avoids loading external assets
 */
const SOUND_CONFIG = {
  // Sound enabled by default
  enabled: true,
  
  // Master volume (0 to 1)
  volume: 0.5
};

/*
type - Type of sound to create
returns {Function} - Function to play the sound
 */
const createSynthSound = (type) => {
  return () => {
    // Create audio context
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    //generates the tone
    const oscillator = audioContext.createOscillator();
    
    // Create gain node (controls volume)
    const gainNode = audioContext.createGain();
    
    // Connect: oscillator -> gain -> output
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Set initial volume
    gainNode.gain.setValueAtTime(SOUND_CONFIG.volume * 0.3, audioContext.currentTime);
    
    // Configure based on sound type
    switch (type) {
      case 'correct':
        // Happy ascending tone
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.exponentialRampToValueAtTime(783.99, audioContext.currentTime + 0.1); // G5
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.2);
        break;
        
      case 'wrong':
        // Sad descending buzz
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.3);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.3);
        break;
        
      case 'streak':
        // Exciting rising chime
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime); // E5
        oscillator.frequency.exponentialRampToValueAtTime(1046.50, audioContext.currentTime + 0.15); // C6
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.3);
        break;
        
      case 'tick':
        // Subtle tick sound
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(SOUND_CONFIG.volume * 0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.05);
        break;
        
      case 'gameover':
        // Dramatic ending
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime); // A4
        oscillator.frequency.exponentialRampToValueAtTime(110, audioContext.currentTime + 0.5); // A2
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.5);
        break;
        
      case 'highscore':
        // Victory fanfare (plays multiple notes)
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, index) => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          osc.connect(gain);
          gain.connect(audioContext.destination);
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, audioContext.currentTime + index * 0.1);
          gain.gain.setValueAtTime(SOUND_CONFIG.volume * 0.2, audioContext.currentTime + index * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + index * 0.1 + 0.3);
          osc.start(audioContext.currentTime + index * 0.1);
          osc.stop(audioContext.currentTime + index * 0.1 + 0.3);
        });
        break;
        
      case 'click':
        // UI click sound
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
        gainNode.gain.setValueAtTime(SOUND_CONFIG.volume * 0.15, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.05);
        break;
        
      default:
        oscillator.stop();
    }
  };
};


const useSound = () => {
  // Track if sounds are enabled
  const enabledRef = useRef(SOUND_CONFIG.enabled);
  
  // Play a sound by type
  const playSound = useCallback((type) => {
    if (!enabledRef.current) return;
    
    try {
      const playFn = createSynthSound(type);
      playFn();
    } catch (error) {
      // Silently fail if audio context isn't available
      console.warn('Could not play sound:', error);
    }
  }, []);
  
  // Individual sound functions for convenience
  const playCorrect = useCallback(() => playSound('correct'), [playSound]);
  const playWrong = useCallback(() => playSound('wrong'), [playSound]);
  const playStreak = useCallback(() => playSound('streak'), [playSound]);
  const playTick = useCallback(() => playSound('tick'), [playSound]);
  const playGameOver = useCallback(() => playSound('gameover'), [playSound]);
  const playHighScore = useCallback(() => playSound('highscore'), [playSound]);
  const playClick = useCallback(() => playSound('click'), [playSound]);
  
  // Toggle sounds on/off
  const toggleSound = useCallback(() => {
    enabledRef.current = !enabledRef.current;
    return enabledRef.current;
  }, []);
  
  // Set volume (0 to 1)
  const setVolume = useCallback((volume) => {
    SOUND_CONFIG.volume = Math.max(0, Math.min(1, volume));
  }, []);
  
  return {
    // Individual sound players
    playCorrect,
    playWrong,
    playStreak,
    playTick,
    playGameOver,
    playHighScore,
    playClick,
    
    // General player
    playSound,
    
    // Controls
    toggleSound,
    setVolume,
    isEnabled: () => enabledRef.current
  };
};

export default useSound;
