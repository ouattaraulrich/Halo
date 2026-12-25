// Each sky: gradient from top to bottom, light colour, stars, ring strength,
// ring radius (share of the smaller viewport side) and the text tone it can carry.
const SKIES = {
  matin: { top: '#86b0d6', mid: '#c4d9ea', low: '#f8e4d3', glow: '#fffaf0', stars: 0, ring: 0.95, radius: 0.6, tone: 'day' },
  midi: { top: '#629fd6', mid: '#a4c9e8', low: '#e6f0f7', glow: '#ffffff', stars: 0, ring: 0.9, radius: 0.42, tone: 'day' },
  apresMidi: { top: '#93b3d0', mid: '#e8d6ba', low: '#f3c48c', glow: '#fff3d9', stars: 0, ring: 0.9, radius: 0.42, tone: 'day' },
  soir: { top: '#1b2250', mid: '#533a70', low: '#97495a', glow: '#ffb98f', stars: 0.25, ring: 0.5, radius: 0.42, tone: 'night' },
  nuit: { top: '#04070f', mid: '#0a1226', low: '#1a2850', glow: '#c4d6ff', stars: 1, ring: 0.42, radius: 0.42, tone: 'night' },
  aube: { top: '#8aa6cf', mid: '#dccbdc', low: '#ffd9be', glow: '#fff4ea', stars: 0, ring: 0.8, radius: 0.6, tone: 'day' },
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const flatten = (s) => [...rgb(s.top), ...rgb(s.mid), ...rgb(s.low), ...rgb(s.glow), s.stars, s.ring, s.radius];

export const sky = {
  current: flatten(SKIES.matin),
  target: flatten(SKIES.matin),
  pulse: 1, // 0 → 1 while a wave of light leaves the island, 1 at rest
  halo: 1, // the visitor's own ring intensity
};

export function setSky(name) {
  sky.target = flatten(SKIES[name]);
  document.documentElement.dataset.tone = SKIES[name].tone;
}

export const pulse = () => { sky.pulse = 0; };
