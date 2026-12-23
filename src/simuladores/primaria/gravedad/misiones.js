export const MISIONES = [
  {
    texto: 'Salta en la Luna.',
    pista: 'Elige la Luna y pulsa «Saltar».',
    logro: 'Con el mismo impulso subes 6 veces más que en la Tierra.',
    prueba: s => s.saltos.includes('luna'),
  },
  {
    texto: 'Busca el mundo en el que menos se sube al saltar.',
    pista: 'Es el planeta más grande.',
    logro: 'Júpiter tira de ti dos veces y media más que la Tierra.',
    prueba: s => s.saltos.includes('jupiter'),
  },
  {
    texto: 'Suelta la pelota en dos mundos y compara cuánto tarda en caer.',
    pista: 'Pulsa «Soltar una pelota» en un mundo, cambia y repite.',
    logro: 'Cuanta más gravedad, antes llega al suelo.',
    prueba: s => s.caidas.length >= 2,
  },
  {
    texto: '¿En qué mundo una báscula marcaría 13 kg con alguien de 35 kg?',
    pista: 'Pon 35 kg y mira qué marca la báscula en cada mundo.',
    logro: 'En Marte. Tu masa no cambia: lo que cambia es la fuerza con la que te atrae el planeta.',
    prueba: s => s.id === 'marte' && s.masa === 35,
  },
  {
    texto: 'En la Luna, suelta a la vez un martillo y una pluma.',
    pista: 'Es el botón de abajo. Mira cuál llega antes.',
    logro: 'Llegan a la vez, porque en la Luna no hay aire. Lo comprobó un astronauta en 1971.',
    prueba: s => s.pluma.includes('luna'),
  },
];
