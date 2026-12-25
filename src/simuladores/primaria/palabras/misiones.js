export const MISIONES = [
  {
    texto: 'Fabrica el nombre de un oficio.',
    pista: 'Los sufijos -ero e -ista sirven para personas que trabajan en algo.',
    logro: 'Ese sufijo convierte una cosa en quien trabaja con ella.',
    prueba: s => ['zapatero', 'librero', 'florista', 'marinero'].includes(s.palabra),
  },
  {
    texto: 'Fabrica una palabra que signifique lo contrario de su raíz.',
    pista: 'Prueba in- o des- con un adjetivo.',
    logro: 'Los prefijos in- y des- le dan la vuelta al significado.',
    prueba: s => (s.pre === 'in' || s.pre === 'des') && !s.suf && !!s.palabra,
  },
  {
    texto: 'Convierte un adjetivo en un adverbio.',
    pista: 'Los adverbios de modo suelen acabar en -mente.',
    logro: 'Dice de qué manera se hace algo.',
    prueba: s => s.clase === 'adverbio',
  },
  {
    texto: 'Fabrica una palabra con prefijo y sufijo a la vez.',
    pista: 'Prueba con leal, igual o útil.',
    logro: 'Prefijo, raíz y sufijo: tres piezas en una palabra.',
    prueba: s => !!s.pre && !!s.suf && !!s.palabra,
  },
  {
    texto: 'Descubre 15 palabras.',
    pista: 'Elige una raíz y prueba todos los sufijos.',
    logro: 'De unas pocas piezas salen muchísimas palabras.',
    prueba: s => s.vistas >= 15,
  },
];
