export const MISIONES = [
  {
    texto: 'Ve al punto donde se cruzan el ecuador y el meridiano de Greenwich.',
    pista: 'Los dos son la línea 0.',
    logro: 'Está en el mar, frente a África. Es el punto 0°, 0°.',
    prueba: s => s.lat === 0 && s.lon === 0,
  },
  {
    texto: 'Encuentra el primer tesoro: cava en 30° norte y 30° este.',
    pista: 'Norte es hacia arriba y este, hacia la derecha.',
    logro: 'Es Egipto, donde están las pirámides.',
    prueba: s => s.hallados.includes('egipto'),
  },
  {
    texto: 'Encuentra el tesoro del hemisferio sur que está en 25° sur y 130° este.',
    pista: 'Sur es por debajo del ecuador.',
    logro: 'Has llegado al centro de Australia, cerca de la roca Uluru.',
    prueba: s => s.hallados.includes('australia'),
  },
  {
    texto: 'Halla el tesoro que está en 15° sur y 70° oeste.',
    pista: 'Oeste es a la izquierda del meridiano 0.',
    logro: 'Es la cordillera de los Andes, cerca del lago Titicaca.',
    prueba: s => s.hallados.includes('andes'),
  },
  {
    texto: 'Desentierra los seis tesoros.',
    pista: 'Lee las pistas de la primera pestaña.',
    logro: 'Ya puedes encontrar cualquier sitio del mundo con dos números.',
    prueba: s => s.hallados.length === 6,
  },
];
