export const MISIONES = [
  {
    texto: 'Encuentra dos pistas en el primer texto.',
    pista: 'Toca lo que te diga qué clase de texto es: el titular, la fecha, quién lo cuenta…',
    logro: 'Cada tipo de texto deja sus huellas.',
    prueba: s => s.k === 0 && s.pistas >= 2,
  },
  {
    texto: 'Resuelve el caso 1.',
    pista: 'Tiene titular, lugar y fecha.',
    logro: 'Es una noticia: informa de algo que ha pasado.',
    prueba: s => s.resueltos.includes(0),
  },
  {
    texto: 'Encuentra todas las pistas del anuncio.',
    pista: 'Es el caso 4. Fíjate en cómo intenta convencerte.',
    logro: 'Un eslogan, una exageración y una oferta con prisa.',
    prueba: s => s.k === 3 && s.pistas === s.total,
  },
  {
    texto: 'Resuelve tres casos sin equivocarte de tipo.',
    pista: 'Busca las pistas antes de contestar.',
    logro: 'Buen trabajo, detective.',
    prueba: s => s.limpios >= 3,
  },
  {
    texto: 'Resuelve los seis casos.',
    pista: 'Los números de arriba te dicen cuáles faltan.',
    logro: 'Reconoces los textos por su intención y por su forma.',
    prueba: s => s.resueltos.length === 6,
  },
];
