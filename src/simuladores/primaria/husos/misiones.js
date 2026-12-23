export const MISIONES = [
  {
    texto: 'Pon el reloj en las 12:00 de Madrid. ¿Qué hora es en Tokio?',
    pista: 'Mueve la hora hasta que Madrid marque las 12:00 y toca Tokio.',
    logro: 'Son las 20:00: en Japón ya están cenando.',
    prueba: s => s.madrid === 12 && s.lugar === 'tokio',
  },
  {
    texto: 'Quieres llamar a una amiga de Nueva York a las 9:00 de allí. ¿Qué hora tiene que ser en Madrid?',
    pista: 'Toca Nueva York y mueve la hora hasta que allí sean las 9:00.',
    logro: 'En Madrid son las 15:00: 6 horas más.',
    prueba: s => s.lugar === 'nuevayork' && s.alli === 9,
  },
  {
    texto: 'Haz que en Madrid sea lunes y en Brisbane ya sea martes.',
    pista: 'Brisbane va 9 horas por delante de Madrid.',
    logro: 'El día nuevo empieza antes en el este.',
    prueba: s => s.lugar === 'brisbane' && s.salto === 1,
  },
  {
    texto: 'Busca el lugar en el que hay una hora menos que en Madrid y también es España.',
    pista: 'Está en el océano Atlántico, cerca de África.',
    logro: 'Canarias: por eso en la radio dicen «una hora menos en Canarias».',
    prueba: s => s.lugar === 'canarias',
  },
  {
    texto: 'Haz que sea mediodía en Los Ángeles. ¿Es de día o de noche en Madrid?',
    pista: 'Toca Los Ángeles y mueve la hora hasta las 12:00 de allí.',
    logro: 'En Madrid son las 21:00 y ya es de noche.',
    prueba: s => s.lugar === 'losangeles' && s.alli === 12,
  },
];
