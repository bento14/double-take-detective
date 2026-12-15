// paint-scenes.js — every picture is drawn in code (no image files).
// paintScene(ctx, levelId, twin) draws the original, or the twin with
// exactly the differences listed in levels.js changed.

function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function rect(c, x, y, w, h, fill, r = 0) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function line(c, x1, y1, x2, y2, stroke, w = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
function cloud(c, x, y, s, fill = 'rgba(255,255,255,.95)') {
  ellipse(c, x, y, 42 * s, 20 * s, fill);
  ellipse(c, x - 30 * s, y + 6 * s, 28 * s, 15 * s, fill);
  ellipse(c, x + 32 * s, y + 6 * s, 30 * s, 16 * s, fill);
  ellipse(c, x + 2 * s, y - 13 * s, 28 * s, 18 * s, fill);
}
function bird(c, x, y, s, stroke = '#33506b') {
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = stroke; c.lineWidth = 2.6 * s; c.lineCap = 'round'; c.stroke();
}
function sun(c, x, y, r, shades) {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4),
      x + Math.cos(a) * (r + 17), y + Math.sin(a) * (r + 17), '#ffb703', 5);
  }
  circle(c, x, y, r, '#ffd93d');
  circle(c, x, y, r - 5, '#ffe66d');
  if (shades) {
    rect(c, x - 24, y - 11, 21, 15, '#222', 6);
    rect(c, x + 4, y - 11, 21, 15, '#222', 6);
    line(c, x - 3, y - 6, x + 4, y - 6, '#222', 4);
  } else {
    circle(c, x - 11, y - 5, 3.4, '#7a4a00');
    circle(c, x + 11, y - 5, 3.4, '#7a4a00');
  }
  c.beginPath(); c.arc(x, y + 5, 13, Math.PI * 0.15, Math.PI * 0.85);
  c.strokeStyle = '#7a4a00'; c.lineWidth = 3; c.stroke();
  ellipse(c, x - 19, y + 8, 6, 4, 'rgba(255,120,120,.65)');
  ellipse(c, x + 19, y + 8, 6, 4, 'rgba(255,120,120,.65)');
}
function flower(c, x, y, petal, s = 1) {
  line(c, x, y, x, y - 17 * s, '#2e7d32', 3);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(c, x + Math.cos(a) * 7 * s, y - 22 * s + Math.sin(a) * 7 * s, 6 * s, petal);
  }
  circle(c, x, y - 22 * s, 4.6 * s, '#ffd93d');
}
function tree(c, x, y, s, leaf = '#43a047') {
  rect(c, x - 9 * s, y - 78 * s, 18 * s, 82 * s, '#7a4a21', 7 * s);
  circle(c, x, y - 128 * s, 52 * s, leaf);
  circle(c, x - 42 * s, y - 96 * s, 36 * s, leaf);
  circle(c, x + 42 * s, y - 96 * s, 36 * s, leaf);
  circle(c, x - 16 * s, y - 140 * s, 30 * s, '#66bb6a');
  circle(c, x + 24 * s, y - 112 * s, 24 * s, '#66bb6a');
  [[-28, -120], [18, -148], [38, -88], [-44, -92]].forEach(([dx, dy]) =>
    circle(c, x + dx * s, y + dy * s, 5.5 * s, '#e63946'));
}

