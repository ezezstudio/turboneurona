export const MISIONES = [
  {
    texto: 'En «Rectángulos», busca un número con el que solo se pueda hacer una fila.',
    pista: 'Prueba con 7 o con 13.',
    logro: 'Es un número primo: solo se divide entre 1 y él mismo.',
    prueba: s => s.modo === 'rect' && s.n > 1 && s.div.length === 2,
  },
  {
    texto: 'Busca el número menor de 50 que tiene más divisores.',
    pista: 'Mira los múltiplos de 12.',
    logro: 'El 48 tiene 10 divisores.',
    prueba: s => s.modo === 'rect' && s.n === 48,
  },
  {
    texto: 'Encuentra un número que forme un cuadrado y tenga exactamente 3 divisores.',
    pista: 'Prueba con el cuadrado de un número primo: 2 × 2, 3 × 3…',
    logro: 'Los cuadrados de los primos tienen 3 divisores.',
    prueba: s => s.modo === 'rect' && s.div.length === 3,
  },
  {
    texto: 'En la «Criba», toca el 2 para tachar todos sus múltiplos. Después, el 3.',
    pista: 'Toca primero el 2 y luego el 3.',
    logro: 'Los múltiplos del 2 acaban en 0, 2, 4, 6 u 8.',
    prueba: s => s.modo === 'criba' && s.usados.includes(2) && s.usados.includes(3),
  },
  {
    texto: 'Acaba la criba: deja sin tachar solo los números primos.',
    pista: 'Después del 2 y el 3, toca los siguientes que sigan sin tachar: el 5 y el 7.',
    logro: 'Hay 25 primos hasta el 100. Con 2, 3, 5 y 7 basta para encontrarlos.',
    prueba: s => s.modo === 'criba' && [2, 3, 5, 7].every(k => s.usados.includes(k)),
  },
];
