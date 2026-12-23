/* Lo que oye cada uno, en hercios. Cifras aproximadas. */
export const OIDOS = [
  { id: 'persona', nombre: 'Persona', de: 20, a: 20000 },
  { id: 'perro', nombre: 'Perro', de: 65, a: 45000 },
  { id: 'elefante', nombre: 'Elefante', de: 16, a: 12000 },
  { id: 'murcielago', nombre: 'Murciélago', de: 2000, a: 110000 },
];
/* Mando de 0 a 100: cada paso multiplica la frecuencia. De 10 a 50.000 Hz. */
export const frecuencia = v => {
  const f = 10 * 5000 ** (v / 100),
    c = 10 ** Math.max(0, Math.floor(Math.log10(f)) - 1);
  return Math.round(f / c) * c;
};
export const mando = f => (100 * Math.log(f / 10)) / Math.log(5000);
export const EJEMPLOS = [
  { nombre: 'Trueno', f: 60 },
  { nombre: 'Voz', f: 200 },
  { nombre: 'Nota la', f: 440 },
  { nombre: 'Silbato', f: 3000 },
  { nombre: 'Mosquito', f: 600 },
];
