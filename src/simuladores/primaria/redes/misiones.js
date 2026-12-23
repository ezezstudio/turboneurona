export const MISIONES = [
  {
    texto: 'Une tres flechas: de la comida a quien se la come.',
    pista: 'Toca la hierba y después el conejo.',
    logro: 'La flecha significa «es comido por»: indica hacia dónde va la energía.',
    prueba: s => s.unidas >= 3,
  },
  {
    texto: 'Completa toda la red.',
    pista: 'Hay 11 flechas. Si te atascas, pulsa «Completar la red».',
    logro: 'Todos los seres vivos de la red dependen unos de otros.',
    prueba: s => s.unidas >= 11,
  },
  {
    texto: 'Haz que desaparezca el saltamontes. ¿Quién se queda sin comida?',
    pista: 'Cambia a «Quitar una especie» y toca el saltamontes.',
    logro: 'La lagartija solo comía saltamontes. Al ratón todavía le quedan las bellotas.',
    prueba: s => s.fuera === 'saltamontes',
  },
  {
    texto: 'Quita la hierba. Mira cuántos animales lo notan.',
    pista: 'Tócala en el modo «Quitar una especie».',
    logro: 'Las plantas son la base. Si faltan, el daño sube por toda la red.',
    prueba: s => s.fuera === 'hierba',
  },
  {
    texto: 'Quita un animal que haga que aumenten los conejos.',
    pista: '¿Quién se come a los conejos?',
    logro: 'Sin cazadores habría demasiados conejos, y acabarían con la hierba.',
    prueba: s => s.cambios.conejo === 'sube',
  },
];
