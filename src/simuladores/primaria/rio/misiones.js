export const MISIONES = [
  {
    texto: 'Excava un valle profundo en forma de V.',
    pista: 'Ve al curso alto, donde hay mucha pendiente, y deja pasar el tiempo.',
    logro: 'En la montaña el río baja deprisa y desgasta el fondo: eso es la erosión.',
    prueba: s => s.hondo > 0.7,
  },
  {
    texto: 'Haz que el río mueva rocas grandes.',
    pista: 'Necesitas mucha agua y mucha pendiente.',
    logro: 'En las crecidas los ríos arrastran piedras enormes.',
    prueba: s => s.carga === 'Rocas grandes',
  },
  {
    texto: 'Consigue que el río deje arena y barro en la orilla.',
    pista: 'Ve al curso bajo, donde casi no hay pendiente, y deja pasar el tiempo.',
    logro: 'Al ir despacio, el río suelta lo que lleva: es la sedimentación.',
    prueba: s => s.capa > 0.6,
  },
  {
    texto: 'Haz una crecida en el curso bajo, con el río desbordado.',
    pista: 'Pon el caudal al máximo cerca del mar.',
    logro: 'Las zonas llanas junto al río se inundan. Por eso no conviene construir ahí.',
    prueba: s => s.tramo === 'bajo' && s.agua >= 90,
  },
  {
    texto: 'Lleva la barca por el curso medio, donde el río hace curvas.',
    pista: 'Mueve la barca hacia la mitad del camino.',
    logro: 'Esas curvas se llaman meandros.',
    prueba: s => s.tramo === 'medio',
  },
];
