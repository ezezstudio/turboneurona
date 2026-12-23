export const MISIONES = [
  {
    texto: 'Este bloque tiene 500 g y se hunde. Haz que flote sin cambiar su masa.',
    pista: 'Elige «A tu gusto» y deja la masa en 500 g. Aumenta el volumen.',
    logro: 'Los mismos gramos en más espacio: ahora es menos denso que el agua. Así flota un barco.',
    prueba: s => s.id === 'libre' && s.masa === 500 && s.liquido === 'agua' && s.densidad < 1,
  },
  {
    texto: 'Consigue que se quede quieto en medio del agua, sin flotar ni hundirse.',
    pista: 'Los gramos y los centímetros cúbicos tienen que ser el mismo número.',
    logro: 'Tiene la misma densidad que el agua: 1 gramo por centímetro cúbico.',
    prueba: s => s.liquido === 'agua' && Math.abs(s.densidad - 1) < 0.001,
  },
  {
    texto: 'Pon hielo en agua. ¿Qué parte asoma?',
    pista: 'Mira en «Medidas» cuánto queda fuera del agua.',
    logro: 'Asoma muy poco. De un iceberg solo se ve la punta.',
    prueba: s => s.id === 'hielo' && s.liquido === 'agua',
  },
  {
    texto: 'Prueba un bloque de madera pequeño y otro enorme.',
    pista: 'Elige madera y lleva el volumen a un extremo y al otro.',
    logro: 'Los dos flotan igual. No importa el tamaño, sino la densidad.',
    prueba: s => s.maderas,
  },
  {
    texto: 'Haz un bloque que se hunda en agua y flote en el mar Muerto.',
    pista: 'Su densidad tiene que estar entre 1 y 1,24.',
    logro: 'El agua del mar Muerto es muy salada y muy densa. Por eso allí es tan fácil flotar.',
    prueba: s => s.liquido === 'muerto' && s.densidad > 1 && s.densidad < 1.24,
  },
];
