import { iguales } from './modelo.js';
const MEDIO = { n: 1, d: 2 };
const son = (s, x, y) => (iguales(s.a, x) && iguales(s.b, y)) || (iguales(s.a, y) && iguales(s.b, x));
export const MISIONES = [
  {
    texto: 'Pinta tres cuartos en la primera figura.',
    pista: 'Abajo pon 4 trozos. Después toca 3 para colorearlos.',
    logro: 'El número de abajo dice en cuántos trozos cortas; el de arriba, cuántos tomas.',
    prueba: s => s.a.n === 3 && s.a.d === 4,
  },
  {
    texto: 'Encuentra otra fracción que valga lo mismo que un medio.',
    pista: 'En «Equivalentes», pon 1/2 y corta cada trozo en más partes.',
    logro: 'Son fracciones equivalentes: distinto nombre, la misma cantidad.',
    prueba: s => s.modo === 'equivalentes' && iguales(s.a, MEDIO) && s.a.d * s.k > 2,
  },
  {
    texto: 'Compara un tercio y un quinto. ¿Cuál es mayor?',
    pista: 'En «Comparar», pon 1/3 en una figura y 1/5 en la otra.',
    logro: 'Un tercio es mayor. Si cortas en más trozos, cada trozo es más pequeño.',
    prueba: s => s.modo === 'comparar' && son(s, { n: 1, d: 3 }, { n: 1, d: 5 }),
  },
  {
    texto: 'Suma un medio y un cuarto.',
    pista: 'En «Sumar», pon 1/2 y 1/4. Mira cómo se cortan en trozos iguales.',
    logro: 'Son tres cuartos. Antes de sumar, los trozos tienen que ser del mismo tamaño.',
    prueba: s => s.modo === 'sumar' && son(s, MEDIO, { n: 1, d: 4 }),
  },
  {
    texto: 'Suma dos fracciones con distinto número abajo que den exactamente 1.',
    pista: 'Prueba con 1/2 y otra que valga lo mismo que 1/2.',
    logro: 'Has juntado una entera con trozos de distinto tamaño.',
    prueba: s =>
      s.modo === 'sumar' &&
      s.a.d !== s.b.d &&
      s.a.n > 0 &&
      s.b.n > 0 &&
      s.a.n * s.b.d + s.b.n * s.a.d === s.a.d * s.b.d,
  },
  {
    texto: 'Consigue una suma que pase de 1.',
    pista: 'Suma dos fracciones mayores que un medio.',
    logro: 'Cuando el número de arriba es mayor que el de abajo, hay más de una entera.',
    prueba: s => s.modo === 'sumar' && s.a.n / s.a.d + s.b.n / s.b.d > 1,
  },
];
