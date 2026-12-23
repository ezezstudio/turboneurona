export const MISIONES = [
  {
    texto: 'Con el espejo vertical, pinta al menos 10 cuadros.',
    pista: 'Elige un color y arrastra por la cuadrícula.',
    logro: 'Cada cuadro y su reflejo están a la misma distancia del eje.',
    prueba: s => s.modo === 'v' && s.total >= 10,
  },
  {
    texto: 'Haz un dibujo con dos espejos a la vez.',
    pista: 'Elige «Dos espejos» y pinta un poco.',
    logro: 'Cada cuadro aparece cuatro veces, como en un copo de papel recortado.',
    prueba: s => s.modo === 'vh' && s.total >= 8,
  },
  {
    texto: 'Haz un molinillo con el giro.',
    pista: 'Elige «Giro» y pinta una línea que salga del centro.',
    logro: 'Tu dibujo se repite cada cuarto de vuelta. No es un espejo: es un giro.',
    prueba: s => s.modo === 'giro' && s.total >= 12,
  },
  {
    texto: 'Llena el suelo con un mosaico.',
    pista: 'Elige «Mosaico». Lo que pintas en una baldosa se repite en todas.',
    logro: 'Así se hacen los mosaicos: una misma pieza que se repite sin dejar huecos.',
    prueba: s => s.modo === 'mosaico' && s.total >= 32,
  },
  {
    texto: 'Ahora sin ayuda: pinta tú un dibujo simétrico, con 5 cuadros o más en cada lado.',
    pista: 'Elige «Sin ayuda» y cuenta los cuadros que hay hasta la línea.',
    logro: '¡Perfecto! Los dos lados coinciden al doblar por el eje.',
    prueba: s => s.modo === 'libre' && s.simetrico && s.total >= 10,
  },
];
