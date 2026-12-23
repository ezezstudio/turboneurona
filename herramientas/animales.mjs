/* Hace src/datos/animales.json con los dibujos de Fluent Emoji Flat (Microsoft, licencia MIT).
   Uso: node herramientas/animales.mjs <icons.json de @iconify-json/fluent-emoji-flat 1.2.6> src/datos/animales.json */
import fs from 'node:fs';
const D = {
  hierba: 'herb',
  encina: 'chestnut',
  romero: 'hyacinth',
  conejo: 'rabbit',
  raton: 'mouse',
  saltamontes: 'cricket',
  lagartija: 'lizard',
  zorro: 'fox',
  buho: 'owl',
  aguila: 'eagle',
  abeja: 'honeybee',
  delfin: 'dolphin',
  caracol: 'snail',
  rana: 'frog',
  serpiente: 'snake',
  cangrejo: 'crab',
  pez: 'tropical-fish',
  murcielago: 'bat',
  arana: 'spider',
  pinguino: 'penguin',
  pulpo: 'octopus',
  tortuga: 'turtle',
  escorpion: 'scorpion',
};
const { icons } = JSON.parse(fs.readFileSync(process.argv[2])),
  o = {};
for (const [k, n] of Object.entries(D)) {
  if (!icons[n]) throw new Error('Falta ' + n);
  o[k] = icons[n].body.replace(/id="/g, `id="${k}-`).replace(/url\(#/g, `url(#${k}-`);
}
fs.writeFileSync(process.argv[3], JSON.stringify(o));
console.log(Object.keys(o).length, 'dibujos');
