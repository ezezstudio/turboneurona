const num = n => s => s.modo === 'numero' && s.n === n;
export const MISIONES = [
  {
    texto: 'Forma el número 5.',
    pista: 'Busca dos bombillas que sumen 5.',
    logro: '5 es 4 + 1: en binario, 101.',
    prueba: num(5),
  },
  {
    texto: 'Forma el número 77.',
    pista: 'Empieza por la bombilla más grande que quepa: 64. ¿Cuánto falta?',
    logro: '64 + 8 + 4 + 1 = 77. Cada número tiene una sola forma de escribirse.',
    prueba: num(77),
  },
  {
    texto: '¿Cuál es el número más grande que se puede formar? Fórmalo.',
    pista: 'Enciéndelo todo.',
    logro: '255. Contando el 0, con 8 bombillas hay 256 combinaciones.',
    prueba: num(255),
  },
  {
    texto: 'Forma el 6 y dóblalo dos veces con la flecha.',
    pista: '6 es 4 + 2. Luego pulsa «Mover a la izquierda» dos veces.',
    logro:
      '6, 12, 24. Mover todo un sitio a la izquierda multiplica por 2, igual que añadir un cero multiplica por 10 en nuestros números.',
    prueba: s => s.dobla.join() === '6,12,24',
  },
  {
    texto: 'En «Letras», escribe tu inicial… ¡o la de alguien de tu clase! Añade tres letras seguidas.',
    pista: 'La A es el 65, la B el 66… Cuando te salga la letra, pulsa «Añadir».',
    logro: 'Para el ordenador, las letras también son números.',
    prueba: s => s.palabra >= 3,
  },
  {
    texto: 'En «Dibujo», haz un dibujo simétrico con 12 cuadros o más.',
    pista: 'Lo que pintes a la izquierda, píntalo igual a la derecha. Vale borrar el corazón y empezar.',
    logro: 'Una imagen es una cuadrícula de números. Una foto tiene millones de cuadros.',
    prueba: s => s.modo === 'dibujo' && s.propio && s.simetrico && s.cuadros >= 12,
  },
];
