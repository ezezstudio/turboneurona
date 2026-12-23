import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const D = {
  horas: [
    'Horas de estudio y nota',
    [
      [1, 3],
      [2, 4],
      [3, 4.5],
      [4, 6],
      [5, 5.5],
      [6, 7],
      [7, 7.5],
      [8, 9],
    ],
  ],
  frio: [
    'Temperatura y chocolate',
    [
      [1, 9],
      [2, 8.5],
      [3, 7],
      [4, 7.5],
      [5, 5],
      [6, 4.5],
      [7, 3],
      [8, 2],
    ],
  ],
  azar: [
    'Número de zapato y nota',
    [
      [1, 5],
      [2, 8],
      [3, 3],
      [4, 7],
      [5, 4.5],
      [6, 8.5],
      [7, 3.5],
      [8, 6],
    ],
  ],
};

export default {
  titulo: 'Nubes de puntos',
  curso: '4.º',
  texto: 'Mueve los puntos y mira cómo cambian la recta y la correlación.',
  cursos: {
    4: [
      'Una nube de puntos muestra dos datos de cada persona o cosa. Si los puntos siguen una recta, hay correlación. El coeficiente r va de −1 a 1: cerca de 1, crecen juntos; cerca de −1, uno crece y otro baja; cerca de 0, no hay relación lineal.',
      'La recta de regresión es la que mejor se ajusta. Sirve para hacer estimaciones, mejor dentro de la zona de los datos.',
    ],
    mas4: [
      [
        'Correlación no es causa',
        'En verano se venden más helados y hay más ahogamientos. No es culpa de los helados: las dos cosas aumentan con el calor.',
      ],
      [
        'Un solo punto',
        'Un dato muy alejado puede cambiar la recta entera. Dibuja siempre la nube antes de fiarte del número.',
      ],
    ],
  },
  lab: {
    pestana: 'La correlación',
    inicio: { q: 'horas', p: D.horas[1], de: 'horas' },
    mandos: [{ id: 'q', nombre: 'Datos', opciones: Object.entries(D).map(([k, v]) => [k, v[0]]) }],
    calcula(E) {
      const p = E.de === E.q ? E.p : D[E.q][1],
        n = p.length,
        mx = p.reduce((a, q) => a + q[0], 0) / n,
        my = p.reduce((a, q) => a + q[1], 0) / n,
        sx = p.reduce((a, q) => a + (q[0] - mx) ** 2, 0),
        sy = p.reduce((a, q) => a + (q[1] - my) ** 2, 0),
        xy = p.reduce((a, q) => a + (q[0] - mx) * (q[1] - my), 0),
        b = sx ? xy / sx : 0;
      return {
        P: p,
        r: sx && sy ? xy / Math.sqrt(sx * sy) : 0,
        b,
        a: my - b * mx,
        movido: p.filter((q, i) => q[0] !== D[E.q][1][i][0] || q[1] !== D[E.q][1][i][1]).length,
      };
    },
    toca(E, x, y) {
      const p = E.de === E.q ? E.p : D[E.q][1],
        i = p.findIndex(q => Math.hypot(80 + q[0] * 55 - x, 420 - q[1] * 39 - y) < 28);
      return i < 0 ? undefined : i;
    },
    mueve(E, i, x, y) {
      if (E.de !== E.q) {
        E.p = D[E.q][1];
        E.de = E.q;
      }
      const v = [
        Math.max(0, Math.min(10, Math.round((x - 80) / 27.5) / 2)),
        Math.max(0, Math.min(10, Math.round((420 - y) / 19.5) / 2)),
      ];
      E.p = E.p.map((q, k) => (k === i ? v : q));
    },
    pulsa(E, x, y) {
      if (E.de !== E.q) {
        E.p = D[E.q][1];
        E.de = E.q;
      }
      const v = [Math.round((x - 80) / 27.5) / 2, Math.round((420 - y) / 19.5) / 2];
      if (v[0] < 0 || v[0] > 10 || v[1] < 0 || v[1] > 10) return;
      const i = E.p.reduce(
        (m, q, k) => (Math.hypot(q[0] - v[0], q[1] - v[1]) < Math.hypot(E.p[m][0] - v[0], E.p[m][1] - v[1]) ? k : m),
        0,
      );
      E.p = E.p.map((q, k) => (k === i ? v : q));
    },
    etiqueta: s => `Nube de ocho puntos con r igual a ${numero(s.r, 2)}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      grafica({
        x: 80,
        y: 30,
        w: 550,
        h: 390,
        ejeX: [0, 10, 2, ''],
        ejeY: [0, 10, 2, ''],
        curvas: [{ f: x => s.a + s.b * x, color: NARANJA }],
        puntos: s.P.map(q => [...q, AZUL]),
      }) +
      texto('r', 800, 90, 30, GRIS) +
      texto(numero(s.r, 2), 800, 150, 60, Math.abs(s.r) > 0.8 ? VERDE : Math.abs(s.r) < 0.3 ? ROJO : NARANJA) +
      texto(
        Math.abs(s.r) > 0.8
          ? 'correlación fuerte'
          : Math.abs(s.r) > 0.5
            ? 'correlación media'
            : Math.abs(s.r) > 0.3
              ? 'correlación débil'
              : 'casi sin relación',
        800,
        195,
        23,
      ) +
      texto(`y = ${numero(s.b, 2)}x ${s.a < 0 ? '−' : '+'} ${numero(Math.abs(s.a), 2)}`, 800, 280, 26, NARANJA) +
      texto(`Para x = 5: ${numero(s.a + 5 * s.b, 1)}`, 800, 325, 23),
    nota: 'Arrastra un punto o toca donde quieras que vaya el más cercano. Son datos inventados.',
    panel: s => ({
      cifra: ['Correlación, r', numero(s.r, 2)],
      datos: [
        ['Pendiente', numero(s.b, 2)],
        ['Puntos movidos', s.movido],
      ],
      texto:
        s.r > 0.3
          ? 'Cuando una crece, la otra también.'
          : s.r < -0.3
            ? 'Cuando una crece, la otra baja.'
            : 'Saber una no ayuda a adivinar la otra.',
    }),
    misiones: [
      [
        'Encuentra los datos con correlación negativa fuerte.',
        'Uno sube y el otro baja.',
        'Con más calor, menos chocolate caliente.',
        s => s.r < -0.8 && s.q === 'frio',
      ],
      [
        'En los datos de estudio, mueve un solo punto y haz que r baje de 0,6.',
        'Lleva uno de los extremos muy lejos de la recta.',
        'Un solo dato raro cambia mucho el resultado.',
        s => s.q === 'horas' && s.movido === 1 && s.r < 0.6,
      ],
      [
        'Coge los datos del zapato y consigue una r de más de 0,8 moviendo los puntos que quieras.',
        'Ponlos en fila, subiendo.',
        'Acabas de inventarte una relación. Por eso hay que saber de dónde salen los datos.',
        s => s.q === 'azar' && s.r > 0.8,
      ],
      [
        'Haz que la recta sea casi horizontal, con una r entre −0,05 y 0,05.',
        'Compensa los puntos altos y bajos a los dos lados.',
        'Sin pendiente, x no dice nada de y.',
        s => Math.abs(s.r) < 0.05 && s.movido > 0,
      ],
    ],
  },
};
