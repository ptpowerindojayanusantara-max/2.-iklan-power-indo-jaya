// Sintesis musik lembut + SFX ke WAV (tanpa sampel luar).
import fs from 'node:fs';
const SR = 44100, TAU = Math.PI * 2;
const wav = (path, dur, fn) => {
  const n = Math.ceil(dur * SR), b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, fn(i / SR))) * 32000), 44 + i * 2);
  fs.writeFileSync(path, b);
};
const data = JSON.parse(fs.readFileSync('public/timing.json', 'utf8'));
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const chords = [[60,64,67], [55,59,62], [57,60,64], [53,57,60]];
wav('public/musik.wav', data.durasiNarasi + 1, (t) => {
  const c = chords[Math.floor(t / 2.4) % 4], p = (t % 2.4) / 2.4;
  const pad = c.reduce((a, m) => a + Math.sin(TAU * hz(m) * t), 0) * 0.09 * Math.sin(Math.PI * p) ** 0.6;
  const s = t % 0.3, note = c[Math.floor(t / 0.3) % 3] + 12;
  const pluck = Math.sin(TAU * hz(note) * s) * Math.exp(-s * 14) * Math.min(1, s * 200) * 0.18;
  const b = t % 0.6, bass = Math.sin(TAU * hz(c[0] - 12) * b) * Math.exp(-b * 6) * Math.min(1, b * 100) * 0.2;
  return pad + pluck + bass;
});
let seed = 7, low = 0;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 1073741823.5) - 1;
const fx = {
  pop: [0.18, (t) => Math.sin(TAU * (300 * t + 1400 * t * t)) * Math.exp(-t * 22)],
  ding: [0.8, (t) => (Math.sin(TAU * 1318 * t) + 0.5 * Math.sin(TAU * 1976 * t)) * 0.4 * Math.exp(-t * 6)],
  zap: [1.6, (t) => { low += (noise() - low) * 0.03; return (t < 0.25 ? noise() * 0.6 * Math.exp(-t * 10) : 0) + low * 2.5 * Math.exp(-t * 2.2); }],
  power: [0.9, (t) => Math.sin(TAU * (90 * t + 260 * t * t)) * 0.6 * Math.sin(Math.PI * t / 0.9)],
};
for (const [k, [d, f]] of Object.entries(fx)) wav(`public/sfx/${k}.wav`, d, f);
console.log('musik + sfx dibuat');
