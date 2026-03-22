// useSound HOOK
// Synthesized sound effects for the game

import { useCallback, useRef } from 'react';


 // Sound configuration

const SOUND_CONFIG = {
  enabled: true,
  volume: 0.4,
};


 // Create synthesized sounds using Web Audio API

const createSynthSound = (type) => {
  return () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      gainNode.gain.setValueAtTime(SOUND_CONFIG.volume * 0.3, audioContext.currentTime);
      
      switch (type) {
        case 'laser':
          // Pew pew laser sound
          oscillator.type = 'sawtooth';
          oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.15);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 0.15);
          break;
          
        case 'explosion':
          // Boom explosion
          oscillator.type = 'sawtooth';
          oscillator.frequency.setValueAtTime(150, audioContext.currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.3);
          gainNode.gain.setValueAtTime(SOUND_CONFIG.volume * 0.5, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 0.3);
          break;
          
        case 'correct':
          // Happy correct sound
          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
          oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
          oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 0.3);
          break;
          
        case 'wrong':
          // Sad wrong sound
          oscillator.type = 'square';
          oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.3);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 0.3);
          break;
          
        case 'damage':
          // Server damage sound
          oscillator.type = 'sawtooth';
          oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
          oscillator.frequency.setValueAtTime(80, audioContext.currentTime + 0.1);
          oscillator.frequency.setValueAtTime(60, audioContext.currentTime + 0.2);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 0.3);
          break;
          
        case 'wave':
          // New wave fanfare
          const notes = [392, 523.25, 659.25, 783.99];
          notes.forEach((freq, index) => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            osc.connect(gain);
            gain.connect(audioContext.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioContext.currentTime + index * 0.1);
            gain.gain.setValueAtTime(SOUND_CONFIG.volume * 0.2, audioContext.currentTime + index * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + index * 0.1 + 0.2);
            osc.start(audioContext.currentTime + index * 0.1);
            osc.stop(audioContext.currentTime + index * 0.1 + 0.2);
          });
          break;
          
        case 'gameover':
          // Game over sad sound
          oscillator.type = 'triangle';
          oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(55, audioContext.currentTime + 1);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 1);
          break;
          
        case 'click':
          // UI click
          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
          gainNode.gain.setValueAtTime(SOUND_CONFIG.volume * 0.2, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 0.05);
          break;
          
        default:
          oscillator.stop();
      }
    } catch (error) {
      console.warn('Could not play sound:', error);
    }
  };
};


 // Custom hook for game sounds

const useSound = () => {
  const enabledRef = useRef(SOUND_CONFIG.enabled);
  
  const playSound = useCallback((type) => {
    if (!enabledRef.current) return;
    const playFn = createSynthSound(type);
    playFn();
  }, []);
  
  const playLaser = useCallback(() => playSound('laser'), [playSound]);
  const playExplosion = useCallback(() => playSound('explosion'), [playSound]);
  const playCorrect = useCallback(() => playSound('correct'), [playSound]);
  const playWrong = useCallback(() => playSound('wrong'), [playSound]);
  const playDamage = useCallback(() => playSound('damage'), [playSound]);
  const playWave = useCallback(() => playSound('wave'), [playSound]);
  const playGameOver = useCallback(() => playSound('gameover'), [playSound]);
  const playClick = useCallback(() => playSound('click'), [playSound]);
  
  const toggleSound = useCallback(() => {
    enabledRef.current = !enabledRef.current;
    return enabledRef.current;
  }, []);
  
  return {
    playLaser,
    playExplosion,
    playCorrect,
    playWrong,
    playDamage,
    playWave,
    playGameOver,
    playClick,
    playSound,
    toggleSound,
    isEnabled: () => enabledRef.current,
  };
};

export default useSound;
