const cambio = (s, mag, n, de, a) => s.mag === mag && Math.abs(s.n - n) < 1e-9 && s.de === de && s.a === a;
export const MISIONES = [
  {
    texto: 'Pasa 3 km a metros.',
    pista: 'Escribe 3, elige km y toca el escalón de los metros.',
    logro: 'Bajas tres escalones: se multiplica por 1.000.',
    prueba: s => cambio(s, 'm', 3, 0, 3),
  },
  {
    texto: 'Una mesa mide 120 cm. ¿Cuántos metros son?',
    pista: 'De centímetros a metros subes dos escalones.',
    logro: 'Son 1,2 m. Al subir se divide.',
    prueba: s => cambio(s, 'm', 120, 5, 3),
  },
  {
    texto: 'Una receta pide 250 gramos de harina. Pásalos a kilos.',
    pista: 'Cambia a «Peso». El kilo es el escalón de arriba.',
    logro: '250 g son 0,25 kg: un cuarto de kilo.',
    prueba: s => cambio(s, 'g', 250, 3, 0),
  },
  {
    texto: 'Un refresco tiene 33 centilitros. ¿Cuántos mililitros son?',
    pista: 'Cambia a «Capacidad» y baja un escalón.',
    logro: '330 ml.',
    prueba: s => cambio(s, 'l', 33, 5, 6),
  },
  {
    texto: 'Pasa 2,5 litros a mililitros.',
    pista: 'Puedes escribir la coma. Baja tres escalones.',
    logro: '2.500 ml. La coma se mueve tres lugares.',
    prueba: s => cambio(s, 'l', 2.5, 3, 6),
  },
];
