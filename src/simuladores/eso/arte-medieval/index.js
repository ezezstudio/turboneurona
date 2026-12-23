import { rect, circ, camino, poli, serie, gira, segmento } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const S = '#e2d3b5',
  O = '#78350f',
  cielo = rect(0, 0, 960, 340, '#e0f2fe') + rect(0, 310, 960, 30, '#a3e635'),
  o = { trazo: O, g: 4 };
const ROM =
  cielo +
  rect(300, 130, 360, 180, S, o) +
  poli(
    [
      [290, 132],
      [480, 50],
      [670, 132],
    ],
    '#b45309',
    o,
  ) +
  rect(230, 60, 80, 250, S, o) +
  poli(
    [
      [222, 62],
      [270, 20],
      [318, 62],
    ],
    '#b45309',
    o,
  ) +
  camino('M430 310V240a50 50 0 0 1 100 0V310Z', O) +
  camino('M446 310V242a34 34 0 0 1 68 0V310Z', '#451a03') +
  [380, 580].map(x => camino(`M${x - 8} 220V192a8 8 0 0 1 16 0V220Z`, '#451a03')).join('') +
  camino('M262 130V104a8 8 0 0 1 16 0V130Z', '#451a03');
const GOT =
  cielo +
  rect(330, 90, 300, 220, S, o) +
  [330, 570]
    .map(
      x =>
        rect(x - 20, 60, 90, 250, S, o) +
        poli(
          [
            [x - 24, 62],
            [x + 25, -40],
            [x + 74, 62],
          ],
          '#94a3b8',
          o,
        ) +
        camino(`M${x + 10} 200V130q15 -34 30 0V200Z`, '#1d4ed8'),
    )
    .join('') +
  circ(480, 150, 42, '#7c3aed', o) +
  serie(8, i => gira(i * 45, 480, 150, segmento(480, 150, 480, 110, S, 4))) +
  camino('M440 310V250q40 -70 80 0V310Z', '#451a03', o) +
  [-1, 1]
    .map(k =>
      camino(`M${480 + k * 180} 130Q${480 + k * 250} 150 ${480 + k * 260} 220V310`, 'none', { trazo: O, g: 12 }),
    )
    .join('');
const REN =
  cielo +
  rect(260, 130, 440, 180, '#fef3c7', o) +
  poli(
    [
      [250, 132],
      [480, 70],
      [710, 132],
    ],
    '#fde68a',
    o,
  ) +
  camino('M400 78C400 0 560 0 560 78Z', '#dc2626', o) +
  rect(470, 0, 20, 18, '#fff', o) +
  serie(5, i => rect(290 + i * 88, 150, 22, 160, '#fff', { trazo: O, g: 2.5 })) +
  camino('M446 310V230a34 34 0 0 1 68 0V310Z', '#451a03') +
  [355, 600].map(x => rect(x - 18, 180, 36, 56, '#0ea5e9', { trazo: O, g: 3 })).join('');
const MUD =
  cielo +
  rect(380, 30, 200, 280, '#c2410c', o) +
  serie(3, i =>
    serie(3, j =>
      camino(`M${404 + j * 58} ${128 + i * 82}V${96 + i * 82}a18 20 0 1 1 36 0V${128 + i * 82}Z`, '#7c2d12'),
    ),
  ) +
  serie(6, i =>
    poli(
      [
        [390 + i * 32, 48],
        [406 + i * 32, 36],
        [422 + i * 32, 48],
        [406 + i * 32, 60],
      ],
      '#0f766e',
    ),
  );

