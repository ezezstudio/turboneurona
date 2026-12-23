const llena = s => s.capas === s.c;
export const MISIONES = [
  {
    texto: 'Llena una caja de 4 de largo, 3 de ancho y 2 de alto. ¿Cuántos cubitos caben?',
    pista: 'Pon las medidas y añade capas hasta arriba.',
    logro: 'Cada capa tiene 12 y hay 2 capas: 24 cubitos.',
    prueba: s => llena(s) && s.a === 4 && s.b === 3 && s.c === 2,
  },
  {
    texto: 'Haz otra caja distinta en la que también quepan 24.',
    pista: 'Prueba con 6 de largo, o con 2 de ancho.',
    logro: 'Dos cajas distintas pueden tener el mismo volumen.',
    prueba: s => llena(s) && s.v === 24 && [s.a, s.b, s.c].sort().join() !== '2,3,4',
  },
  {
    texto: 'Haz un cubo perfecto con 27 cubitos.',
    pista: 'Las tres medidas tienen que ser iguales.',
    logro: '3 × 3 × 3 = 27. Se escribe 3³ y se lee «tres al cubo».',
    prueba: s => llena(s) && s.v === 27 && s.a === 3 && s.b === 3,
  },
  {
    texto: 'Si doblas las tres medidas de una caja de 2 × 2 × 2, ¿se dobla el volumen? Llena la caja grande.',
    pista: 'Haz una de 4 × 4 × 4.',
    logro: 'De 8 pasa a 64: ¡ocho veces más!',
    prueba: s => llena(s) && s.a === 4 && s.b === 4 && s.c === 4,
  },
  {
    texto: 'Construye un litro: una caja de 10 cm por cada lado.',
    pista: 'Largo, ancho y alto a 10.',
    logro: 'En 1 litro caben 1.000 centímetros cúbicos.',
    prueba: s => llena(s) && s.v === 1000,
  },
];
