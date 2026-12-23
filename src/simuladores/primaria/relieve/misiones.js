export const MISIONES = [
  {
    texto: 'Levanta una montaña de más de 500 metros.',
    pista: 'Elige «Subir» y pulsa varias veces en el mismo sitio del mapa.',
    logro: 'Cada línea une puntos que están a la misma altura.',
    prueba: s => s.tocado && s.max > 500,
  },
  {
    texto: 'Pasa la línea del corte por la cima.',
    pista: 'Mueve «Dónde cortamos» hasta que el perfil sea lo más alto posible.',
    logro: 'El perfil es lo que verías si cortaras la montaña con un cuchillo.',
    prueba: s => s.max > 200 && s.corte > s.max - 25,
  },
  {
    texto: 'Mira el ejemplo «Pared y cuesta». ¿En qué lado están más juntas las curvas?',
    pista: 'Compara el mapa con el perfil de debajo.',
    logro: 'Donde las curvas están muy juntas, la cuesta es muy empinada.',
    prueba: s => s.ejemplo === 'pared',
  },
  {
    texto: 'Haz un valle entre dos montañas.',
    pista: 'Levanta dos montañas y deja un hueco en medio, por donde pasa el corte.',
    logro: 'En un valle, las curvas forman dos grupos separados.',
    prueba: s => s.tocado && s.cimas >= 2,
  },
  {
    texto: 'Allana todo el terreno.',
    pista: 'Hay un botón.',
    logro: 'Sin desnivel no hay curvas: es una llanura.',
    prueba: s => s.max < 100,
  },
];
