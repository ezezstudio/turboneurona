export const MISIONES = [
  {
    texto: 'Quita todos los gases de efecto invernadero. ¿Qué pasa?',
    pista: 'Pulsa «Sin gases».',
    logro: 'La Tierra se congelaría. Un poco de efecto invernadero es imprescindible.',
    prueba: s => s.ppm === 0,
  },
  {
    texto: 'Pon el aire que había hacia 1800, antes de las grandes fábricas.',
    pista: 'Hay un botón.',
    logro: 'Durante miles de años el aire fue así, y el clima cambió poco.',
    prueba: s => s.ppm === 280,
  },
  {
    texto: 'Pon el aire de hoy y compáralo.',
    pista: 'Mira la temperatura y el hielo.',
    logro: 'Hay un 50 % más de dióxido de carbono que en 1800, sobre todo por quemar carbón, petróleo y gas.',
    prueba: s => s.ppm === 425,
  },
  {
    texto: 'Descubre cuánto CO₂ haría falta para calentar la Tierra 3 grados más que en 1800.',
    pista: 'En 1800 la media era de unos 13,9 °C. Busca 16,9 °C.',
    logro: 'El doble que en 1800.',
    prueba: s => Math.abs(s.t - 16.9) < 0.15,
  },
];
