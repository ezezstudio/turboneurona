const lleno = (s, i) => Math.abs(s.dura[i] - s.tiempos) < 0.001;
export const MISIONES = [
  {
    texto: 'Llena el primer compás de 4/4 solo con negras.',
    pista: 'Cada negra dura un tiempo.',
    logro: 'Un compás de 4/4 tiene cuatro tiempos: caben cuatro negras.',
    prueba: s => s.vista === 'figuras' && s.tiempos === 4 && s.c[0].length === 4 && s.c[0].every(f => f === 'negra'),
  },
  {
    texto: 'Llena un compás de 4/4 con una blanca, una negra y dos corcheas.',
    pista: 'Vacía el compás. Una blanca vale 2; una negra, 1; dos corcheas, 1.',
    logro: '2 + 1 + ½ + ½ = 4. ¡La música tiene fracciones!',
    prueba: s => s.tiempos === 4 && s.c.some(c => [...c].sort().join() === 'blanca,corchea,corchea,negra'),
  },
  {
    texto: 'Llena los dos compases de 3/4 y usa algún silencio.',
    pista: 'Cambia el compás a 3/4. El 3/4 es el del vals.',
    logro: 'El silencio también se cuenta: dura lo mismo que su figura.',
    prueba: s =>
      s.tiempos === 3 && lleno(s, 0) && lleno(s, 1) && s.c.flat().some(f => f[0] === 's' && f !== 'semicorchea'),
  },
  {
    texto: 'En «Batería», en 4/4, pon el bombo en los tiempos 1 y 3 y la caja en el 2 y el 4.',
    pista: 'Los tiempos son las columnas con número. Deja vacías las demás de esas dos filas.',
    logro: 'Es el ritmo básico de muchísimas canciones de pop y de rock.',
    prueba: s => s.vista === 'bateria' && s.tiempos === 4 && s.bat.bombo === '10001000' && s.bat.caja === '00100010',
  },
  {
    texto: 'Añade el platillo en todas las columnas y escúchalo a 120 pulsos o más.',
    pista: 'Toca las ocho casillas del platillo, sube la velocidad y pulsa «Escuchar».',
    logro: 'El platillo suena dos veces por tiempo: son corcheas.',
    prueba: s => s.vista === 'bateria' && s.tiempos === 4 && s.bat.platillo === '11111111' && s.bpm >= 120 && s.suena,
  },
];