export default {
  titulo: 'Del románico al Renacimiento',
  curso: '2.º',
  texto: 'Reconoce cada estilo por sus arcos, sus muros y su luz.',
  cursos: {
    2: [
      'El románico (siglos XI y XII) tiene muros gruesos, pocas ventanas y arcos de medio punto. El gótico (siglos XII a XV) usa el arco apuntado y los arbotantes, y abre grandes vidrieras.',
      'El mudéjar es propio de la península: formas cristianas y musulmanas hechas en ladrillo. El Renacimiento (siglos XV y XVI) vuelve a Grecia y Roma: columnas, cúpulas y proporción.',
    ],
    mas2: [
      [
        'Por qué el gótico es tan alto',
        'El arco apuntado empuja menos hacia los lados, y los arbotantes llevan ese empuje fuera. Así el muro deja de sujetar y puede ser de cristal.',
      ],
      [
        'La perspectiva',
        'En el siglo XV, Brunelleschi y Alberti explicaron cómo dibujar la profundidad con un punto de fuga.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.traza('M8 82V44a20 20 0 0 1 40 0V82Z', '#b45309');
    d.traza('M16 82V46a12 12 0 0 1 24 0V82Z', '#fef3c7');
    d.traza('M60 82V44q20-46 40 0V82Z', '#64748b');
    d.traza('M68 82V48q12-28 24 0V82Z', '#fef3c7');
    d.caja(112, 26, 40, 56, '#dc2626');
    d.traza('M121 82V52a11 12 0 1 1 22 0V82Z', '#fef3c7');
  }),
  taller: {
    pestana: 'Claves',
    retos: [
      {
        nombre: 'Reconoce la fachada',
        tipo: 'responde',
        alto: 340,
        ayuda: [
          ['Románico', 'arco redondo, muro grueso'],
          ['Gótico', 'arco en punta, rosetón'],
          ['Mudéjar', 'ladrillo y herradura'],
          ['Renacimiento', 'columnas, frontón y cúpula'],
        ],
        mision: [
          'Reconoce cuatro estilos por su fachada.',
          'Empieza siempre por los arcos.',
          'El arco es la mejor pista para no perderse.',
        ],
        preguntas: [
          {
            dibujo: ROM,
            p: '¿De qué estilo es?',
            ops: ['Románico', 'Gótico', 'Renacimiento'],
            explica: 'Muro macizo y ventanas como rendijas. Un ejemplo es San Martín de Frómista.',
          },
          {
            dibujo: GOT,
            p: '¿Y esta?',
            ops: ['Gótico', 'Románico', 'Mudéjar'],
            explica: 'Agujas, rosetón y arbotantes. Un ejemplo es la catedral de León.',
          },
          {
            dibujo: REN,
            p: '¿Y esta otra?',
            ops: ['Renacimiento', 'Gótico', 'Románico'],
            explica: 'Frontón, columnas y cúpula: la Antigüedad vuelve.',
          },
          {
            dibujo: MUD,
            p: '¿Y esta torre?',
            ops: ['Mudéjar', 'Renacimiento', 'Gótico'],
            explica: 'Ladrillo, arcos de herradura y cerámica. Las torres de Teruel son de este arte.',
          },
        ],
      },
      {
        nombre: 'Cada pieza en su sitio',
        tipo: 'clasifica',
        cajas: [
          ['r', 'Románico'],
          ['g', 'Gótico'],
          ['n', 'Renacimiento'],
        ],
        mision: [
          'Clasifica elementos y obras.',
          'Piensa en el grosor de los muros y en qué modelo se copia.',
          'Cada estilo resuelve el mismo problema, cubrir un espacio, de otra manera.',
        ],
        cosas: [
          ['Bóveda de cañón', 'r', 'es un arco redondo alargado.'],
          ['Vidrieras enormes', 'g', 'el muro ya no tiene que sujetar.'],
          ['Arbotante', 'g', 'lleva el empuje fuera.'],
          ['David de Miguel Ángel', 'n', 'el cuerpo humano, como en Grecia.'],
          ['Camino de Santiago', 'r', 'este arte se extendió con los peregrinos.'],
          ['Bóveda de crucería', 'g', 'dos arcos apuntados que se cruzan.'],
          ['La Gioconda', 'n', 'Leonardo la pintó a partir de 1503.'],
          ['Pantocrátor de Taüll', 'r', 'figura de frente, sin profundidad.'],
          ['Cúpula de Florencia', 'n', 'es de Brunelleschi.'],
        ],
      },
      {
        nombre: 'Ordena los edificios',
        tipo: 'ordena',
        mision: [
          'Ordena seis edificios de España por su fecha.',
          'Románico, gótico, Renacimiento.',
          'Las catedrales tardaban siglos: a veces mezclan estilos.',
        ],
        cosas: [
          ['Santa María del Naranco', 'Siglo IX, prerrománico asturiano.'],
          ['San Isidoro de León', 'Siglos XI y XII, románico.'],
          ['Catedral de Burgos', 'Empezada en 1221, gótica.'],
          ['Torre del Salvador, en Teruel', 'Siglo XIV, mudéjar.'],
          ['Fachada de la Universidad de Salamanca', 'Hacia 1529, plateresca.'],
          ['Monasterio de El Escorial', 'De 1563 a 1584, renacentista.'],
        ],
      },
    ],
  },
};
