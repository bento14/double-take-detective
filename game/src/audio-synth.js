// audio-synth.js — tiny WebAudio sound effects, no audio files needed.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (AudioCtor) ctx = new AudioCtor();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const audio = ensureContext();
  if (!audio || muted) return;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  const t = audio.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.001, t + length);
  osc.connect(amp).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}

/** Rising two-note chime; pitch climbs with the combo streak. */
export function playFound(combo = 0) {
  const base = 660 + Math.min(combo, 6) * 55;
  tone(base, 0, 0.16, 'sine', 0.2);
  tone(base * 1.5, 0.09, 0.24, 'sine', 0.2);
  tone(base * 2, 0.18, 0.3, 'triangle', 0.12);
}

/** Low buzz for a wrong click. */
export function playMiss() {
  tone(150, 0, 0.22, 'sawtooth', 0.1);
  tone(118, 0.05, 0.24, 'sawtooth', 0.08);
}

/** Soft sparkle when a hint pulses. */
export function playHint() {
  tone(1180, 0, 0.14, 'triangle', 0.12);
  tone(1560, 0.1, 0.2, 'triangle', 0.1);
}

/** Little fanfare for closing a case. */
export function playWin() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.13, 0.34, 'triangle', 0.18));
  tone(1318, 0.55, 0.5, 'sine', 0.16);
}

/** Sad slide when the clock runs out. */
export function playTimeUp() {
  tone(392, 0, 0.3, 'triangle', 0.15);
  tone(330, 0.22, 0.3, 'triangle', 0.15);
  tone(262, 0.44, 0.5, 'triangle', 0.15);
}
