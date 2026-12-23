export const MISIONES = [
  {
    texto: 'Reparte 17 galletas entre 5 platos. ¿Cuántas sobran?',
    pista: 'Pulsa «Repartir una a cada uno» hasta que no haya bastantes.',
    logro: 'Tocan 3 a cada plato y sobran 2. Ese 2 es el resto.',
    prueba: s => s.n === 17 && s.k === 5 && s.fin,
  },
  {
    texto: 'Encuentra un reparto de 24 galletas en el que no sobre ninguna.',
    pista: 'Prueba con distinto número de platos: 2, 3, 4, 6, 8…',
    logro: 'Es una división exacta: el resto es 0.',
    prueba: s => s.n === 24 && s.k > 1 && s.fin && s.resto === 0,
  },
  {
    texto: 'Con 6 platos, haz que sobren todas las galletas que se pueda.',
    pista: 'Si sobraran 6, podrías dar una más a cada plato.',
    logro: 'El resto siempre es menor que el divisor: con 6 platos, como mucho sobran 5.',
    prueba: s => s.k === 6 && s.fin && s.resto === 5 && s.c > 0,
  },
  {
    texto: 'Reparte 7 galletas entre 9 platos. ¿Qué pasa?',
    pista: 'Intenta repartir una a cada uno.',
    logro: 'No hay para todos: tocan 0 enteras y sobran 7.',
    prueba: s => s.n === 7 && s.k === 9,
  },
  {
    texto: 'A cada plato le tocan 4 galletas y sobran 3. Monta ese reparto.',
    pista: 'Elige los platos, multiplica por 4 y suma 3. Necesitas más de 3 platos.',
    logro: 'Dividendo = divisor × cociente + resto. Así se comprueba una división.',
    prueba: s => s.fin && s.c === 4 && s.resto === 3,
  },
];
