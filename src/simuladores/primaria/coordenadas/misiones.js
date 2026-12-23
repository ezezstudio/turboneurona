const en = (s, x, y) => s.disparos.some(d => d.x === x && d.y === y);
export const MISIONES = [
  {
    texto: 'Dispara al punto (3, 5).',
    pista: 'El primer número es hacia la derecha; el segundo, hacia arriba.',
    logro: 'Tres a la derecha y cinco hacia arriba.',
    prueba: s => en(s, 3, 5),
  },
  {
    texto: 'Dispara a (5, 3). ¿Es el mismo punto?',
    pista: 'Cinco a la derecha y tres hacia arriba.',
    logro: 'No es el mismo: el orden importa.',
    prueba: s => en(s, 5, 3),
  },
  {
    texto: 'Hunde un barco entero.',
    pista: 'Cada barco ocupa 3 puntos seguidos. Si das en uno, prueba alrededor.',
    logro: 'Los puntos de un barco comparten uno de los dos números.',
    alInstante: true,
    prueba: s => s.hundidos >= 1,
  },
  {
    texto: 'Hunde los tres barcos.',
    pista: 'Dispara dejando huecos de 2 puntos: ningún barco cabe en ellos.',
    logro: '¡Flota hundida!',
    alInstante: true,
    prueba: s => s.hundidos === 3,
  },
  {
    texto: 'Activa los números negativos y dispara a (−4, 2).',
    pista: 'Negativo en el primer número quiere decir a la izquierda del cero.',
    logro: 'Con los negativos puedes nombrar cualquier punto del plano.',
    prueba: s => s.zona === 'todo' && en(s, -4, 2),
  },
];
