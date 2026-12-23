export const MISIONES = [
  {
    texto: 'Haz rodar el círculo hasta dar una vuelta entera.',
    pista: 'Mueve «Rodar» hasta el final, o pulsa el botón.',
    logro: 'La línea roja mide lo mismo que el borde del círculo: es su longitud.',
    prueba: s => s.vuelta > 0.995,
  },
  {
    texto: '¿Cuántos diámetros caben en la línea roja? Cuéntalos con un círculo de 10 cm.',
    pista: 'Pon el diámetro a 10, da la vuelta y mira las barras de abajo.',
    logro: 'Caben tres y un poco más: 3,14 veces.',
    prueba: s => s.d === 10 && s.vuelta > 0.995,
  },
  {
    texto: 'Prueba con un círculo mucho más pequeño, de 3 cm o menos. ¿Cambia el número de veces?',
    pista: 'Baja el diámetro y vuelve a rodar.',
    logro: 'No cambia. En todos los círculos caben 3,14 veces: ese número es pi.',
    prueba: s => s.d <= 3 && s.vuelta > 0.995,
  },
  {
    texto: 'Busca un círculo cuya longitud sea de unos 44 cm.',
    pista: 'Divide 44 entre 3,14.',
    logro: 'Con 14 cm de diámetro mide casi 44 cm.',
    prueba: s => s.d === 14,
  },
];
