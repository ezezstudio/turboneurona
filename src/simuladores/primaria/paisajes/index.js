import { elipse, linea, poli, rect, texto } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const AGUA = '#0284c7';
const monte = ([x, y]) =>
  poli(
    [
      [x - 34, y + 22],
      [x, y - 34],
      [x + 34, y + 22],
    ],
    '#a8a29e',
  ) +
  poli(
    [
      [x - 12, y - 14],
      [x, y - 34],
      [x + 12, y - 14],
    ],
    '#fff',
  );
/* Una región inventada: montañas al oeste, llanura en el centro y mar al este */
const MAPA =
  rect(0, 0, 960, 480, '#bae6fd') +
  poli(
    [
      [0, 0],
      [770, 0],
      [745, 70],
      [790, 130],
      [750, 200],
      [775, 270],
      [720, 330],
      [745, 400],
      [700, 480],
      [0, 480],
    ],
    '#fde68a',
  ) +
  poli(
    [
      [0, 0],
      [300, 0],
      [250, 120],
      [270, 240],
      [210, 340],
      [230, 480],
      [0, 480],
    ],
    '#d9f99d',
  ) +
  linea(
    [
      [185, 170],
      [290, 200],
      [400, 180],
      [520, 235],
      [640, 240],
      [775, 270],
    ],
    AGUA,
    9,
  ) +
  linea(
    [
      [170, 380],
      [290, 360],
      [390, 300],
      [520, 235],
    ],
    AGUA,
    6,
  ) +
  elipse(400, 80, 58, 28, AGUA) +
  [
    [70, 90],
    [150, 60],
    [120, 160],
    [60, 240],
    [140, 280],
    [90, 370],
  ]
    .map(monte)
    .join('') +
  texto('N', 915, 62, 26) +
  poli(
    [
      [905, 38],
      [915, 14],
      [925, 38],
    ],
    '#1e293b',
  ) +
  texto('Mar', 880, 380, 26, '#075985');
const NOTA = 'La región es inventada. El norte está arriba.';

