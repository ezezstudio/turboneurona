/* Quién se come a quién: [comida, quien la come] */
export const SERES = [
  { id: 'hierba', nombre: 'Hierba', x: 170, y: 432, tipo: 'productor' },
  { id: 'encina', nombre: 'Bellotas', x: 480, y: 432, tipo: 'productor' },
  { id: 'romero', nombre: 'Romero', x: 790, y: 432, tipo: 'productor' },
  { id: 'conejo', nombre: 'Conejo', x: 100, y: 290, tipo: 'herbivoro' },
  { id: 'raton', nombre: 'Ratón', x: 350, y: 300, tipo: 'omnivoro' },
  { id: 'saltamontes', nombre: 'Saltamontes', x: 630, y: 310, tipo: 'herbivoro' },
  { id: 'lagartija', nombre: 'Lagartija', x: 850, y: 210, tipo: 'carnivoro' },
  { id: 'zorro', nombre: 'Zorro', x: 230, y: 130, tipo: 'omnivoro' },
  { id: 'buho', nombre: 'Búho', x: 510, y: 160, tipo: 'carnivoro' },
  { id: 'aguila', nombre: 'Águila', x: 740, y: 70, tipo: 'carnivoro' },
];
export const FLECHAS = [
  ['hierba', 'conejo'],
  ['hierba', 'saltamontes'],
  ['encina', 'raton'],
  ['romero', 'saltamontes'],
  ['saltamontes', 'raton'],
  ['saltamontes', 'lagartija'],
  ['conejo', 'zorro'],
  ['raton', 'zorro'],
  ['raton', 'buho'],
  ['conejo', 'aguila'],
  ['lagartija', 'aguila'],
];
export const TIPOS = {
  productor: { nombre: 'Productor', texto: 'Fabrica su alimento con la luz del sol.', color: '#3f9142' },
  herbivoro: { nombre: 'Herbívoro', texto: 'Come plantas.', color: '#d98c1f' },
  omnivoro: { nombre: 'Omnívoro', texto: 'Come plantas y animales.', color: '#a35a1f' },
  carnivoro: { nombre: 'Carnívoro', texto: 'Come otros animales.', color: '#b3261e' },
};
export const come = id => FLECHAS.filter(f => f[1] === id).map(f => f[0]),
  comido = id => FLECHAS.filter(f => f[0] === id).map(f => f[1]);
/* Qué cambia al quitar una especie. Devuelve { id: 'muere' | 'baja' | 'sube' } */
export function consecuencias(fuera) {
  const r = { [fuera]: 'fuera' };
  for (let sigue = true; sigue;) {
    sigue = false;
    for (const s of SERES) {
      const c = come(s.id);
      if (!r[s.id] && c.length && c.every(q => r[q] === 'fuera' || r[q] === 'muere')) {
        r[s.id] = 'muere';
        sigue = true;
      }
    }
  }
  const faltan = Object.keys(r);
  for (const s of SERES) {
    if (r[s.id]) continue;
    if (come(s.id).some(q => faltan.includes(q))) r[s.id] = 'baja';
    else if (comido(s.id).some(q => faltan.includes(q))) r[s.id] = 'sube';
  }
  return r;
}
