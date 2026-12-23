import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La música en la historia',
  curso: '1.º y 2.º',
  texto: 'Ordena estilos, formas y compositores.',
  cursos: {
    1: [
      'De cada época interesa qué suena (textura, instrumentos, forma), para quién y dónde: la iglesia, la corte, el teatro, la sala de conciertos o el disco.',
      'Edad Media: canto gregoriano y primeras polifonías. Renacimiento: voces iguales que se imitan. Barroco: bajo continuo, contrastes, ópera. Clasicismo: claridad, forma sonata, sinfonía.',
      'Romanticismo: expresión, piano, orquesta grande, nacionalismos. Siglo XX: se rompe la tonalidad y aparecen el jazz, el rock y la electrónica.',
    ],
    2: [
      'Las formas cuentan mucho: la fuga imita un tema en todas las voces; la sonata enfrenta dos temas, los desarrolla y los reconcilia; el lied une poema y piano; el poema sinfónico cuenta una historia sin palabras.',
      'En España: las Cantigas de Alfonso X, Tomás Luis de Victoria, Antonio de Literes, la zarzuela, Albéniz, Granados y Falla.',
      'El siglo XX avanza por muchas vías a la vez: impresionismo, atonalidad y dodecafonismo, neoclasicismo, música concreta, minimalismo.',
    ],
    mas1: [
      [
        'Compositoras',
        'Hildegarda de Bingen, Francesca Caccini, Barbara Strozzi, Clara Schumann, Fanny Mendelssohn, Lili Boulanger.',
      ],
    ],
    mas2: [
      [
        'El estreno más ruidoso',
        '«La consagración de la primavera», de Stravinski, provocó un escándalo en París en 1913.',
      ],
      ['El silencio', 'En «4′33″», de John Cage (1952), el intérprete no toca. La música es lo que se oye en la sala.'],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Compositores en orden',
        tipo: 'ordena',
        cosas: [
          ['Hildegarda de Bingen', '1098-1179'],
          ['Tomás Luis de Victoria', 'Hacia 1548-1611'],
          ['Claudio Monteverdi', '1567-1643'],
          ['Johann Sebastian Bach', '1685-1750'],
          ['Wolfgang Amadeus Mozart', '1756-1791'],
          ['Ludwig van Beethoven', '1770-1827'],
          ['Clara Schumann', '1819-1896'],
          ['Claude Debussy', '1862-1918'],
          ['Ígor Stravinski', '1882-1971'],
          ['John Cage', '1912-1992'],
        ],
        mision: [
          'Ordena a los diez.',
          'Beethoven empieza en el Clasicismo y abre el Romanticismo.',
          'Ocho siglos, del monasterio al silencio.',
        ],
      },
      {
        nombre: '¿Qué época suena?',
        tipo: 'clasifica',
        cajas: [
          ['me', 'Edad Media'],
          ['re', 'Renacimiento'],
          ['ba', 'Barroco'],
          ['cl', 'Clasicismo'],
          ['ro', 'Romanticismo'],
          ['xx', 'Siglo XX'],
        ],
        cosas: [
          ['Una sola melodía en latín, sin instrumentos ni compás fijo', 'me', 'Canto gregoriano.'],
          ['Cuatro voces iguales que se imitan, sin instrumentos', 're', 'Polifonía de Victoria o Palestrina.'],
          ['Un clave y un violonchelo tocan sin parar por debajo de un violín solista', 'ba', 'Es el bajo continuo.'],
          ['Frases de ocho compases, claras y equilibradas, con cuerda, oboes y trompas', 'cl', 'Haydn, Mozart.'],
          ['Un piano solo, con mucho pedal y cambios de ritmo muy libres', 'ro', 'Un nocturno de Chopin.'],
          ['Una serie de doce notas que no se repiten', 'xx', 'El dodecafonismo de Schönberg.'],
          [
            'Una orquesta de cien músicos cuenta la historia de un río',
            'ro',
            '«El Moldava», de Smetana: nacionalismo.',
          ],
          ['Patrones muy cortos que se repiten y cambian poco a poco', 'xx', 'Minimalismo: Steve Reich, Philip Glass.'],
          [
            'Un castrato canta un aria y, al repetirla, la llena de adornos',
            'ba',
            'El aria da capo de la ópera seria.',
          ],
        ],
        mision: [
          'Clasifica las nueve descripciones.',
          'Cuenta voces e instrumentos: suelen aumentar con los siglos.',
          'Así se trabaja una audición: primero describir, después situar.',
        ],
      },
      {
        nombre: 'Formas',
        tipo: 'clasifica',
        pide: '¿Qué forma o género es?',
        cajas: [
          ['fu', 'Fuga'],
          ['so', 'Sonata'],
          ['li', 'Lied'],
          ['op', 'Ópera'],
          ['za', 'Zarzuela'],
        ],
        cosas: [
          ['Un tema entra en una voz y las demás lo van imitando', 'fu', 'Bach las llevó a su cumbre.'],
          ['Exposición, desarrollo y reexposición', 'so', 'Dos temas que se enfrentan y se reconcilian.'],
          ['Un poema alemán con piano, de tres minutos', 'li', 'Schubert escribió más de seiscientos.'],
          ['Teatro cantado de principio a fin', 'op', 'Nació en Florencia hacia 1600.'],
          ['Teatro español que alterna canto y diálogo hablado', 'za', '«La verbena de la Paloma», de Tomás Bretón.'],
          ['Obertura, recitativo y aria', 'op', 'El recitativo cuenta; el aria se para a sentir.'],
          ['El piano imita una rueca que gira mientras una joven canta', 'li', '«Margarita en la rueca», de Schubert.'],
        ],
        mision: [
          'Clasifica las siete descripciones.',
          '¿Se representa, se canta en un salón o es solo instrumental?',
          'La forma es el plano del edificio.',
        ],
      },
      {
        nombre: 'Relaciona',
        tipo: 'responde',
        preguntas: [
          {
            p: '¿Qué cambió con la «Novena» de Beethoven?',
            ops: ['Metió voces en una sinfonía', 'Fue la primera sinfonía', 'Usó instrumentos electrónicos'],
            explica: 'Se estrenó en 1824. Su himno es hoy el de la Unión Europea.',
          },
          {
            p: '¿Qué música popular está detrás de «El amor brujo», de Falla?',
            ops: ['El flamenco', 'La sardana', 'El vals'],
            explica: 'El nacionalismo buscaba en el folclore un lenguaje propio.',
          },
          {
            p: '¿De dónde nace el jazz?',
            ops: [
              'De la música de la población afroamericana de Nueva Orleans',
              'De la ópera italiana',
              'De la música de cámara vienesa',
            ],
            explica: 'Une blues, ragtime y bandas de viento, hacia 1900.',
          },
          {
            p: '¿Qué hacían las obras de «música concreta»?',
            ops: [
              'Montaban sonidos reales grabados: trenes, puertas, voces',
              'Usaban solo instrumentos de piedra',
              'Imitaban a Bach',
            ],
            explica: 'Pierre Schaeffer, en 1948. Es la abuela del sampler.',
          },
        ],
        mision: [
          'Contesta a las cuatro sin fallos pendientes.',
          'Cada novedad responde a una técnica, un público o una idea.',
          'La música también cuenta la historia de quienes la escuchaban.',
        ],
      },
    ],
  },
  dibujo: lamina('#fff7ed', d => {
    for (let i = 0; i < 5; i++) d.segmento(10, 26 + i * 10, 150, 26 + i * 10, '#78716c', 1.5);
    [
      [34, 56],
      [60, 46],
      [86, 51],
      [112, 36],
      [136, 41],
    ].forEach(([x, y]) => {
      d.circulo(x, y, 6, '#7c2d12');
      d.segmento(x + 5.5, y, x + 5.5, y - 26, '#7c2d12', 2);
    });
  }),
};
