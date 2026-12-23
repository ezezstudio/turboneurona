export const MISIONES = [
  {
    texto: 'Toca el planeta que está más cerca del Sol.',
    pista: 'En la vista Órbitas, busca el camino más pequeño.',
    logro: 'Mercurio es el primero empezando por el Sol.',
    deTocar: true,
    prueba: e => e.tocado === 'mercurio',
  },
  {
    texto: '¿Qué planeta es el más grande? Tócalo.',
    pista: 'Pulsa «Tamaños reales» y compáralos.',
    logro: 'En Júpiter cabrían más de mil Tierras.',
    deTocar: true,
    prueba: e => e.tocado === 'jupiter',
  },
  {
    texto: '¿Cuál es el planeta más caliente? Cuidado, tiene truco.',
    pista: 'Mira la temperatura en la pestaña «Planeta» de cada uno. No es el más cercano al Sol.',
    logro: 'En Venus hace más calor que dentro de un horno.',
    deTocar: true,
    prueba: e => e.tocado === 'venus',
  },
  {
    texto: 'Busca el planeta que tarda más en dar una vuelta al Sol.',
    pista: 'Cuanto más lejos del Sol, más largo es el camino y más despacio va el planeta.',
    logro: 'Neptuno tarda unos 164 años. ¡Más de lo que vive una persona!',
    deTocar: true,
    prueba: e => e.tocado === 'neptuno',
  },
  {
    texto: 'Hay un planeta que gira tumbado. ¿Cuál es?',
    pista: 'Es de color azul claro y está muy lejos.',
    logro: 'Urano rueda por su órbita como una pelota.',
    deTocar: true,
    prueba: e => e.tocado === 'urano',
  },
  {
    texto:
      'Pon las distancias reales y acércate con la lupa hasta que los cuatro planetas pequeños se vean bien separados.',
    pista: 'Pulsa «Distancias reales» y mueve la lupa hacia la derecha.',
    logro: 'Mercurio, Venus, la Tierra y Marte están muy juntos. Los otros cuatro están lejísimos.',
    prueba: e => e.vista === 'distancias' && e.uaVisibles < 2.2,
  },
];
