import { lamina } from '../../../motor/dibujo.js';
import { AZUL, TINTA, camino, circ, elipse, poli, rect, segmento, serie } from '../../../motor/trazos.js';

const SITIOS = {
  m: ['Montaña', 'El terreno es alto y con mucha cuesta.', 'Pino'],
  l: ['Llanura', 'El terreno es plano. Se ve muy lejos.', 'Encina'],
  c: ['Costa', 'Es donde la tierra se junta con el mar.', 'Palmera'],
};
const sol = circ(880, 70, 40, '#facc15');
const FONDO = {
  m:
    rect(0, 0, 960, 480, '#bae6fd') +
    sol +
    poli(
      [
        [60, 330],
        [260, 60],
        [470, 330],
      ],
      '#64748b',
    ) +
    poli(
      [
        [260, 60],
        [212, 125],
        [250, 112],
        [272, 134],
        [306, 119],
      ],
      '#fff',
    ) +
    poli(
      [
        [340, 330],
        [600, 100],
        [860, 330],
      ],
      '#475569',
    ) +
    poli(
      [
        [600, 100],
        [548, 146],
        [592, 138],
        [620, 158],
        [652, 146],
      ],
      '#fff',
    ) +
    camino('M0 320Q240 260 480 310Q720 350 960 300V480H0Z', '#4ade80'),
  l:
    rect(0, 0, 960, 480, '#bae6fd') +
    sol +
    camino('M0 300Q480 286 960 300V480H0Z', '#bef264') +
    camino('M0 340Q480 330 960 346V372Q480 352 0 366Z', '#fde047') +
    camino('M520 480Q560 400 480 360Q430 330 500 296H516Q450 330 510 360Q610 400 600 480Z', '#38bdf8'),
  c:
    rect(0, 0, 960, 480, '#bae6fd') +
    sol +
    rect(0, 230, 960, 250, '#0ea5e9') +
    serie(5, i =>
      camino(`M${520 + i * 90} ${270 + (i % 2) * 26}q12 -10 24 0t24 0`, 'none', { trazo: '#e0f2fe', g: 4 }),
    ) +
    camino('M0 250Q240 250 420 330Q600 400 700 480H0Z', '#fde68a') +
    camino('M0 250Q160 240 260 290Q120 300 0 340Z', '#86efac'),
};
/* Dónde se pone cada cosa: [x, y del suelo] */
const ARBOLES = [
  [70, 400],
  [190, 440],
  [330, 395],
  [120, 470],
  [270, 465],
  [400, 455],
  [30, 445],
  [230, 390],
];
const CASAS = [
  [150, 380],
  [300, 425],
  [60, 430],
  [390, 400],
  [220, 470],
  [450, 465],
];
const arbol = (q, x, y) =>
  q === 'm'
    ? rect(x - 5, y - 18, 10, 18, '#78350f') +
      poli(
        [
          [x - 30, y - 16],
          [x, y - 66],
          [x + 30, y - 16],
        ],
        '#15803d',
      ) +
      poli(
        [
          [x - 24, y - 44],
          [x, y - 88],
          [x + 24, y - 44],
        ],
        '#166534',
      )
    : q === 'l'
      ? rect(x - 5, y - 32, 10, 32, '#78350f') + circ(x, y - 54, 31, '#4d7c0f')
      : segmento(x, y, x + 8, y - 66, '#a16207', 9) +
        [
          [-34, -8],
          [-26, 14],
          [34, -8],
          [28, 14],
        ]
          .map(([a, b]) =>
            camino(`M${x + 8} ${y - 66}Q${x + 8 + a * 0.6} ${y - 86} ${x + 8 + a} ${y - 66 + b}`, 'none', {
              trazo: '#16a34a',
              g: 8,
            }),
          )
          .join('');
const casa = (x, y) =>
  rect(x - 32, y - 42, 64, 42, '#fff7ed', { trazo: '#b45309' }) +
  poli(
    [
      [x - 40, y - 42],
      [x, y - 74],
      [x + 40, y - 42],
    ],
    '#dc2626',
  ) +
  rect(x - 8, y - 24, 16, 24, '#78350f') +
  rect(x + 14, y - 34, 12, 12, '#7dd3fc');
const EXTRA = {
  n: '',
  p: q =>
    q === 'c'
      ? camino('M560 330H700L684 352H576Z', '#b91c1c') +
        segmento(630, 330, 630, 262, '#78350f', 6) +
        poli(
          [
            [636, 268],
            [636, 322],
            [690, 322],
          ],
          '#fff',
        )
      : camino('M700 480Q720 400 690 330H716Q760 400 772 480Z', '#64748b') +
        segmento(735, 470, 715, 350, '#fff', 4, { guion: '14 12' }),
  f: () =>
    rect(740, 318, 170, 92, '#a8a29e') +
    rect(770, 230, 26, 90, '#78716c') +
    rect(830, 210, 26, 110, '#78716c') +
    elipse(790, 206, 34, 16, '#cbd5e1') +
    elipse(856, 186, 38, 18, '#cbd5e1') +
    serie(3, i => rect(756 + i * 50, 344, 30, 24, '#fde68a')),
};

