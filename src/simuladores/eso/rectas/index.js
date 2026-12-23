import { TINTA, AZUL, VERDE, ROJO, NARANJA, rect, circ, linea, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const BL = [
  [
    [-4, -3],
    [0, 1],
    [4, 5],
  ],
  [
    [-4, 5],
    [0, 3],
    [4, 1],
  ],
  [
    [-2, -5],
    [1, 1],
    [3, 5],
  ],
];

export default {
  titulo: 'Rectas y pendientes',
  curso: '2.º a 4.º',
  texto: 'Cambia la pendiente y la ordenada, y acierta en el blanco.',
  cursos: {
    2: [
      'Una función lineal se escribe y = m·x y su gráfica es una recta que pasa por el origen. La m es la pendiente: cuánto sube la recta al avanzar uno.',
    ],
    3: [
      'En y = m·x + n, la n es la ordenada en el origen: la altura a la que corta el eje vertical. Si m es negativa, la recta baja.',
      'La pendiente entre dos puntos es lo que sube dividido entre lo que avanza: m = (y₂ − y₁) : (x₂ − x₁).',
    ],
    4: [
      'La misma recta se puede escribir de varias formas: explícita, punto-pendiente, general. Dos rectas son paralelas si tienen la misma pendiente, y perpendiculares si el producto de sus pendientes es −1.',
    ],
    mas3: [
      [
        'En la carretera',
        'Una señal del 10 % quiere decir que subes 10 metros por cada 100 que avanzas en horizontal: pendiente 0,1.',
      ],
    ],
    mas4: [['Tasa de cambio', 'En una recta, la tasa de variación es siempre la misma: la pendiente.']],
  },
  lab: {
    pestana: 'La recta',
    inicio: { q: 0, m: 0, n: 0 },
    muestra: { m: 1, n: 1 },
    titular: {
      id: 'q',
      nombre: 'Blancos',
      opciones: [
        [0, 'Primeros'],
        [1, 'Segundos'],
        [2, 'Terceros'],
      ],
    },
    mandos: [
      ['m', 'Pendiente, m', -4, 4, 0.25, ''],
      ['n', 'Ordenada, n', -6, 6, 0.5, ''],
    ],
    calcula(E) {
      const t = BL[E.q].map(([x, y]) => Math.abs(E.m * x + E.n - y) < 0.01);
      return { t, k: t.filter(Boolean).length };
    },
    etiqueta: s => `Recta de pendiente ${numero(s.m, 2)} que toca ${s.k} blancos`,
    dibuja(s) {
      const g = grafica({
        x: 60,
        y: 20,
        w: 600,
        h: 430,
        ejeX: [-6, 6, 1, ''],
        ejeY: [-6, 6, 1, ''],
        curvas: [{ f: x => s.m * x + s.n, color: AZUL, g: 6 }],
      });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        (Math.abs(s.n) <= 6 && Math.abs(s.m + s.n) <= 6 && s.m
          ? linea(
              [
                [g.X(0), g.Y(s.n)],
                [g.X(1), g.Y(s.n)],
                [g.X(1), g.Y(s.n + s.m)],
              ],
              NARANJA,
              5,
            ) + texto(numero(s.m, 2), g.X(1) + 10, (g.Y(s.n) + g.Y(s.n + s.m)) / 2 + 7, 22, NARANJA, 'start')
          : '') +
        BL[s.q]
          .map(
            ([x, y], i) =>
              circ(g.X(x), g.Y(y), 17, s.t[i] ? '#86efac' : '#fff', { trazo: s.t[i] ? VERDE : ROJO, g: 5 }) +
              circ(g.X(x), g.Y(y), 5, s.t[i] ? VERDE : ROJO),
          )
          .join('') +
        texto(
          `y = ${s.m === 1 ? '' : s.m === -1 ? '−' : numero(s.m, 2)}x ${s.n < 0 ? '−' : '+'} ${numero(Math.abs(s.n), 1)}`,
          805,
          130,
          30,
          AZUL,
        ) +
        texto(`${s.k} de 3 blancos`, 805, 200, 28, s.k === 3 ? VERDE : TINTA)
      );
    },
    nota: 'La escalera naranja avanza 1 y sube lo que dice la pendiente.',
    panel: s => ({
      lema: s.m > 0 ? 'Creciente' : s.m < 0 ? 'Decreciente' : 'Constante',
      datos: [
        ['Pendiente', numero(s.m, 2)],
        ['Corta el eje vertical en', numero(s.n, 1)],
        ...(s.m ? [['Corta el horizontal en', numero(-s.n / s.m, 2)]] : []),
      ],
    }),
    misiones: [
      [
        'Pasa por los tres primeros blancos.',
        'Cuenta: de un blanco al siguiente, ¿cuánto avanza y cuánto sube?',
        'Sube 4 y avanza 4: pendiente 1. Corta en 1.',
        s => s.q === 0 && s.k === 3,
      ],
      [
        'Pasa por los tres segundos.',
        'Esta vez baja.',
        'Baja 2 al avanzar 4: pendiente −0,5.',
        s => s.q === 1 && s.k === 3,
      ],
      [
        'Pasa por los tres terceros.',
        'El blanco del medio está en (1, 1). La n no se ve a primera vista.',
        'Pendiente 2: si pasa por (1, 1), corta en −1.',
        s => s.q === 2 && s.k === 3,
      ],
      [
        'Haz una recta horizontal a la altura de 4.',
        'No sube ni baja.',
        'Es y = 4, una función constante.',
        s => s.m === 0 && s.n === 4,
      ],
      [
        'Haz una recta perpendicular a y = 2x que pase por el origen.',
        'El producto de las pendientes tiene que ser −1.',
        'Pendiente −1/2.',
        s => s.m === -0.5 && s.n === 0,
      ],
    ],
  },
};
