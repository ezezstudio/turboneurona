export const MISIONES = [
  {
    texto: 'Haz que broten las dos semillas.',
    pista: 'Dales agua y buena temperatura, y deja pasar los días.',
    logro: 'La semilla lleva dentro su propia comida para empezar.',
    prueba: s => s.a.brote >= 1 && s.b.brote >= 1,
  },
  {
    texto: 'Averigua si una semilla necesita luz para brotar.',
    pista: 'Empieza de nuevo. Deja las dos macetas iguales y cambia solo la luz de una.',
    logro: 'Brota igual a oscuras, pero luego crece amarilla y débil.',
    prueba: s =>
      s.difs.length === 1 && s.difs[0] === 'luz' && s.a.brote >= 1 && s.b.brote >= 1 && (!s.ca.luz || !s.cb.luz),
  },
  {
    texto: 'Haz un experimento justo con el agua: que solo cambie eso.',
    pista: 'Empieza de nuevo, iguala todo menos el agua y espera 20 días.',
    logro: 'Ahora sabes que la diferencia se debe al agua, porque lo demás era igual.',
    prueba: s => s.difs.length === 1 && s.difs[0] === 'agua' && s.dia >= 20,
  },
  {
    texto: 'Consigue una planta con flor.',
    pista: 'Agua justa, luz, buena temperatura y tierra durante 30 días.',
    logro: 'De la flor saldrá una vaina con semillas nuevas.',
    prueba: s => [s.a, s.b].some(p => !p.muerta && p.alto > 28),
  },
];
