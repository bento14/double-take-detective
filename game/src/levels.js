// levels.js — the four cases: scene metadata and every hidden difference.
// Coordinates live in panel space (600 x 500); paint-scenes.js draws the
// original and the twin, changing exactly these spots on the twin.

export const PANEL_W = 600;
export const PANEL_H = 500;

export const LEVELS = [
  {
    id: 'park',
    name: '1 · Park Picnic',
    short: 'Park',
    seconds: 180,
    intro: 'Pip circled 3 for you — find the other 5 in the park!',
    diffs: [
      { id: 'sun-shades', x: 82, y: 74, r: 44, label: 'the sun put on sunglasses' },
      { id: 'kite', x: 468, y: 92, r: 42, label: 'the kite changed colour' },
      { id: 'extra-bird', x: 338, y: 66, r: 38, label: 'a third bird joined the sky' },
      { id: 'balloons', x: 178, y: 196, r: 44, label: 'one balloon floated away' },
      { id: 'window', x: 514, y: 252, r: 40, label: 'the cottage window changed shape' },
      { id: 'apples', x: 262, y: 408, r: 40, label: 'an apple vanished from the blanket' },
      { id: 'dog-collar', x: 428, y: 438, r: 42, label: "the dog's collar changed colour" },
      { id: 'tulip', x: 188, y: 462, r: 40, label: 'a tulip changed colour' },
    ],
  },
  {
    id: 'beach',
    name: '2 · Beach Day',
    short: 'Beach',
    seconds: 210,
    intro: 'Salt in the air, lies in the picture — 9 differences!',
    diffs: [
      { id: 'sail', x: 150, y: 148, r: 44, label: "the sailboat's stripe changed colour" },
      { id: 'lighthouse', x: 512, y: 170, r: 44, label: 'the lighthouse lost a stripe' },
      { id: 'gulls', x: 330, y: 70, r: 40, label: 'an extra seagull arrived' },
      { id: 'umbrella', x: 128, y: 300, r: 48, label: 'the beach umbrella changed colour' },
      { id: 'coconuts', x: 462, y: 292, r: 42, label: 'a coconut fell from the palm' },
      { id: 'beach-ball', x: 300, y: 416, r: 42, label: 'the beach ball stripe changed' },
      { id: 'bucket', x: 196, y: 442, r: 40, label: 'the bucket changed colour' },
      { id: 'crab', x: 414, y: 452, r: 42, label: 'the crab is missing a claw' },
      { id: 'ice-cream', x: 540, y: 402, r: 40, label: 'the ice cream lost a scoop' },
    ],
  },
  {
    id: 'kitchen',
    name: '3 · Cozy Kitchen',
    short: 'Kitchen',
    seconds: 240,
    intro: 'Something smells off in this kitchen — 9 differences!',
    diffs: [
      { id: 'clock', x: 506, y: 84, r: 42, label: 'the clock tells a different time' },
      { id: 'curtain', x: 128, y: 118, r: 46, label: 'the window curtains changed colour' },
      { id: 'picture', x: 322, y: 96, r: 42, label: 'the picture swapped sun for moon' },
      { id: 'jars', x: 438, y: 196, r: 42, label: 'a spice jar changed colour' },
      { id: 'pot', x: 196, y: 282, r: 44, label: 'the pot lost its lid' },
      { id: 'magnets', x: 78, y: 300, r: 42, label: 'a fridge magnet changed shape' },
      { id: 'fruit', x: 330, y: 372, r: 44, label: 'an orange left the fruit bowl' },
      { id: 'cat-collar', x: 470, y: 430, r: 44, label: "the cat's collar changed colour" },
      { id: 'plant', x: 150, y: 438, r: 42, label: 'the plant grew a flower' },
    ],
  },
  {
    id: 'moon',
    name: '4 · Moon Base',
    short: 'Moon',
    seconds: 270,
    intro: 'Final case, detective: 10 differences on the Moon!',
    diffs: [
      { id: 'earth', x: 92, y: 82, r: 46, label: 'Earth grew a ring' },
      { id: 'big-star', x: 330, y: 64, r: 38, label: 'a bright star appeared' },
      { id: 'rocket-windows', x: 486, y: 196, r: 44, label: 'the rocket gained a window' },
      { id: 'dish-light', x: 392, y: 150, r: 38, label: 'the antenna light changed colour' },
      { id: 'dome-flower', x: 230, y: 318, r: 42, label: 'a sunflower bloomed in the dome' },
      { id: 'flag', x: 310, y: 330, r: 42, label: 'the flag changed colour' },
      { id: 'astro-patch', x: 236, y: 404, r: 42, label: "the astronaut's patch changed" },
      { id: 'rover-wheel', x: 430, y: 428, r: 44, label: "the rover's wheel changed colour" },
      { id: 'robot-eye', x: 530, y: 392, r: 40, label: "the robot's eye changed colour" },
      { id: 'crater-rock', x: 96, y: 452, r: 42, label: 'a rock appeared in the crater' },
    ],
  },
];

export function levelById(id) {
  return LEVELS.find((level) => level.id === id) || LEVELS[0];
}
