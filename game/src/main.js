// main.js — game state machine, input, timer, hints and screenshot staging.
// State flow: playing -> won | timeup, per scene; scenes unlock in any order.

import { LEVELS, PANEL_W, PANEL_H } from './levels.js';
import { paintScene } from './paint-scenes.js';
import { playFound, playMiss, playHint, playWin, playTimeUp, setMuted, isMuted } from './audio-synth.js';

const $ = (id) => document.getElementById(id);
const canvasLeft = $('canvasLeft');
const canvasRight = $('canvasRight');
const ctxLeft = canvasLeft.getContext('2d');
const ctxRight = canvasRight.getContext('2d');

const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

const state = {
  levelIndex: 0,
  found: new Set(),
  foundAt: new Map(),
  phase: 'playing', // playing | won | timeup
  score: 0,
  totalScore: 0,
  mistakes: 0,
  hintsUsed: 0,
  combo: 0,
  secondsLeft: LEVELS[0].seconds,
  hint: null, // {diff, until}
  miss: null, // {x, y, side, until}
  cursor: { x: PANEL_W / 2, y: PANEL_H / 2, side: 0, visible: false },
  completed: new Set(),
  lastTick: performance.now(),
};

function level() {
  return LEVELS[state.levelIndex];
}

function remaining() {
  return level().diffs.filter((diff) => !state.found.has(diff.id));
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function setMessage(text) {
  $('message').textContent = text;
}

/* ---------------- scene setup ---------------- */

function buildLevelButtons() {
  const nav = $('levels');
  nav.innerHTML = '';
  LEVELS.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'levelBtn' + (index === state.levelIndex ? ' active' : '')
      + (state.completed.has(item.id) ? ' done' : '');
    btn.innerHTML = `${item.short} <span class="dots">${item.diffs.length} diffs</span>`;
    btn.addEventListener('click', () => startLevel(index, 0));
    nav.appendChild(btn);
  });
}

function startLevel(index, preFound = 0, staged = null) {
  state.levelIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.phase = 'playing';
  state.mistakes = staged ? staged.mistakes : 0;
  state.hintsUsed = staged ? staged.hints : 0;
  state.combo = 0;
  state.hint = null;
  state.miss = null;
  state.secondsLeft = staged ? staged.seconds : level().seconds;
  if (!staged) state.score = 0;
  level().diffs.slice(0, preFound).forEach((diff, i) => {
    state.found.add(diff.id);
    state.foundAt.set(diff.id, performance.now() - 900 - i * 120);
  });
  if (staged) state.score = staged.score;
  else if (preFound > 0) state.score = preFound * 100;
  $('overlay').hidden = true;
  document.querySelectorAll('.sceneName').forEach((el) => { el.textContent = level().name; });
  setMessage(level().intro);
  buildLevelButtons();
  syncHud();
}

/* ---------------- HUD ---------------- */

function syncHud() {
  const total = level().diffs.length;
  $('foundCount').textContent = `${state.found.size}/${total}`;
  $('remainCount').textContent = String(total - state.found.size);
  $('timer').textContent = formatTime(state.secondsLeft);
  $('timer').classList.toggle('low', state.secondsLeft <= 30 && state.phase === 'playing');
  $('score').textContent = String(state.score);
  $('mistakes').textContent = String(state.mistakes);
  const progress = $('progress');
  progress.innerHTML = '';
  level().diffs.forEach((diff) => {
    const pip = document.createElement('span');
    pip.className = 'pip' + (state.found.has(diff.id) ? ' found' : '');
    pip.textContent = '✓';
    pip.title = state.found.has(diff.id) ? diff.label : 'still hiding…';
    progress.appendChild(pip);
  });
  $('hintBtn').disabled = state.phase !== 'playing' || remaining().length === 0;
}

/* ---------------- drawing markers over the paintings ---------------- */

function drawMarkers(ctx, now) {
  level().diffs.forEach((diff, index) => {
    if (!state.found.has(diff.id)) return;
    const age = now - (state.foundAt.get(diff.id) || now);
    const pop = age < 380 ? 1 + Math.sin((age / 380) * Math.PI) * 0.35 : 1;
    const r = (diff.r - 6) * pop;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.92)';
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = '#e63946';
    ctx.lineWidth = 5.5;
    ctx.stroke();
    // numbered badge so the count reads at a glance
    ctx.beginPath();
    ctx.arc(diff.x + r * 0.78, diff.y - r * 0.78, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#e63946';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '900 14px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(index + 1), diff.x + r * 0.78, diff.y - r * 0.77);
  });

  if (state.hint && now < state.hint.until) {
    const diff = state.hint.diff;
    const pulse = 1 + Math.sin(now / 130) * 0.16;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 1.45 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = '#ff9100';
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 10]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '900 30px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', diff.x, diff.y - diff.r * 1.45 * pulse - 14);
  }

  if (state.phase === 'timeup') {
    remaining().forEach((diff) => {
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, diff.r, 0, Math.PI * 2);
      ctx.strokeStyle = '#1565c0';
      ctx.lineWidth = 5;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    });
  }
}

