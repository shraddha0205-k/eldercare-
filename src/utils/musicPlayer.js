import { getSharedAudioContext } from './soundAlerts';

// Frequencies (Hz) centered on comfortable C4-E5 vocal/bansuri range
const NOTE = {
  C3: 130.81,
  G3: 196.0,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
};

export const SAATHI_TRACKS = {
  bhajan: {
    id: 'bhajan',
    title: 'Morning Bhajan (Rag Mohanam)',
    subtitle: 'Purandara Dasa Devotional Melody',
    stepMs: 520,
    droneFreqs: [NOTE.C3, NOTE.G3],
    // Pentatonic Mohanam / Bhupali: Sa Ri Ga Pa Dha Sa'
    sequence: [
      NOTE.C4, NOTE.D4, NOTE.E4, NOTE.G4,
      NOTE.A4, NOTE.G4, NOTE.E4, NOTE.D4,
      NOTE.E4, NOTE.G4, NOTE.A4, NOTE.C5,
      NOTE.A4, NOTE.G4, NOTE.E4, NOTE.C4,
      NOTE.D4, NOTE.E4, NOTE.G4, NOTE.E4,
      NOTE.D4, NOTE.C4, null, NOTE.G4,
    ],
  },
  yakshagana: {
    id: 'yakshagana',
    title: 'Coastal Yakshagana (Hamsadhwani)',
    subtitle: 'Mangaluru-Udupi Folk Rhythm & Tune',
    stepMs: 390,
    droneFreqs: [NOTE.C3, NOTE.G3],
    // Hamsadhwani motif: Sa Ri Ga Pa Ni Sa'
    sequence: [
      NOTE.C4, NOTE.D4, NOTE.E4, NOTE.G4,
      NOTE.B4, NOTE.C5, NOTE.B4, NOTE.G4,
      NOTE.E4, NOTE.G4, NOTE.B4, NOTE.G4,
      NOTE.E4, NOTE.D4, NOTE.C4, NOTE.G4,
      NOTE.C5, NOTE.B4, NOTE.G4, NOTE.E4,
      NOTE.D4, NOTE.E4, NOTE.C4, null,
    ],
  },
  flute_calm: {
    id: 'flute_calm',
    title: 'Evening Bansuri Flute (Rag Yaman)',
    subtitle: 'Serene Sunset Courtyard Calm',
    stepMs: 620,
    droneFreqs: [NOTE.C3, NOTE.G3],
    // Gentle Yaman / Kalyani with tivra Ma (F#4)
    sequence: [
      NOTE.E4, NOTE.Fs4, NOTE.A4, NOTE.B4,
      NOTE.C5, NOTE.B4, NOTE.A4, NOTE.G4,
      NOTE.Fs4, NOTE.E4, NOTE.D4, NOTE.C4,
      NOTE.D4, NOTE.E4, NOTE.Fs4, NOTE.G4,
      NOTE.A4, NOTE.G4, NOTE.Fs4, NOTE.E4,
      NOTE.D4, NOTE.C4, null, null,
    ],
  },
  classic_melody: {
    id: 'classic_melody',
    title: 'Golden Classics Tune (Rag Bilawal)',
    subtitle: 'Cheerful Santoor & Acoustic Chimes',
    stepMs: 450,
    droneFreqs: [NOTE.C3, NOTE.G3],
    sequence: [
      NOTE.G4, NOTE.E4, NOTE.C4, NOTE.E4,
      NOTE.G4, NOTE.A4, NOTE.G4, NOTE.F4,
      NOTE.E4, NOTE.D4, NOTE.E4, NOTE.F4,
      NOTE.G4, NOTE.E4, NOTE.D4, NOTE.C4,
      NOTE.E4, NOTE.G4, NOTE.C5, NOTE.B4,
      NOTE.A4, NOTE.G4, NOTE.E4, NOTE.C4,
    ],
  },
};

export const SAATHI_TRACK_LIST = Object.values(SAATHI_TRACKS);

let activeSession = null;

/**
 * Unlocks Web Audio synchronously inside a user gesture before async AI fetches.
 */
export function unlockMusicAudio() {
  try {
    getSharedAudioContext();
  } catch {
    // Ignore audio context initialization failures
  }
}

export function stopSaathiSong() {
  if (!activeSession) return;
  const session = activeSession;
  activeSession = null;

  if (session.timerId) {
    clearInterval(session.timerId);
  }

  try {
    const { ctx, masterGain, droneOscs } = session;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    droneOscs.forEach((osc) => {
      try {
        osc.stop(now + 0.22);
      } catch {
        // Already stopped
      }
    });
  } catch {
    // Ignore cleanup failures
  }
}

function playMelodicNote(ctx, destination, freq, durationSec, isAccented) {
  if (!freq) return;
  const now = ctx.currentTime;

  const carrier = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  // Soft bansuri/santoor warmth via fundamental sine + subtle harmonic
  carrier.type = 'sine';
  carrier.frequency.setValueAtTime(freq, now);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);

  const overtoneGain = ctx.createGain();
  overtoneGain.gain.setValueAtTime(0.14, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1600, now);

  const peak = isAccented ? 0.22 : 0.16;
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(peak, now + 0.055);
  env.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

  carrier.connect(filter);
  overtone.connect(overtoneGain);
  overtoneGain.connect(filter);
  filter.connect(env);
  env.connect(destination);

  carrier.start(now);
  overtone.start(now);
  carrier.stop(now + durationSec + 0.03);
  overtone.stop(now + durationSec + 0.03);
}

/**
 * Starts a soothing synthesized melody loop using the shared Web Audio context.
 */
export function startSaathiSong(trackId = 'bhajan') {
  stopSaathiSong();

  const track = SAATHI_TRACKS[trackId] || SAATHI_TRACKS.bhajan;

  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return track;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.42, ctx.currentTime + 0.35);
    masterGain.connect(ctx.destination);

    // Subtle soft tanpura drone for traditional warmth
    const droneOscs = [];
    for (const df of track.droneFreqs) {
      const osc = ctx.createOscillator();
      const droneGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(df, ctx.currentTime);
      droneGain.gain.setValueAtTime(0.04, ctx.currentTime);
      osc.connect(droneGain);
      droneGain.connect(masterGain);
      osc.start(ctx.currentTime);
      droneOscs.push(osc);
    }

    let stepIdx = 0;
    const noteDuration = Math.max(0.32, (track.stepMs / 1000) * 1.15);

    const tick = () => {
      if (!activeSession || activeSession.track.id !== track.id) return;
      const freq = track.sequence[stepIdx % track.sequence.length];
      playMelodicNote(ctx, masterGain, freq, noteDuration, stepIdx % 4 === 0);
      stepIdx += 1;
    };

    const session = {
      ctx,
      track,
      masterGain,
      droneOscs,
      timerId: null,
    };
    activeSession = session;

    tick();
    session.timerId = setInterval(tick, track.stepMs);

    return track;
  } catch (err) {
    console.warn('SAATHI music playback error:', err);
    return track;
  }
}

export function getActiveSaathiTrack() {
  return activeSession?.track || null;
}
