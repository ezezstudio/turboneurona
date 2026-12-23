import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Estilos artísticos',
  curso: '2.º',
  texto: 'Reconoce cada estilo por lo que se ve.',
  cursos: {
    2: [
      'Para reconocer un estilo no hace falta saber el título: basta con mirar bien. En arquitectura, fíjate en la planta, los soportes, los arcos y la cubierta. En pintura, en la luz, el color, la línea, el espacio y la pincelada. En escultura, en el material, la postura y la expresión.',
      'Después se relaciona con su contexto: quién la encargó, para qué y qué ideas había en su época.',
      'Los estilos no cambian un día concreto ni son iguales en todas partes. En España, el gótico y el mudéjar conviven durante siglos.',
    ],
    mas2: [
      ['Un buen comentario', 'Identificación, análisis formal, significado y contexto. En ese orden.'],
      [
        'Mujeres artistas',
        'Sofonisba Anguissola, Artemisia Gentileschi, Luisa Roldán, Berthe Morisot, María Blanchard o Maruja Mallo faltaban en los libros. No porque no pintaran.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Arquitectura',
        tipo: 'clasifica',
        pide: '¿De qué estilo es lo que se describe?',
        cajas: [
          ['ro', 'Románico'],
          ['go', 'Gótico'],
          ['re', 'Renacimiento'],
          ['ba', 'Barroco'],
          ['mo', 'Modernismo'],
        ],
        cosas: [
          [
            'Muros gruesos, pocas ventanas, arcos de medio punto y bóveda de cañón',
            'ro',
            'Como San Martín de Frómista.',
          ],
          ['Arcos apuntados, bóveda de crucería, arbotantes y grandes vidrieras', 'go', 'Como la catedral de León.'],
          [
            'Proporciones clásicas, frontones y cúpula sobre pilares, todo medido',
            're',
            'Como la basílica de El Escorial, en su versión más sobria.',
          ],
          ['Fachada que se curva, columnas retorcidas y mucho adorno', 'ba', 'Como el Obradoiro, de Santiago.'],
          [
            'Líneas que imitan plantas, hierro, cerámica de colores y paredes onduladas',
            'mo',
            'Como la Casa Batlló, de Gaudí.',
          ],
          [
            'Planta de peregrinación con girola, capiteles historiados',
            'ro',
            'Como la catedral de Santiago por dentro.',
          ],
          ['Verticalidad, pináculos y un rosetón enorme', 'go', 'La luz es símbolo de Dios.'],
          [
            'Patio cuadrado, con arcos de medio punto sobre columnas finas y medallones',
            're',
            'Como el de muchos colegios de Salamanca.',
          ],
        ],
        mision: [
          'Clasifica las ocho descripciones.',
          'Empieza por los arcos y por la luz.',
          'La técnica explica el aspecto: los arbotantes permitieron abrir los muros.',
        ],
      },
      {
        nombre: 'Pintura',
        tipo: 'clasifica',
        cajas: [
          ['ba', 'Barroco'],
          ['ne', 'Neoclasicismo'],
          ['ro', 'Romanticismo'],
          ['im', 'Impresionismo'],
          ['cu', 'Cubismo'],
          ['su', 'Surrealismo'],
        ],
        cosas: [
          [
            'Fondo negro y un foco de luz que cae de lado sobre un rostro corriente',
            'ba',
            'Es el tenebrismo de Caravaggio y del primer Ribera.',
          ],
          ['Héroes romanos, dibujo muy limpio y composición como en un relieve', 'ne', 'Como David.'],
          [
            'Una tormenta, un naufragio, un cielo enorme y una persona diminuta',
            'ro',
            'La naturaleza y el sentimiento, por encima de la razón.',
          ],
          [
            'Pinceladas sueltas de color puro; la misma catedral a distintas horas',
            'im',
            'Es Monet: pinta la luz, no el edificio.',
          ],
          ['Una guitarra vista a la vez de frente, de lado y desde arriba', 'cu', 'Picasso, Braque y Juan Gris.'],
          ['Relojes blandos en un paisaje desierto', 'su', 'Dalí: los sueños y el inconsciente.'],
          [
            'Un espejo al fondo, aire entre las figuras y pincelada que se deshace de cerca',
            'ba',
            'Velázquez, en «Las meninas».',
          ],
          [
            'Bailarinas captadas como en una fotografía, con el encuadre cortado',
            'im',
            'Es Degas, que se fijaba en la fotografía y en la estampa japonesa.',
          ],
        ],
        mision: [
          'Clasifica las ocho descripciones.',
          'Fíjate en la luz y en cómo es la pincelada.',
          'Has reconocido el estilo sin ver el cuadro: eso es analizar.',
        ],
      },
      {
        nombre: 'Los siglos',
        tipo: 'ordena',
        cosas: [
          ['Románico', 'Siglos XI y XII'],
          ['Gótico', 'Siglos XII a XV'],
          ['Renacimiento', 'Siglos XV y XVI'],
          ['Barroco', 'Siglo XVII y parte del XVIII'],
          ['Neoclasicismo', 'Segunda mitad del XVIII'],
          ['Romanticismo', 'Primera mitad del XIX'],
          ['Realismo', 'Desde 1848'],
          ['Impresionismo', 'Desde 1874'],
          ['Cubismo', 'Desde 1907'],
          ['Expresionismo abstracto', 'Desde los años cuarenta del siglo XX'],
        ],
        mision: [
          'Ordena los diez estilos.',
          'Muchos nacen para llevar la contraria al anterior.',
          'Desde el siglo XIX, los cambios se aceleran.',
        ],
      },
      {
        nombre: 'Obra y autoría',
        tipo: 'clasifica',
        pide: '¿Quién hizo cada obra?',
        cajas: [
          ['be', 'Bernini'],
          ['go', 'Goya'],
          ['ge', 'Artemisia Gentileschi'],
          ['pi', 'Picasso'],
          ['ro', 'Rodin'],
        ],
        cosas: [
          ['«Judit decapitando a Holofernes», con toda su crudeza', 'ge', 'Barroco italiano, hacia 1613-1620.'],
          ['«El tres de mayo en Madrid»', 'go', 'Lo pintó en 1814.'],
          ['«Éxtasis de santa Teresa»', 'be', 'Mármol, luz y teatro a la vez.'],
          ['«Guernica»', 'pi', 'Para el pabellón español de París, en 1937.'],
          ['«El pensador»', 'ro', 'Nació como parte de «La puerta del infierno».'],
          ['Las pinturas negras', 'go', 'Las hizo en las paredes de su casa.'],
          ['«Apolo y Dafne»', 'be', 'El momento justo en que ella se convierte en árbol.'],
          ['«Las señoritas de Avignon»', 'pi', 'De 1907: el arranque del cubismo.'],
        ],
        mision: [
          'Relaciona las ocho obras.',
          'Una de estas personas es escultora y arquitecta a la vez; otra pinta la guerra dos veces.',
          'De la obra al autor, y del autor a su tiempo.',
        ],
      },
    ],
  },
  dibujo: lamina('#fae8ff', d => {
    d.figura(
      [
        [14, 82],
        [14, 50],
        [24, 36],
        [34, 50],
        [34, 82],
      ],
      '#78716c',
    );
    d.figura(
      [
        [52, 82],
        [52, 44],
        [68, 14],
        [84, 44],
        [84, 82],
      ],
      '#475569',
    );
    d.circulo(68, 48, 8, '#38bdf8');
    d.caja(104, 46, 44, 36, '#d6d3d1');
    d.circulo(126, 46, 17, '#0284c7');
    d.caja(102, 46, 48, 6, '#a8a29e');
  }),
};