/* ---------------- Scene 1: Park Picnic ---------------- */
function paintPark(c, twin) {
  const sky = c.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#7ec8f7'); sky.addColorStop(1, '#dff5ff');
  rect(c, 0, 0, 600, 500, sky);
  sun(c, 82, 74, 34, twin);                                   // diff: shades
  cloud(c, 220, 62, 0.9); cloud(c, 408, 118, 0.7); cloud(c, 548, 52, 0.62);
  bird(c, 292, 74, 1); bird(c, 380, 92, 0.8);
  if (twin) bird(c, 338, 62, 0.95);                           // diff: extra bird
  // kite
  line(c, 468, 118, 392, 292, 'rgba(60,60,60,.55)', 1.6);
  poly(c, [[468, 52], [498, 92], [468, 132], [438, 92]], twin ? '#00b4d8' : '#e63946');
  poly(c, [[468, 52], [498, 92], [468, 92]], twin ? '#90e0ef' : '#ffb3ba');
  poly(c, [[468, 92], [438, 92], [468, 132]], twin ? '#0077b6' : '#c1121f');
  for (let i = 0; i < 3; i++) poly(c, [[462, 140 + i * 18], [478, 148 + i * 18], [462, 156 + i * 18]], '#ffd93d');
  // hills + grass
  ellipse(c, 90, 345, 260, 78, '#8fd07a');
  ellipse(c, 520, 340, 260, 84, '#7cc466');
  rect(c, 0, 330, 600, 170, '#5cb85c');
  ellipse(c, 300, 520, 420, 90, '#4da653');
  // fence
  for (let x = 8; x < 600; x += 42) rect(c, x, 306, 10, 42, '#f3e5c3', 3);
  rect(c, 0, 316, 600, 7, '#e8d5ae'); rect(c, 0, 334, 600, 7, '#e8d5ae');
  // cottage
  rect(c, 462, 236, 104, 84, '#fff3d6', 4);
  poly(c, [[452, 240], [514, 192], [576, 240]], '#c0392b');
  rect(c, 540, 202, 16, 34, '#a0522d');
  rect(c, 496, 272, 34, 48, '#8d5a2b', 4); circle(c, 522, 297, 3.5, '#ffd93d');
  if (twin) { rect(c, 492, 232, 44, 40, '#bfe9ff', 3); }      // diff: square window
  else circle(c, 514, 252, 21, '#bfe9ff');                    // round window
  c.strokeStyle = '#8d5a2b'; c.lineWidth = 4;
  if (twin) c.strokeRect(492, 232, 44, 40);
  else { c.beginPath(); c.arc(514, 252, 21, 0, Math.PI * 2); c.stroke(); }
  line(c, 514, 233, 514, 271, '#8d5a2b', 3); line(c, 495, 252, 533, 252, '#8d5a2b', 3);
  // big tree + swing
  tree(c, 92, 338, 1.05);
  line(c, 128, 268, 128, 322, '#8d5a2b', 3); line(c, 152, 262, 152, 322, '#8d5a2b', 3);
  rect(c, 118, 320, 44, 8, '#a0522d', 3);
  // pond with ducks
  ellipse(c, 92, 446, 84, 40, '#7fd4f7');
  ellipse(c, 92, 442, 71, 31, '#a8e6ff');
  ellipse(c, 68, 440, 17, 10, '#fff'); circle(c, 82, 432, 8, '#fff');
  poly(c, [[89, 432], [100, 435], [89, 438]], '#ff9800'); circle(c, 84, 430, 2, '#222');
  ellipse(c, 120, 454, 12, 7, '#fff7ae'); circle(c, 129, 448, 6, '#fff7ae');
  poly(c, [[134, 448], [142, 450], [134, 452]], '#ff9800');
  // path
  poly(c, [[330, 500], [392, 500], [352, 356], [322, 356]], '#ecd9a8');
  // picnic blanket + basket + food
  poly(c, [[196, 446], [352, 446], [330, 382], [218, 382]], '#fff');
  for (let i = 0; i < 4; i++) poly(c, [[206 + i * 36, 446], [224 + i * 36, 446], [216 + i * 33, 382], [202 + i * 33, 382]], 'rgba(230,57,70,.55)');
  rect(c, 292, 386, 48, 34, '#c98a3d', 6); rect(c, 292, 386, 48, 10, '#a96f28', 5);
  c.beginPath(); c.arc(316, 388, 20, Math.PI, 0); c.strokeStyle = '#8d5a2b'; c.lineWidth = 5; c.stroke();
  circle(c, 238, 402, 15, '#fff'); circle(c, 238, 402, 10, '#ffe9a8');
  const apples = twin ? [[252, 424], [276, 430]] : [[252, 424], [276, 430], [262, 402]];
  apples.forEach(([x, y]) => { circle(c, x, y, 10, '#e63946'); line(c, x, y - 9, x + 3, y - 16, '#5d3a12', 2.5); ellipse(c, x + 7, y - 13, 6, 3.4, '#43a047', -0.5); });
  rect(c, 222, 424, 26, 12, '#f7c873', 4); rect(c, 222, 424, 26, 5, '#8bc34a', 3);
  // balloons
  line(c, 178, 238, 196, 372, 'rgba(60,60,60,.5)', 1.5);
  ellipse(c, 152, 196, 21, 26, '#ff5d8f'); ellipse(c, 196, 186, 21, 26, '#ffd93d');
  if (!twin) ellipse(c, 178, 158, 21, 26, '#4cc9f0');        // diff: balloon gone
  // bench + dog
  rect(c, 452, 378, 92, 10, '#8d5a2b', 4); rect(c, 452, 396, 92, 10, '#a96f28', 4);
  rect(c, 460, 406, 9, 26, '#5d3a12'); rect(c, 526, 406, 9, 26, '#5d3a12');
  ellipse(c, 428, 448, 34, 20, '#d9a05b');
  circle(c, 462, 430, 17, '#e8b06e'); ellipse(c, 452, 420, 8, 14, '#b57a35', 0.5);
  circle(c, 468, 427, 3, '#222'); circle(c, 478, 436, 4.5, '#333');
  c.beginPath(); c.arc(398, 434, 16, Math.PI * 0.9, Math.PI * 1.7);
  c.strokeStyle = '#d9a05b'; c.lineWidth = 8; c.stroke();
  rect(c, 408, 460, 9, 22, '#c98a3d', 4); rect(c, 442, 460, 9, 22, '#c98a3d', 4);
  c.beginPath(); c.arc(450, 442, 13, Math.PI * 0.1, Math.PI * 0.95);
  c.strokeStyle = twin ? '#ff2e88' : '#1565c0'; c.lineWidth = 7; c.stroke(); // diff: collar
  circle(c, 420, 442, 9, '#fff3e0');
  // flowers foreground
  flower(c, 188, 488, twin ? '#9b5de5' : '#ff5d8f', 1.25);    // diff: tulip colour
  flower(c, 62, 486, '#ffd93d'); flower(c, 356, 482, '#ff8fab');
  flower(c, 520, 472, '#4cc9f0'); flower(c, 566, 488, '#ff5d8f');
  flower(c, 250, 486, '#fff'); flower(c, 468, 486, '#ffd93d', 0.9);
}

