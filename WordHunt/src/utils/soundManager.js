// Simple sound manager using Howler with WebAudio fallback
import { Howl, Howler } from 'howler';

const base = '/sounds'; // Vite serves public/ at '/'

// Lazy Howl creation to avoid creating AudioContext before a user gesture
let unlocked = false;
const soundFiles = {
    click: 'click.mp3',
    type: 'type.mp3',
    backspace: 'backspace.mp3',
    success: 'success.mp3',
    fail: 'fail.mp3',
    select: 'select.mp3',
};
const howls = {};

const createHowl = (file) => {
    try {
        return new Howl({ src: [`${base}/${file}`], volume: 0.9 });
    } catch (e) {
        return null;
    }
};

const getHowlForKey = (key) => {
    if (!soundFiles[key]) return null;
    if (!howls[key] && unlocked) {
        howls[key] = createHowl(soundFiles[key]);
    }
    return howls[key] || null;
};

// WebAudio fallback generator
const AudioCtx = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
const audioCtx = AudioCtx ? new AudioCtx() : null;

const resumeCtx = async () => {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
        try { await audioCtx.resume(); } catch (e) { }
    }
};

const resumeHowlerCtx = async () => {
    try {
        if (Howler && Howler.ctx && Howler.ctx.state === 'suspended') {
            await Howler.ctx.resume();
        }
    } catch (e) { }
};

const playTone = async (freq = 800, duration = 0.06, type = 'sine', volume = 0.12) => {
    if (!audioCtx) return;
    await resumeCtx();
    try {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        g.gain.setValueAtTime(volume, audioCtx.currentTime);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        // ignore
    }
};

const safePlay = async (key, fallback) => {
    try {
        const howl = getHowlForKey(key);
        if (howl) {
            try {
                howl.play();
                return;
            } catch (playErr) {
                console.warn('Howler play failed, falling back to tone:', playErr && playErr.message ? playErr.message : playErr);
            }
        }
    } catch (e) {
        // ignore
    }
    // fallback to generated tone
    try { await fallback(); } catch (e) { }
};

/**
 * Ensure AudioContext and Howler context are resumed after a user gesture.
 * Call once on app mount to attach a one-time listener.
 */
export const unlockAudioOnUserGesture = () => {
    const handler = async () => {
        try {
            await resumeCtx();
            await resumeHowlerCtx();
        } catch (e) { }
        removeListeners();
    };

    const removeListeners = () => {
        window.removeEventListener('click', handler);
        window.removeEventListener('keydown', handler);
        window.removeEventListener('touchstart', handler);
    };

    window.addEventListener('click', handler, { once: true });
    window.addEventListener('keydown', handler, { once: true });
    window.addEventListener('touchstart', handler, { once: true });

    return removeListeners;
};

export const playClick = () => safePlay('click', () => playTone(1000, 0.05, 'triangle', 0.12));
export const playType = () => safePlay('type', () => playTone(1500, 0.04, 'sine', 0.08));
export const playBackspace = () => safePlay('backspace', () => playTone(450, 0.06, 'sine', 0.1));
export const playSuccess = () => safePlay('success', async () => { await playTone(1000, 0.08, 'sine', 0.12); setTimeout(() => playTone(1400, 0.06, 'sine', 0.12), 90); });
export const playFail = () => safePlay('fail', async () => { await playTone(300, 0.12, 'sawtooth', 0.12); });
export const playSelect = () => safePlay('select', () => playTone(1200, 0.05, 'triangle', 0.11));

export default {
    playClick,
    playType,
    playBackspace,
    playSuccess,
    playFail,
    playSelect,
};
