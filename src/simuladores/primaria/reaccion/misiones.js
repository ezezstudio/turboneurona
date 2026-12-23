export const MISIONES = [
  {
    texto: 'Haz tu primer intento.',
    pista: 'Pulsa «Empezar» y espera. Cuando se ponga verde, pulsa lo antes posible.',
    logro: 'La señal ha ido del ojo al cerebro y del cerebro a la mano.',
    prueba: s => s.simple >= 1,
  },
  {
    texto: 'Haz cinco intentos y mira la media.',
    pista: 'La media es la suma de los cinco dividida entre cinco.',
    logro: 'Un solo intento puede ser suerte. La media de varios dice más.',
    prueba: s => s.simple >= 5,
  },
  {
    texto: 'Prueba el modo «Elegir» cinco veces.',
    pista: 'Solo hay que pulsar si sale verde. Si sale naranja, espera.',
    logro: 'Se tarda más, porque el cerebro tiene que decidir.',
    prueba: s => s.elegir >= 5,
  },
  {
    texto: 'Compara tus dos medias.',
    pista: 'Abre la primera pestaña cuando tengas cinco intentos de cada tipo.',
    logro: 'Has hecho un experimento de verdad, con datos y todo.',
    prueba: s => s.simple >= 5 && s.elegir >= 5,
  },
];