/* ---------------- Scene 2: Beach Day ---------------- */
function paintBeach(c, twin) {
  const sky = c.createLinearGradient(0, 0, 0, 250);
  sky.addColorStop(0, '#5ec8f2'); sky.addColorStop(1, '#cdeffd');
  rect(c, 0, 0, 600, 500, sky);
  sun(c, 66, 64, 30, false);
  cloud(c, 250, 54, 0.8); cloud(c, 430, 92, 0.65);
  bird(c, 292, 82, 0.95, '#40607a'); bird(c, 368, 58, 0.8, '#40607a');
  if (twin) bird(c, 330, 66, 1.05, '#40607a');                // diff: extra gull
  // sea
  const sea = c.createLinearGradient(0, 190, 0, 340);
  sea.addColorStop(0, '#1b9aaa'); sea.addColorStop(1, '#57c7d4');
  rect(c, 0, 196, 600, 138, sea);
  for (let i = 0; i < 9; i++) {
    c.beginPath(); c.arc(40 + i * 68, 226 + (i % 3) * 30, 20, Math.PI * 1.08, Math.PI * 1.72);
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3.4; c.stroke();
  }
  // sailboat
  poly(c, [[112, 196], [192, 196], [176, 218], [128, 218]], '#8d5a2b');
  rect(c, 112, 190, 80, 9, '#c0392b', 3);
  line(c, 152, 196, 152, 104, '#5d3a12', 5);
  poly(c, [[158, 110], [158, 188], [202, 188]], '#ffffff');
  poly(c, [[146, 118], [146, 188], [106, 188]], twin ? '#ff8c42' : '#4cc9f0'); // diff: sail
  poly(c, [[152, 104], [176, 112], [152, 122]], '#e63946');
  // lighthouse on rocks
  poly(c, [[452, 336], [576, 336], [548, 292], [478, 292]], '#8d99ae');
  poly(c, [[492, 298], [500, 168], [532, 168], [540, 298]], '#ffffff');
  const stripes = twin ? [206, 262] : [190, 226, 262];        // diff: stripe count
  stripes.forEach((y) => poly(c, [[496 - (y - 168) * 0.06, y], [536 + (y - 168) * 0.06, y],
    [537 + (y - 168) * 0.06, y + 20], [495 - (y - 168) * 0.06, y + 20]], '#e63946'));
  rect(c, 494, 142, 44, 28, '#333', 4); circle(c, 516, 156, 10, '#ffe66d');
  poly(c, [[488, 144], [516, 118], [544, 144]], '#c0392b');
  rect(c, 506, 262, 20, 36, '#5d3a12', 8);
  // sand
  rect(c, 0, 330, 600, 170, '#f7dc9a');
  ellipse(c, 300, 338, 340, 26, '#fff3cf');
  ellipse(c, 120, 470, 180, 42, '#f2d184'); ellipse(c, 500, 486, 190, 40, '#f2d184');
  // palm
  c.beginPath(); c.moveTo(470, 430); c.quadraticCurveTo(452, 350, 462, 292);
  c.strokeStyle = '#8d5a2b'; c.lineWidth = 15; c.stroke();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.05 + i * 0.17);
    c.beginPath(); c.moveTo(462, 292);
    c.quadraticCurveTo(462 + Math.cos(a) * 62, 292 - Math.sin(a) * 58 - 14,
      462 + Math.cos(a) * 96, 292 - Math.sin(a) * 42 + 26);
    c.strokeStyle = '#2e9e4f'; c.lineWidth = 9; c.stroke();
  }
  circle(c, 450, 300, 10, '#7a4a21'); circle(c, 474, 302, 10, '#7a4a21');
  if (!twin) circle(c, 462, 286, 10, '#8d5a2b');              // diff: coconut
  // umbrella + towel
  line(c, 132, 306, 112, 424, '#8d5a2b', 6);
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i / 6) * Math.PI, a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    poly(c, [[128, 306], [128 + Math.cos(a1) * 96, 306 + Math.sin(a1) * 62],
      [128 + Math.cos(a2) * 96, 306 + Math.sin(a2) * 62]],
      i % 2 ? '#ffffff' : (twin ? '#7b2ff7' : '#ff5d5d'));   // diff: umbrella
  }
  poly(c, [[70, 452], [196, 452], [182, 408], [84, 408]], '#4cc9f0');
  poly(c, [[96, 452], [120, 452], [112, 408], [94, 408]], '#fff');
  poly(c, [[146, 452], [170, 452], [160, 408], [142, 408]], '#fff');
  // sandcastle + bucket
  rect(c, 228, 440, 62, 42, '#eec27a', 4);
  rect(c, 222, 414, 24, 34, '#eec27a', 4); rect(c, 272, 414, 24, 34, '#eec27a', 4);
  poly(c, [[222, 414], [234, 396], [246, 414]], '#e0aa54');
  poly(c, [[272, 414], [284, 396], [296, 414]], '#e0aa54');
  line(c, 259, 440, 259, 404, '#8d5a2b', 3);
  poly(c, [[259, 404], [284, 411], [259, 419]], '#ff5d8f');
  poly(c, [[176, 428], [216, 428], [208, 466], [184, 466]], twin ? '#2e9e4f' : '#ff8c42'); // diff: bucket
  c.beginPath(); c.arc(196, 428, 20, Math.PI, 0); c.strokeStyle = '#555'; c.lineWidth = 3.4; c.stroke();
  // beach ball
  circle(c, 300, 416, 30, '#ffffff');
  c.save(); c.beginPath(); c.arc(300, 416, 30, 0, Math.PI * 2); c.clip();
  rect(c, 282, 386, 16, 60, twin ? '#2e9e4f' : '#e63946');    // diff: ball stripe
  rect(c, 306, 386, 14, 60, '#ffd93d');
  ellipse(c, 300, 416, 30, 10, 'rgba(76,201,240,.8)');
  c.restore();
  c.beginPath(); c.arc(300, 416, 30, 0, Math.PI * 2); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; c.stroke();
  // crab
  ellipse(c, 414, 456, 26, 17, '#ff6b4a');
  circle(c, 404, 436, 6, '#fff'); circle(c, 424, 436, 6, '#fff');
  circle(c, 404, 436, 3, '#222'); circle(c, 424, 436, 3, '#222');
  circle(c, 382, 440, 13, '#ff6b4a'); circle(c, 382, 440, 7, '#ffb59d');
  if (!twin) { circle(c, 446, 440, 13, '#ff6b4a'); circle(c, 446, 440, 7, '#ffb59d'); } // diff: claw
  for (let i = 0; i < 3; i++) {
    line(c, 394, 464, 376, 476 + i * 2, '#e04e2e', 4);
    line(c, 434, 464, 452, 476 + i * 2, '#e04e2e', 4);
  }
  c.beginPath(); c.arc(414, 454, 9, Math.PI * 0.15, Math.PI * 0.85);
  c.strokeStyle = '#8f2b12'; c.lineWidth = 2.6; c.stroke();
  // ice-cream stand sign (cone)
  poly(c, [[524, 404], [556, 404], [540, 452]], '#e0aa54');
  line(c, 530, 418, 550, 418, '#c98a3d', 2.4); line(c, 534, 432, 546, 432, '#c98a3d', 2.4);
  circle(c, 540, 392, 19, '#ff8fab');
  if (!twin) circle(c, 540, 366, 15, '#a7e8bd');              // diff: scoop
  circle(c, 540, twin ? 368 : 348, 6, '#e63946');
  // shells + starfish
  ellipse(c, 348, 472, 14, 9, '#ffd6e8'); ellipse(c, 92, 378, 12, 8, '#fff');
  poly(c, [[510, 466], [518, 482], [534, 482], [521, 491], [526, 506], [510, 497],
    [494, 506], [499, 491], [486, 482], [502, 482]], '#ff9f43');
}