export default {
  titulo: 'Montañas, ríos y ciudades',
  curso: '3.º y 4.º',
  texto: 'Lee el mapa de una región y descubre por qué cada cosa está donde está.',
  cursos: {
    3: [
      'Un territorio tiene montañas, llanuras, ríos y, a veces, costa. En un mapa, los ríos se pintan de azul y el norte suele estar arriba.',
      'Los pueblos y las ciudades suelen estar cerca del agua y en terreno llano, porque allí es más fácil vivir y cultivar.',
    ],
    4: [
      'Un río nace en una zona alta y baja hasta el mar, hasta un lago o hasta otro río. El que llega a otro río es su afluente.',
      'El relieve influye en lo que hace la gente: ganado y bosques en la montaña, cultivos en la llanura, pesca y puertos en la costa.',
    ],
    mas4: [
      [
        'La capital',
        'Es la ciudad donde está el gobierno. No siempre es la más grande: la capital de Brasil es Brasilia, y la ciudad más poblada, São Paulo.',
      ],
      [
        'Mira tu región',
        'Busca en un mapa dónde vives. ¿Qué río tienes más cerca? ¿Hacia dónde está la montaña más alta?',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.figura(
      [
        [18, 72],
        [52, 26],
        [70, 48],
        [92, 18],
        [140, 72],
      ],
      '#a8a29e',
    );
    d.figura(
      [
        [84, 29],
        [92, 18],
        [102, 29],
      ],
      '#fff',
    );
    d.linea(
      [
        [92, 40],
        [84, 54],
        [96, 66],
        [90, 84],
      ],
      '#0284c7',
      5,
    );
    d.circulo(118, 74, 6, '#dc2626');
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'Ciudades',
        tipo: 'senala',
        dibujo: MAPA,
        texto: NOTA,
        ayuda: [
          ['Capital', 'donde se juntan los dos ríos'],
          ['Puerto', 'en la costa, junto a la desembocadura'],
          ['Pueblo de montaña', 'al oeste, entre picos'],
          ['Pueblo del lago', 'al norte'],
          ['Ciudad del sur', 'lejos de los ríos'],
        ],
        puntos: [
          ['Capital', 520, 235, 'dos ríos le dan agua y caminos.'],
          ['Puerto', 735, 262, 'los barcos entran por la desembocadura.'],
          ['Pueblo de montaña', 200, 235, 'es pequeño: hay poco terreno llano.'],
          ['Pueblo del lago', 470, 90, 'vive de la pesca y de las visitas.'],
          ['Ciudad del sur', 520, 425, 'necesita traer el agua de lejos.'],
        ],
        mision: [
          'Sitúa las cinco poblaciones.',
          'Las pistas dicen si están al norte, al sur, al este o al oeste.',
          'Casi todas las poblaciones buscan el agua y el terreno llano.',
        ],
      },
      {
        nombre: 'Montes y ríos',
        tipo: 'senala',
        dibujo: MAPA,
        texto: NOTA,
        ayuda: [
          ['Río principal', 'el más ancho: llega al mar'],
          ['Afluente', 'llega a otro río'],
          ['Desembocadura', 'donde el río acaba en el mar'],
          ['Lago', 'agua rodeada de tierra'],
        ],
        puntos: [
          ['Cordillera', 120, 160, 'es un grupo de montañas seguidas.'],
          ['Lago', 400, 80, 'es agua rodeada de tierra.'],
          ['Río principal', 640, 240, 'recoge el agua de los demás y llega al mar.'],
          ['Afluente', 300, 355, 'lleva su agua a otro río.'],
          ['Desembocadura', 770, 268, 'es donde el río llega al mar.'],
        ],
        mision: [
          'Encuentra la cordillera, el lago y las partes del río.',
          'Sigue cada línea azul desde la montaña hasta el mar.',
          'Los ríos bajan de la montaña y se van juntando.',
        ],
      },
      {
        nombre: 'Montaña, llano o costa',
        tipo: 'clasifica',
        cajas: [
          ['m', 'Montaña'],
          ['l', 'Llanura'],
          ['c', 'Costa'],
        ],
        mision: [
          'Pon cada cosa en su paisaje.',
          'Piensa en qué hay en cada sitio y a qué se dedica la gente.',
          'En una misma región puede haber paisajes muy distintos.',
        ],
        cosas: [
          ['Pista de esquí', 'm', 'hacen falta altura y nieve.'],
          ['Campos de trigo muy grandes', 'l', 'las máquinas trabajan mejor en terreno llano.'],
          ['Faro', 'c', 'avisa a los barcos de dónde está la tierra.'],
          ['Nacimiento de un río', 'm', 'el agua baja desde lo alto.'],
          ['Puerto pesquero', 'c', 'los barcos salen al mar.'],
          ['Carreteras muy rectas', 'l', 'no hay montes que rodear.'],
          ['Pueblo con calles en cuesta', 'm', 'se adapta a la ladera.'],
        ],
      },
      {
        nombre: '¿Por qué está ahí?',
        tipo: 'responde',
        texto: NOTA,
        mision: [
          'Contesta cuatro preguntas sobre el territorio.',
          'Piensa en el agua, en la altura y en los caminos.',
          'Ya sabes explicar un mapa, no solo leerlo.',
        ],
        preguntas: [
          {
            dibujo: MAPA,
            p: '¿Hacia dónde va el agua del río principal?',
            ops: ['Del oeste al este', 'Del este al oeste', 'Del sur al norte'],
            explica: 'Nace en las montañas del oeste y baja hasta el mar, que está al este.',
          },
          {
            dibujo: MAPA,
            p: '¿Por qué muchas ciudades crecen junto a un río?',
            ops: ['Dan agua, comida y transporte', 'Porque hace más frío', 'Porque no hay mosquitos'],
            explica: 'Es así desde hace miles de años: París, Sevilla o Buenos Aires están junto a un río.',
          },
          {
            dibujo: MAPA,
            p: '¿Dónde pondrías un gran campo de cultivo?',
            ops: ['En la llanura, cerca del río', 'En un pico', 'Dentro del lago'],
            explica: 'El terreno es llano y el río sirve para regar.',
          },
          {
            dibujo: MAPA,
            p: 'Una carretera tiene que cruzar la cordillera. ¿Por dónde pasa mejor?',
            ops: ['Por la parte más baja entre dos montañas', 'Por el pico más alto', 'Da igual'],
            explica: 'Ese paso bajo se llama puerto de montaña, paso o abra.',
          },
        ],
      },
    ],
  },
};
