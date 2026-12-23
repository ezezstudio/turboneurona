export const MISIONES = [
  {
    texto: 'Coloca tres frases bien.',
    pista: 'Un hecho se puede comprobar, aunque no te guste.',
    logro: 'Ya sabes en qué fijarte.',
    prueba: s => s.bien >= 3,
  },
  {
    texto: 'Clasifica las diez frases.',
    pista: 'Busca palabras que valoran: bonito, aburrido, demasiado, debería…',
    logro: 'Los adjetivos que valoran suelen delatar una opinión.',
    prueba: s => s.bien === 10,
  },
  {
    texto: 'Encuentra las tres opiniones escondidas en la noticia.',
    pista: 'Pasa a «Una noticia» y toca las frases que no se podrían comprobar.',
    logro: 'Una noticia debería contar hechos. Si opina, hay que darse cuenta.',
    prueba: s => s.noticia === 3,
  },
  {
    texto: 'Encuentra las tres opiniones del anuncio.',
    pista: 'Pregúntate: ¿eso se puede medir?',
    logro: 'Los anuncios mezclan datos y opiniones para convencerte.',
    prueba: s => s.anuncio === 3,
  },
];