/* ---------------- Scene 3: Cozy Kitchen ---------------- */
function paintKitchen(c, twin) {
  rect(c, 0, 0, 600, 500, '#f7e3bd');
  for (let x = 0; x < 600; x += 60) line(c, x, 0, x, 360, 'rgba(190,150,90,.18)', 2);
  rect(c, 0, 362, 600, 138, '#b5793f');
  for (let x = -40; x < 640; x += 84) line(c, x, 500, x + 60, 362, 'rgba(90,50,15,.35)', 3);
  ellipse(c, 300, 462, 210, 34, '#c94f4f'); ellipse(c, 300, 462, 168, 24, '#e88a7a');
  // window + curtains
  rect(c, 66, 52, 128, 132, '#aee3ff', 8);
  c.save();
  c.beginPath(); c.rect(66, 52, 128, 132); c.clip();
  circle(c, 158, 88, 17, '#ffd93d'); cloud(c, 108, 96, 0.42);
  ellipse(c, 90, 182, 62, 24, '#7cc466'); ellipse(c, 176, 184, 54, 22, '#5cb85c');
  c.restore();
  rect(c, 66, 52, 128, 132, null, 8);
  c.strokeStyle = '#8d5a2b'; c.lineWidth = 7; c.strokeRect(66, 52, 128, 132);
  line(c, 130, 52, 130, 184, '#8d5a2b', 5); line(c, 66, 118, 194, 118, '#8d5a2b', 5);
  const curtain = twin ? '#2a9d8f' : '#e63946';               // diff: curtains
  poly(c, [[58, 44], [104, 44], [92, 150], [64, 150]], curtain);
  poly(c, [[202, 44], [156, 44], [168, 150], [196, 150]], curtain);
  rect(c, 52, 38, 156, 10, '#8d5a2b', 5);
  flower(c, 130, 196, '#ff5d8f', 0.9); rect(c, 112, 192, 36, 24, '#c96f3b', 4);
  // picture
  rect(c, 272, 56, 100, 80, '#fff8e7', 4);
  c.strokeStyle = '#8d5a2b'; c.lineWidth = 7; c.strokeRect(272, 56, 100, 80);
  rect(c, 280, 64, 84, 64, twin ? '#22335c' : '#aee3ff');
  if (twin) {                                                  // diff: moon picture
    circle(c, 322, 96, 17, '#ffe66d'); circle(c, 330, 90, 14, '#22335c');
    circle(c, 296, 80, 2.6, '#fff'); circle(c, 350, 116, 2.6, '#fff'); circle(c, 344, 76, 2, '#fff');
  } else {
    circle(c, 322, 96, 16, '#ffd93d');
    ellipse(c, 322, 128, 46, 12, '#7cc466');
  }
  // clock
  circle(c, 506, 84, 36, '#fff'); circle(c, 506, 84, 36, null);
  c.beginPath(); c.arc(506, 84, 36, 0, Math.PI * 2); c.strokeStyle = '#6d4c2f'; c.lineWidth = 7; c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(c, 506 + Math.cos(a) * 28, 84 + Math.sin(a) * 28, 2.4, '#6d4c2f');
  }
  line(c, 506, 84, 506, 62, '#333', 5);                        // minute hand up
  if (twin) line(c, 506, 84, 526, 96, '#333', 6);              // diff: 4 o'clock
  else line(c, 506, 84, 488, 96, '#333', 6);                   // 8 o'clock
  circle(c, 506, 84, 4.5, '#e63946');
  // shelf with jars
  rect(c, 398, 224, 168, 11, '#8d5a2b', 4);
  const jarCols = ['#ff8fab', '#ffd93d', twin ? '#4361ee' : '#2e9e4f', '#ff8c42'];
  jarCols.forEach((col, i) => {
    const x = 414 + i * 40;
    rect(c, x, 184, 30, 40, 'rgba(255,255,255,.75)', 7);
    rect(c, x + 4, 200, 22, 20, col, 5);                       // diff: jar 3 colour
    rect(c, x + 3, 176, 24, 10, '#6d4c2f', 4);
  });
  // fridge + magnets
  rect(c, 30, 216, 96, 190, '#cfd8dc', 12);
  line(c, 30, 282, 126, 282, '#90a4ae', 4);
  rect(c, 112, 238, 7, 30, '#78909c', 3); rect(c, 112, 300, 7, 44, '#78909c', 3);
  circle(c, 58, 248, 9, '#e63946'); circle(c, 92, 262, 9, '#ffd93d');
  if (twin) poly(c, [[78, 290], [93, 314], [63, 314]], '#4361ee'); // diff: triangle magnet
  else circle(c, 78, 302, 10, '#4361ee');
  rect(c, 48, 322, 46, 34, '#fff8e7', 3);
  line(c, 56, 334, 86, 334, '#999', 2.4); line(c, 56, 344, 80, 344, '#999', 2.4);
  // counter + stove + pot
  rect(c, 140, 306, 300, 18, '#8d5a2b', 5);
  rect(c, 148, 324, 284, 82, '#e8dcc4', 4);
  rect(c, 162, 338, 76, 54, '#d9c9a8', 5); rect(c, 330, 338, 76, 54, '#d9c9a8', 5);
  circle(c, 200, 352, 4, '#6d4c2f'); circle(c, 368, 352, 4, '#6d4c2f');
  rect(c, 252, 330, 66, 66, '#455a64', 7); rect(c, 262, 344, 46, 34, '#263238', 5);
  circle(c, 266, 316, 11, '#333'); circle(c, 304, 316, 11, '#333');
  rect(c, 160, 286, 74, 22, '#37474f', 6);                      // hob
  ellipse(c, 197, 288, 34, 8, '#546e7a');
  rect(c, 168, 252, 58, 36, '#90a4ae', 8);                     // pot body
  if (!twin) {                                                 // diff: lid
    ellipse(c, 197, 252, 31, 9, '#607d8b'); circle(c, 197, 242, 6, '#37474f');
  } else {
    ellipse(c, 197, 254, 27, 7, '#ff9f43');
    c.beginPath(); c.moveTo(182, 244); c.quadraticCurveTo(176, 228, 184, 214);
    c.strokeStyle = 'rgba(120,120,120,.7)'; c.lineWidth = 4; c.stroke();
    c.beginPath(); c.moveTo(206, 244); c.quadraticCurveTo(212, 228, 204, 214);
    c.stroke();
  }
  // kettle + mug on counter
  poly(c, [[368, 306], [378, 272], [410, 272], [418, 306]], '#e63946');
  poly(c, [[378, 282], [356, 268], [366, 292]], '#c1121f');
  c.beginPath(); c.arc(394, 272, 16, Math.PI, 0); c.strokeStyle = '#6d4c2f'; c.lineWidth = 5; c.stroke();
  rect(c, 452, 282, 26, 24, '#4cc9f0', 5);
  c.beginPath(); c.arc(482, 294, 9, -Math.PI / 2, Math.PI / 2);
  c.strokeStyle = '#4cc9f0'; c.lineWidth = 5; c.stroke();
  // table + fruit bowl + chairs
  rect(c, 238, 386, 196, 15, '#a96f28', 6);
  rect(c, 254, 401, 12, 58, '#8d5a2b'); rect(c, 406, 401, 12, 58, '#8d5a2b');
  rect(c, 196, 356, 13, 66, '#8d5a2b', 5); rect(c, 196, 410, 44, 12, '#a96f28', 5);
  rect(c, 462, 356, 13, 66, '#8d5a2b', 5); rect(c, 432, 410, 44, 12, '#a96f28', 5);
  c.beginPath(); c.arc(330, 372, 38, Math.PI * 0.08, Math.PI * 0.92);
  c.fillStyle = '#4361ee'; c.fill();
  circle(c, 306, 364, 14, '#e63946'); circle(c, 352, 364, 14, '#a7c957');
  if (!twin) circle(c, 330, 352, 15, '#ff8c42');               // diff: orange
  else circle(c, 330, 366, 13, '#ffd93d');
  line(c, 306, 352, 310, 342, '#5d3a12', 2.6); ellipse(c, 316, 344, 7, 3.6, '#43a047', -0.5);
  // cat on rug
  ellipse(c, 470, 448, 38, 20, '#f2a65a');
  circle(c, 506, 428, 19, '#f7b267');
  poly(c, [[492, 416], [496, 398], [506, 412]], '#f2a65a');
  poly(c, [[508, 412], [520, 398], [522, 418]], '#f2a65a');
  poly(c, [[495, 412], [497, 403], [503, 411]], '#ffb3ba');
  circle(c, 500, 426, 3, '#222'); circle(c, 514, 426, 3, '#222');
  poly(c, [[504, 434], [510, 434], [507, 438]], '#e63946');
  line(c, 488, 436, 472, 432, '#fff', 2); line(c, 526, 436, 542, 432, '#fff', 2);
  c.beginPath(); c.arc(438, 440, 20, Math.PI * 0.8, Math.PI * 1.65);
  c.strokeStyle = '#f2a65a'; c.lineWidth = 10; c.stroke();
  c.beginPath(); c.arc(492, 442, 14, Math.PI * 0.05, Math.PI * 0.9);
  c.strokeStyle = twin ? '#00b4d8' : '#e63946'; c.lineWidth = 7; c.stroke(); // diff: cat collar
  circle(c, 492, 456, 5, '#ffd93d');
  ellipse(c, 452, 462, 13, 7, '#fff3e0'); ellipse(c, 492, 464, 13, 7, '#fff3e0');
  // floor plant
  poly(c, [[122, 448], [178, 448], [168, 492], [132, 492]], '#c96f3b');
  rect(c, 118, 436, 64, 15, '#a9552a', 5);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.42;
    ellipse(c, 150 + Math.cos(a) * 30, 436 + Math.sin(a) * 34, 11, 24, i % 2 ? '#43a047' : '#2e7d32', a + Math.PI / 2);
  }
  if (twin) flower(c, 150, 420, '#ff2e88', 1.2);               // diff: plant flower
}

