export const MISIONES = [
  {
    texto: 'Lanza la moneda 10 veces. ¿Salen justo 5 caras?',
    pista: 'Elige «Moneda» y pulsa «Lanzar 10».',
    alInstante: true,
    logro: 'Unas veces sí y otras no. Con pocas tiradas, cualquier cosa puede pasar.',
    prueba: s => s.exp === 'moneda' && s.total >= 10,
  },
  {
    texto: 'Ahora lánzala más de 1.000 veces y mira las barras.',
    pista: 'Pulsa «Lanzar 1.000» un par de veces.',
    alInstante: true,
    logro: 'Cuantas más veces lanzas, más se acercan las dos a la mitad.',
    prueba: s => s.exp === 'moneda' && s.total > 1000,
  },
  {
    texto: 'Consigue 5 caras seguidas.',
    pista: 'Lanza la moneda muchas veces y mira la racha más larga.',
    alInstante: true,
    logro:
      'Las rachas son normales. Y después de 5 caras, la siguiente sigue siendo mitad y mitad: la moneda no tiene memoria.',
    prueba: s => s.exp === 'moneda' && s.racha >= 5,
  },
  {
    texto: 'Lanza un dado 5.000 veces. ¿Hay algún número que salga mucho más?',
    pista: 'Elige «Un dado» y pulsa «Lanzar 1.000» cinco veces.',
    alInstante: true,
    logro: 'No: los seis números tienen la misma probabilidad, 1 de cada 6.',
    prueba: s => s.exp === 'dado' && s.total >= 5000,
  },
  {
    texto: 'Con dos dados, ¿qué suma sale más veces? Lánzalos mucho y toca su barra.',
    pista: 'Lanza al menos 1.000 veces. Toca la barra más alta.',
    deTocar: true,
    logro: 'El 7: hay seis maneras de conseguirlo (1+6, 2+5, 3+4, 4+3, 5+2, 6+1).',
    prueba: s => s.exp === 'dados' && s.total >= 1000 && s.tocada === '7',
  },
  {
    texto: 'Con dos dados, toca una de las sumas más difíciles.',
    pista: 'Solo hay una manera de conseguirlas.',
    deTocar: true,
    logro: 'El 2 y el 12 salen de una sola manera: 1+1 y 6+6.',
    prueba: s => s.exp === 'dados' && ['2', '12'].includes(s.tocada),
  },
];