export default {
  titulo: 'Crea tu paisaje',
  curso: '1.º a 3.º',
  texto: 'Elige montaña, llanura o costa y decide qué ponen la naturaleza y las personas.',
  cursos: {
    1: [
      'Un paisaje es lo que ves cuando miras a lo lejos: montañas, árboles, casas, el mar.',
      'Unas cosas las ha hecho la naturaleza y otras, las personas.',
    ],
    2: [
      'En la montaña hay cuestas. En la llanura el suelo es plano. En la costa, la tierra se junta con el mar.',
      'Un paisaje es natural si las personas casi no lo han cambiado. Si hay muchas casas, carreteras o fábricas, decimos que está humanizado.',
    ],
    3: [
      'Las personas eligen dónde vivir. En la llanura y en la costa es más fácil construir, cultivar y moverse. Por eso hay más pueblos y ciudades que en la alta montaña.',
      'Cambiar el paisaje tiene consecuencias. Si se quitan los árboles, la lluvia arrastra la tierra y muchos animales se quedan sin casa.',
    ],
    mas3: [
      [
        'Palabras de la costa',
        'Una playa es de arena; un acantilado, de roca y muy alto. Una isla tiene agua alrededor. Un cabo entra en el mar, y un golfo es mar que entra en la tierra.',
      ],
    ],
  },
  dibujo: lamina('#bae6fd', d => {
    d.circulo(136, 18, 10, '#facc15');
    d.figura(
      [
        [4, 66],
        [44, 14],
        [84, 66],
      ],
      '#64748b',
    );
    d.figura(
      [
        [44, 14],
        [34, 27],
        [43, 24],
        [54, 27],
      ],
      '#fff',
    );
    d.caja(0, 62, 160, 28, '#4ade80');
    d.traza('M96 90Q90 74 160 66V90Z', '#0ea5e9');
    d.caja(78, 56, 22, 18, '#fff7ed');
    d.figura(
      [
        [74, 57],
        [89, 44],
        [104, 57],
      ],
      '#dc2626',
    );
  }),
  lab: {
    pestana: 'El paisaje',
    inicio: { q: 'm', a: 2, c: 1, x: 'n' },
    titular: { id: 'q', nombre: 'Terreno', opciones: Object.entries(SITIOS).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ['a', 'Árboles', 0, 8, 1],
      ['c', 'Casas', 0, 6, 1],
      {
        id: 'x',
        nombre: 'Y además',
        opciones: [
          ['n', 'Nada más'],
          ['p', 'Un barco o una carretera'],
          ['f', 'Una fábrica'],
        ],
      },
    ],
    calcula: ({ q, a, c, x }) => {
      const hecho = c + (x === 'p' ? 1 : x === 'f' ? 3 : 0);
      return {
        hecho,
        tipo: hecho === 0 ? 'Natural' : hecho <= 2 ? 'Con pocos cambios' : 'Humanizado',
        que: SITIOS[q],
        pelado: a === 0,
      };
    },
    etiqueta: s => `Un paisaje de ${s.que[0].toLowerCase()} con ${s.a} árboles y ${s.c} casas`,
    dibuja: s =>
      FONDO[s.q] +
      (s.x === 'n' ? '' : EXTRA[s.x](s.q)) +
      [
        ...CASAS.slice(0, s.c).map(p => [p[1], casa(...p)]),
        ...ARBOLES.slice(0, s.a).map(p => [p[1] + 1, arbol(s.q, ...p)]),
      ]
        .sort((p, q) => p[0] - q[0])
        .map(p => p[1])
        .join(''),
    nota: 'Cambia el terreno y decide qué hay en él.',
    dice: s =>
      s.hecho === 0
        ? 'Aquí no han construido nada las personas.'
        : s.hecho <= 2
          ? 'Las personas han cambiado un poco este sitio.'
          : 'Las personas han cambiado mucho este sitio.',
    panel: s => ({
      lema: s.que[0],
      texto: [s.que[1], ...(s.pelado ? ['Sin árboles, la lluvia se lleva la tierra.'] : [])],
      datos: [
        ['Paisaje', s.tipo],
        [
          'De la naturaleza',
          s.a ? `${s.a} ${s.a === 1 ? 'árbol' : 'árboles'} (${s.que[2].toLowerCase()})` : 'Sin árboles',
        ],
        [
          'De las personas',
          s.hecho
            ? `${s.c} ${s.c === 1 ? 'casa' : 'casas'}${s.x === 'f' ? ' y una fábrica' : s.x === 'p' ? (s.q === 'c' ? ' y un barco' : ' y una carretera') : ''}`
            : 'Nada',
        ],
      ],
    }),
    misiones: [
      [
        'Haz una montaña sin nada de las personas y con cinco árboles o más.',
        'Quita las casas.',
        'Has hecho un paisaje natural.',
        s => s.q === 'm' && !s.hecho && s.a >= 5,
      ],
      [
        'Haz un pueblo de pescadores: costa, tres casas o más y un barco.',
        'Elige «Costa» y mira en «Y además».',
        'Mucha gente vive junto al mar: pesca, viaja y comercia.',
        s => s.q === 'c' && s.c >= 3 && s.x === 'p',
      ],
      [
        'Haz una llanura muy humanizada: seis casas y una fábrica.',
        'Pon las casas al máximo.',
        'En lo llano es fácil construir.',
        s => s.q === 'l' && s.c === 6 && s.x === 'f',
      ],
      [
        'Haz un sitio con casas, pero con más árboles que casas.',
        'Vale cualquier terreno. Pon al menos tres casas.',
        'Las personas y la naturaleza pueden compartir el paisaje.',
        s => s.c >= 3 && s.a > s.c && s.x !== 'f',
      ],
    ],
  },
};