/* ---------------- Scene 4: Moon Base ---------------- */
function paintMoon(c, twin) {
  const sky = c.createLinearGradient(0, 0, 0, 500);
  sky.addColorStop(0, '#0b1026'); sky.addColorStop(0.65, '#1d2a52'); sky.addColorStop(1, '#33406e');
  rect(c, 0, 0, 600, 500, sky);
  const stars = [[40, 160], [150, 40], [220, 110], [280, 170], [420, 60], [540, 60],
    [570, 150], [190, 190], [60, 250], [360, 210], [500, 260], [250, 40]];
  stars.forEach(([x, y], i) => circle(c, x, y, i % 3 ? 2 : 3.2, '#ffffff'));
  if (twin) {                                                  // diff: bright star
    poly(c, [[330, 40], [337, 58], [356, 58], [341, 70], [346, 88], [330, 77],
      [314, 88], [319, 70], [304, 58], [323, 58]], '#ffe66d');
  }
  // Earth
  circle(c, 92, 82, 40, '#4cc9f0');
  ellipse(c, 76, 66, 20, 13, '#43a047', -0.4); ellipse(c, 108, 96, 17, 11, '#2e9e4f', 0.4);
  ellipse(c, 96, 58, 12, 7, '#a7e8bd'); ellipse(c, 70, 100, 11, 7, '#7cc466');
  cloud(c, 92, 84, 0.55, 'rgba(255,255,255,.85)');
  if (twin) {                                                  // diff: Earth ring
    c.beginPath(); c.ellipse(92, 88, 62, 15, -0.28, 0, Math.PI * 2);
    c.strokeStyle = '#ffd93d'; c.lineWidth = 6; c.stroke();
  }
  // distant mountains + ground
  poly(c, [[0, 360], [90, 286], [170, 360]], '#46538a');
  poly(c, [[130, 360], [240, 300], [340, 360]], '#3a4678');
  poly(c, [[420, 360], [520, 292], [600, 360]], '#46538a');
  ellipse(c, 86, 300, 22, 9, '#e8ecff'); ellipse(c, 522, 306, 20, 8, '#e8ecff');
  rect(c, 0, 356, 600, 144, '#9aa3b8');
  ellipse(c, 300, 520, 430, 110, '#868fa8');
  ellipse(c, 180, 420, 90, 16, '#aab3c8'); ellipse(c, 470, 470, 110, 18, '#aab3c8');
  // crater
  ellipse(c, 96, 458, 64, 21, '#7c86a0');
  c.beginPath(); c.ellipse(96, 458, 64, 21, 0, 0, Math.PI * 2);
  c.strokeStyle = '#5d6880'; c.lineWidth = 4; c.stroke();
  ellipse(c, 96, 455, 48, 14, '#626e88');
  if (twin) {                                                  // diff: crater rock
    poly(c, [[78, 456], [96, 428], [116, 456]], '#e8ecff');
    poly(c, [[96, 428], [116, 456], [96, 456]], '#aab3c8');
  }
  // habitat dome with garden
  c.beginPath(); c.arc(170, 356, 104, Math.PI, 0);
  c.fillStyle = 'rgba(168,230,255,.30)'; c.fill();
  c.strokeStyle = '#cfe9ff'; c.lineWidth = 5; c.stroke();
  line(c, 170, 252, 170, 356, 'rgba(207,233,255,.65)', 3);
  c.beginPath(); c.arc(170, 356, 70, Math.PI, 0);
  c.strokeStyle = 'rgba(207,233,255,.5)'; c.lineWidth = 3; c.stroke();
  rect(c, 60, 350, 220, 14, '#e8ecff', 6);
  tree(c, 118, 352, 0.62, '#2e9e4f');
  flower(c, 196, 352, '#ff8fab', 0.95);
  if (twin) flower(c, 230, 352, '#ff2e88', 1.5);               // diff: dome sunflower
  else flower(c, 230, 352, '#4cc9f0', 0.8);
  rect(c, 150, 314, 40, 38, '#fff3d6', 5);
  poly(c, [[146, 316], [170, 296], [194, 316]], '#e63946');
  rect(c, 162, 328, 16, 24, '#8d5a2b', 3);
  // rocket
  ellipse(c, 486, 236, 34, 86, '#f1f5ff');
  poly(c, [[456, 196], [486, 128], [516, 196]], '#e63946');
  poly(c, [[458, 288], [424, 344], [462, 336]], '#e63946');
  poly(c, [[514, 288], [548, 344], [510, 336]], '#e63946');
  rect(c, 458, 316, 56, 16, '#ffb703', 5);
  circle(c, 486, 216, 15, '#aee3ff');
  c.beginPath(); c.arc(486, 216, 15, 0, Math.PI * 2); c.strokeStyle = '#90a4ae'; c.lineWidth = 4; c.stroke();
  if (twin) {                                                  // diff: extra window
    circle(c, 486, 258, 12, '#aee3ff');
    c.beginPath(); c.arc(486, 258, 12, 0, Math.PI * 2); c.stroke();
  } else {
    poly(c, [[486, 244], [493, 258], [486, 272], [479, 258]], '#ffd93d');
  }
  ellipse(c, 486, 352, 20, 10, 'rgba(255,180,60,.55)');
  // antenna dish
  line(c, 392, 356, 392, 196, '#c7cede', 7);
  line(c, 392, 300, 362, 356, '#9aa3b8', 5); line(c, 392, 300, 422, 356, '#9aa3b8', 5);
  c.beginPath(); c.arc(368, 168, 42, Math.PI * 0.65, Math.PI * 1.75);
  c.strokeStyle = '#e8ecff'; c.lineWidth = 10; c.stroke();
  line(c, 392, 196, 360, 150, '#c7cede', 4);
  circle(c, 392, 150, 8, twin ? '#2ee66b' : '#ff2e4d');        // diff: dish light
  circle(c, 392, 150, 15, twin ? 'rgba(46,230,107,.25)' : 'rgba(255,46,77,.25)');
  // flag
  line(c, 310, 392, 310, 306, '#e8ecff', 5);
  poly(c, [[310, 308], [356, 320], [310, 338]], twin ? '#00b4d8' : '#e63946'); // diff: flag
  circle(c, 326, 322, 7, '#ffffff');
  ellipse(c, 310, 394, 26, 8, '#7c86a0');
  // astronaut
  rect(c, 214, 384, 46, 58, '#f1f5ff', 16);
  circle(c, 237, 362, 24, '#f1f5ff');
  ellipse(c, 237, 364, 17, 15, '#22335c');
  ellipse(c, 231, 358, 6, 4, 'rgba(255,255,255,.8)', -0.5);
  rect(c, 200, 392, 16, 42, '#dbe4ff', 8); rect(c, 258, 392, 16, 42, '#dbe4ff', 8);
  circle(c, 206, 438, 10, '#ffb703'); circle(c, 268, 438, 10, '#ffb703');
  rect(c, 220, 440, 15, 36, '#dbe4ff', 7); rect(c, 242, 440, 15, 36, '#dbe4ff', 7);
  rect(c, 214, 472, 24, 11, '#e63946', 5); rect(c, 238, 472, 24, 11, '#e63946', 5);
  rect(c, 222, 396, 30, 22, '#cfe9ff', 5);
  if (twin) poly(c, [[237, 398], [243, 410], [237, 416], [231, 410]], '#ff2e88'); // diff: patch
  else circle(c, 237, 407, 8, '#ffb703');
  circle(c, 228, 407, 3, '#2ee66b'); circle(c, 246, 407, 3, '#ff2e4d');
  // rover
  rect(c, 384, 392, 96, 34, '#ffd93d', 10);
  rect(c, 404, 368, 48, 28, '#f1f5ff', 8);
  circle(c, 420, 382, 8, '#22335c'); circle(c, 440, 382, 8, '#22335c');
  line(c, 462, 392, 496, 360, '#c7cede', 6); circle(c, 500, 356, 9, '#e63946');
  [[400, '#333'], [432, twin ? '#e63946' : '#333'], [464, '#333']].forEach(([x, col]) => {
    circle(c, x, 436, 19, col); circle(c, x, 436, 8, '#c7cede'); // diff: wheel
  });
  // robot buddy
  rect(c, 506, 396, 48, 44, '#b8c4de', 12);
  rect(c, 510, 362, 40, 36, '#dbe4ff', 12);
  line(c, 530, 362, 530, 344, '#9aa3b8', 4); circle(c, 530, 340, 6, '#ffd93d');
  circle(c, 522, 380, 6, twin ? '#ff2e88' : '#00e5ff');        // diff: robot eye
  circle(c, 540, 380, 6, twin ? '#ff2e88' : '#00e5ff');
  rect(c, 522, 392, 18, 4, '#5a6a8a', 2);
  circle(c, 530, 414, 9, '#ff8fab');
  rect(c, 492, 402, 14, 34, '#9aa3b8', 7); rect(c, 554, 402, 14, 34, '#9aa3b8', 7);
  rect(c, 514, 440, 13, 26, '#9aa3b8', 6); rect(c, 536, 440, 13, 26, '#9aa3b8', 6);
  // footprints
  ellipse(c, 300, 452, 10, 5, '#7c86a0', 0.4); ellipse(c, 330, 466, 10, 5, '#7c86a0', 0.4);
  ellipse(c, 362, 452, 10, 5, '#7c86a0', 0.4);
}

const PAINTERS = { park: paintPark, beach: paintBeach, kitchen: paintKitchen, moon: paintMoon };

export function paintScene(ctx, levelId, twin) {
  ctx.clearRect(0, 0, 600, 500);
  (PAINTERS[levelId] || paintPark)(ctx, twin);
}
