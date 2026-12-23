export const MISIONES = [
  {
    texto: 'Lee los versos de Machado. ¿Cuántas sílabas tiene cada uno?',
    pista: 'Pulsa «Machado» y mira los números de la derecha.',
    logro: 'Ocho. El octosílabo es el verso más popular en español.',
    prueba: s => s.machado,
  },
  {
    texto: 'Escribe dos versos que rimen en consonante.',
    pista: 'Pulsa «En blanco». Desde la última vocal fuerte tiene que sonar todo igual: gato y zapato.',
    logro: 'Rima consonante: coinciden vocales y consonantes.',
    prueba: s => s.propio && s.rimas.includes('consonante'),
  },
  {
    texto: 'Escribe dos versos que rimen solo en asonante.',
    pista: 'Solo tienen que coincidir las vocales: casa y mañana.',
    logro: 'Rima asonante: coinciden las vocales desde la última tónica.',
    prueba: s => s.propio && s.rimas.includes('asonante'),
  },
  {
    texto: 'Escribe un verso con una sinalefa.',
    pista: 'Una palabra que acabe en vocal y otra que empiece por vocal: «la una».',
    logro: 'Al decirlas seguidas, las dos sílabas suenan como una.',
    prueba: s => s.propio && s.sinalefa,
  },
  {
    texto: 'Escribe cuatro versos de ocho sílabas.',
    pista: 'Mira el contador mientras escribes y cambia palabras por otras más cortas o más largas.',
    logro: '¡Tienes una estrofa de octosílabos!',
    prueba: s => s.propio && s.n.length === 4 && s.n.every(n => n === 8),
  },
];
