// Sound alert utilities combining uploaded SOS audio asset with Web Audio fallbacks
import sosAlertAudioUrl from '../assets/sos-alert.mp3';

let audioCtx = null;
let activeSosAudio = null;
let isSosAudioPlaying = false;
const sosAudioListeners = new Set();

function notifySosAudioListeners() {
  sosAudioListeners.forEach((cb) => {
    try {
      cb();
    } catch {
      // Ignore subscriber notification failure
    }
  });
}

function setSosAudioPlaying(nextState) {
  if (isSosAudioPlaying === nextState) return;
  isSosAudioPlaying = nextState;
  notifySosAudioListeners();
}

export function subscribeEmergencySound(listener) {
  sosAudioListeners.add(listener);
  return () => sosAudioListeners.delete(listener);
}

export function getEmergencySoundPlaying() {
  return isSosAudioPlaying;
}

export function stopEmergencyAlertSound() {
  if (activeSosAudio) {
    try {
      activeSosAudio.pause();
      activeSosAudio.currentTime = 0;
    } catch {
      // Ignore audio pause cleanup errors
    }
    activeSosAudio = null;
  }
  setSosAudioPlaying(false);
}

export function getSharedAudioContext() {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getAudioContext() {
  return getSharedAudioContext();
}

function playEmergencySirenFallback() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    const now = ctx.currentTime;

    osc.frequency.setValueAtTime(800, now);
    osc.frequency.linearRampToValueAtTime(1200, now + 0.25);
    osc.frequency.linearRampToValueAtTime(800, now + 0.5);
    osc.frequency.linearRampToValueAtTime(1200, now + 0.75);
    osc.frequency.linearRampToValueAtTime(800, now + 1.0);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 1.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 1.2);
  } catch (err) {
    console.warn('Audio alert fallback error:', err);
  }
}

// Plays the configured custom SOS alert MP3, falling back to synthesized siren if blocked
export function playEmergencyAlertSound() {
  stopEmergencyAlertSound();

  if (typeof Audio === 'undefined') {
    playEmergencySirenFallback();
    return;
  }

  try {
    const audio = new Audio(sosAlertAudioUrl);
    audio.volume = 0.92;
    audio.preload = 'auto';

    audio.addEventListener('ended', () => {
      if (activeSosAudio === audio) {
        activeSosAudio = null;
      }
      setSosAudioPlaying(false);
    });

    audio.addEventListener('error', () => {
      if (activeSosAudio === audio) {
        activeSosAudio = null;
      }
      setSosAudioPlaying(false);
      playEmergencySirenFallback();
    });

    activeSosAudio = audio;
    setSosAudioPlaying(true);

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (activeSosAudio === audio) {
          activeSosAudio = null;
        }
        setSosAudioPlaying(false);
        playEmergencySirenFallback();
      });
    }
  } catch (err) {
    console.warn('Audio alert error:', err);
    setSosAudioPlaying(false);
    playEmergencySirenFallback();
  }
}

// Success chime for task completion / save
export function playSuccessChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    const now = ctx.currentTime;

    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.12); // E5
    osc.frequency.setValueAtTime(783.99, now + 0.24); // G5
    osc.frequency.setValueAtTime(1046.50, now + 0.36); // C6

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.6);
  } catch (err) {
    console.warn('Audio chime error:', err);
  }
}

// Video call incoming ringtone
export function playCallRingtone() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    const now = ctx.currentTime;
    osc1.type = 'sine';
    osc2.type = 'sine';

    osc1.frequency.setValueAtTime(440, now);
    osc2.frequency.setValueAtTime(480, now);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.8);
    osc2.stop(now + 0.8);
  } catch (err) {
    console.warn('Audio ringtone error:', err);
  }
}