function drawMiss(ctx, side, now) {
  if (!state.miss || state.miss.side !== side || now > state.miss.until) return;
  const { x, y } = state.miss;
  const s = 17;
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.strokeStyle = '#d50000';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
  ctx.stroke();
}

function drawCursor(ctx, side) {
  if (!state.cursor.visible || state.cursor.side !== side || state.phase !== 'playing') return;
  const { x, y } = state.cursor;
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,.95)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, Math.PI * 2);
  ctx.strokeStyle = '#6a1b9a';
  ctx.lineWidth = 3.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 22);
  ctx.lineTo(x + 44, y + 44);
  ctx.strokeStyle = '#6a1b9a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 3.4, 0, Math.PI * 2);
  ctx.fillStyle = '#6a1b9a';
  ctx.fill();
}

function render(now) {
  paintScene(ctxLeft, level().id, false);
  paintScene(ctxRight, level().id, true);
  drawMarkers(ctxLeft, now);
  drawMarkers(ctxRight, now);
  drawMiss(ctxLeft, 0, now);
  drawMiss(ctxRight, 1, now);
  drawCursor(ctxLeft, 0);
  drawCursor(ctxRight, 1);
}

/* ---------------- gameplay ---------------- */

function guess(x, y, side) {
  if (state.phase !== 'playing') return;
  const hit = remaining().find((diff) => Math.hypot(diff.x - x, diff.y - y) <= diff.r);
  if (hit) {
    state.found.add(hit.id);
    state.foundAt.set(hit.id, performance.now());
    state.combo += 1;
    const points = 100 + (state.combo - 1) * 25;
    state.score += points;
    if (state.hint && state.hint.diff.id === hit.id) state.hint = null;
    playFound(state.combo);
    const left = remaining().length;
    setMessage(left === 0
      ? `🎉 That was the last one — ${hit.label}!`
      : `✓ +${points} — ${hit.label}! ${left} to go.`);
    if (left === 0) winLevel();
  } else {
    const already = level().diffs.some((diff) => state.found.has(diff.id)
      && Math.hypot(diff.x - x, diff.y - y) <= diff.r);
    if (already) {
      setMessage('Already circled — hunt somewhere new!');
      return;
    }
    state.mistakes += 1;
    state.combo = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.miss = { x, y, side, until: performance.now() + 650 };
    playMiss();
    setMessage('✗ Nope — nothing different there. −5 seconds!');
    if (state.secondsLeft <= 0) timeUp();
  }
  syncHud();
}

function starsFor() {
  const penalty = state.mistakes + state.hintsUsed * 2;
  if (penalty <= 1) return '★★★';
  if (penalty <= 4) return '★★☆';
  return '★☆☆';
}

function winLevel() {
  state.phase = 'won';
  const bonus = Math.ceil(state.secondsLeft) * 2;
  state.score += bonus;
  state.totalScore += state.score;
  state.completed.add(level().id);
  playWin();
  $('overlayStars').textContent = starsFor();
  $('overlayTitle').textContent = 'Case closed, detective!';
  $('overlayText').textContent =
    `All ${level().diffs.length} differences found in ${level().name.split('· ')[1]}. `
    + `Time bonus +${bonus} · Score ${state.score} · Misses ${state.mistakes} · Hints ${state.hintsUsed}.`;
  $('nextBtn').textContent = state.levelIndex < LEVELS.length - 1 ? 'Next scene →' : 'Play again ↻';
  $('overlay').hidden = false;
  buildLevelButtons();
  syncHud();
}

function timeUp() {
  if (state.phase !== 'playing') return;
  state.phase = 'timeup';
  playTimeUp();
  $('overlayStars').textContent = '⏰';
  $('overlayTitle').textContent = "Time's up!";
  $('overlayText').textContent =
    `You found ${state.found.size} of ${level().diffs.length}. `
    + 'The blue dashed rings show where the rest were hiding.';
  $('nextBtn').textContent = 'Try again ↻';
  $('overlay').hidden = false;
  setMessage('⏰ Time up — blue rings reveal the rest.');
  syncHud();
}

