import { TINTA, GRIS, AZUL, ROJO, rect, circ, camino, poli, texto, serie, segmento } from '../../../motor/trazos.js';

const COSAS = {
  lapiz: ['Lápiz', 14, '#facc15'],
  goma: ['Goma', 4, '#fda4af'],
  tijeras: ['Tijeras', 11, '#94a3b8'],
  clip: ['Clip', 3, '#7dd3fc'],
};
const K = 44,
  X0 = 290;

export default {
  titulo: 'Medir con la regla',
  curso: '1.º a 3.º',
  texto: 'Coloca bien la regla y averigua cuánto mide cada cosa.',
  cursos: {
    1: ['Para medir, pon el cero de la regla justo donde empieza la cosa. Luego mira en qué número acaba.'],
    2: [
      'Las cosas pequeñas se miden en centímetros. Las grandes, como una habitación, en metros.',
      'Un metro son 100 centímetros.',
    ],
    3: [
      'Si no empiezas en el cero, también se puede medir: resta el número donde empieza al número donde acaba.',
      'Las rayitas pequeñas son milímetros. Un centímetro tiene 10.',
    ],
    mas3: [
      [
        'Elegir la unidad',
        'Una hormiga se mide en milímetros; un lápiz, en centímetros; un campo, en metros, y un viaje, en kilómetros.',
      ],
    ],
  },
  lab: {
    pestana: 'La medida',
    inicio: { cosa: 'lapiz', o: 3 },
    muestra: { o: 0 },
    titular: { id: 'cosa', nombre: 'Qué mides', opciones: Object.entries(COSAS).map(([k, v]) => [k, v[0]]) },
    mandos: [['o', 'Mueve la regla: la cosa empieza en el', 0, 5, 1, v => String(v)]],
    calcula: E => {
      const l = COSAS[E.cosa][1];
      return { l, fin: E.o + l, bien: E.o === 0 };
    },
    etiqueta: s => `${COSAS[s.cosa][0]} sobre una regla. Empieza en ${s.o} y acaba en ${s.fin}`,
    dibuja({ cosa, o, l }) {
      const [, , color] = COSAS[cosa],
        w = l * K,
        y = 150,
        x = X0 - o * K;
      const forma =
        cosa === 'lapiz'
          ? rect(X0, y, w - 60, 44, color, { trazo: '#a16207', g: 2 }) +
            poli(
              [
                [X0 + w - 60, y],
                [X0 + w, y + 22],
                [X0 + w - 60, y + 44],
              ],
              '#fde7c3',
              { trazo: '#a16207', g: 2 },
            ) +
            poli(
              [
                [X0 + w - 18, y + 15],
                [X0 + w, y + 22],
                [X0 + w - 18, y + 29],
              ],
              TINTA,
            )
          : cosa === 'goma'
            ? rect(X0, y - 20, w, 70, color, { trazo: '#be123c', g: 2, r: 4 }) +
              rect(X0, y - 20, w * 0.45, 70, '#60a5fa')
            : cosa === 'tijeras'
              ? segmento(X0 + 100, y + 30, X0 + w, y, GRIS, 12) +
                segmento(X0 + 100, y + 5, X0 + w, y + 32, color, 12) +
                circ(X0 + 52, y - 8, 44, 'none', { trazo: ROJO, g: 14 }) +
                circ(X0 + 52, y + 44, 44, 'none', { trazo: ROJO, g: 14 })
              : camino(
                  `M${X0 + 30} ${y + 36}H${X0 + w - 26}a18 18 0 0 0 0 -40H${X0 + 26}a24 24 0 0 0 0 56H${X0 + w - 40}`,
                  'none',
                  { trazo: AZUL, g: 7 },
                );
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        forma +
        segmento(X0, 60, X0, 300, AZUL, 2, { guion: true }) +
        segmento(X0 + w, 60, X0 + w, 300, AZUL, 2, { guion: true }) +
        rect(x - 24, 260, 20 * K + 48, 110, '#fde68a', { trazo: '#a16207', g: 3, r: 4 }) +
        serie(201, i =>
          segmento(
            x + (i * K) / 10,
            260,
            x + (i * K) / 10,
            260 + (i % 10 ? (i % 5 ? 12 : 20) : 32),
            TINTA,
            i % 10 ? 1 : 3,
          ),
        ) +
        serie(21, i => texto(i, x + i * K, 320, 22)) +
        texto('cm', x + 30, 356, 18, GRIS)
      );
    },
    dice: s =>
      s.bien
        ? `Empieza en el 0 y acaba en el ${s.fin}: mide ${s.l} centímetros.`
        : `Empieza en el ${s.o} y acaba en el ${s.fin}. ¿Cuánto mide?`,
    panel: s => ({
      lema: s.bien ? 'Bien colocada' : 'La regla no empieza en el cero',
      texto: s.bien
        ? 'El número donde acaba es la medida.'
        : 'Puedes mover la regla o contar los centímetros que hay entre las dos rayas azules.',
      datos: [
        ['Empieza en', s.o],
        ['Acaba en', s.fin],
      ],
    }),
    misiones: [
      [
        'Coloca bien la regla para medir el lápiz.',
        'El cero tiene que estar en la primera raya azul.',
        'El lápiz mide 14 centímetros.',
        s => s.cosa === 'lapiz' && s.bien,
      ],
      [
        'Encuentra la cosa que mide 11 centímetros.',
        'Pon la regla en el cero y prueba con cada cosa.',
        'Con la regla en el cero, se lee directamente.',
        s => s.l === 11 && s.bien,
      ],
      [
        'Haz que la goma acabe en el 9.',
        'La goma mide 4. Cuenta hacia atrás desde el 9.',
        'De 5 a 9 van 4: la goma sigue midiendo lo mismo.',
        s => s.cosa === 'goma' && s.fin === 9,
      ],
      [
        'Encuentra algo que empiece en el 2 y acabe en el 5.',
        'Tiene que medir 5 menos 2.',
        '5 menos 2 son 3: era el clip.',
        s => s.o === 2 && s.fin === 5,
      ],
    ],
  },
};