function useHint() {
  if (state.phase !== 'playing') return;
  const left = remaining();
  if (!left.length) return;
  const diff = left[Math.floor(Math.random() * left.length)];
  state.hint = { diff, until: performance.now() + 2600 };
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  playHint();
  setMessage('💡 Pip sniffs… something is off inside the orange ring!');
  syncHud();
}

/* ---------------- input ---------------- */

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

[[canvasLeft, 0], [canvasRight, 1]].forEach(([canvas, side]) => {
  canvas.addEventListener('pointerdown', (event) => {
    const point = panelPoint(event, canvas);
    state.cursor = { ...point, side, visible: false };
    guess(point.x, point.y, side);
  });
});

$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => startLevel(state.levelIndex, 0));
$('soundBtn').addEventListener('click', () => {
  const muted = setMuted(!isMuted());
  $('soundBtn').innerHTML = muted ? '🔇 Muted <small>(M)</small>' : '🔊 Sound <small>(M)</small>';
});
$('nextBtn').addEventListener('click', () => {
  if (state.phase === 'timeup') startLevel(state.levelIndex, 0);
  else startLevel((state.levelIndex + 1) % LEVELS.length, 0);
});
$('replayBtn').addEventListener('click', () => startLevel(state.levelIndex, 0));

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'r') startLevel(state.levelIndex, 0);
  else if (key === 'm') $('soundBtn').click();
  else if (['1', '2', '3', '4'].includes(key)) startLevel(Number(key) - 1, 0);
  else if (key.startsWith('arrow')) {
    event.preventDefault();
    state.cursor.visible = true;
    const step = event.shiftKey ? 6 : 22;
    if (key === 'arrowleft') state.cursor.x -= step;
    if (key === 'arrowright') state.cursor.x += step;
    if (key === 'arrowup') state.cursor.y -= step;
    if (key === 'arrowdown') state.cursor.y += step;
    if (state.cursor.x < 0) { state.cursor.side = 0; state.cursor.x = 0; }
    if (state.cursor.x > PANEL_W) { state.cursor.side = 1; state.cursor.x = PANEL_W; }
    state.cursor.y = Math.max(0, Math.min(PANEL_H, state.cursor.y));
  } else if (key === 'tab') {
    event.preventDefault();
    state.cursor.visible = true;
    state.cursor.side = state.cursor.side ? 0 : 1;
  } else if ((key === 'enter' || key === ' ') && state.cursor.visible) {
    event.preventDefault();
    guess(state.cursor.x, state.cursor.y, state.cursor.side);
  }
});

/* ---------------- main loop (fixed-step timer, free render) ---------------- */

function frame(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.phase === 'playing' && !shotMode) {
    state.secondsLeft -= dt;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      timeUp();
    }
    $('timer').textContent = formatTime(state.secondsLeft);
    $('timer').classList.toggle('low', state.secondsLeft <= 30);
  }
  render(now);
  requestAnimationFrame(frame);
}

/* ---------------- boot: tutorial finds / screenshot staging ---------------- */

const SHOTS = {
  cover: { level: 0, pre: 3, score: 375, mistakes: 1, hints: 0, seconds: 142 },
  beach: { level: 1, pre: 4, score: 525, mistakes: 1, hints: 1, seconds: 168, hintNext: true },
  kitchen: { level: 2, pre: 5, score: 700, mistakes: 2, hints: 1, seconds: 191 },
  moon: { level: 3, pre: 6, score: 925, mistakes: 2, hints: 1, seconds: 214, hintNext: true },
};

if (shotMode && SHOTS[shotMode]) {
  const shot = SHOTS[shotMode];
  startLevel(shot.level, shot.pre, shot);
  if (shot.hintNext) {
    state.hint = { diff: remaining()[0], until: performance.now() + 60 * 60 * 1000 };
    setMessage('💡 Hint ring pulsing — 5 differences still hiding!');
    if (shotMode === 'moon') setMessage('💡 Final case: 4 differences still hiding on the Moon!');
  } else if (shotMode === 'kitchen') {
    setMessage('✓ +150 — the clock tells a different time! 4 to go.');
  } else {
    setMessage('✓ Pip circled 3 for you — 5 differences still hiding!');
  }
  syncHud();
} else {
  // First visit: Pip the mascot has circled three, teaching the game
  // while the board is already alive. Restart gives a clean board.
  startLevel(0, 3);
}

requestAnimationFrame(frame);
