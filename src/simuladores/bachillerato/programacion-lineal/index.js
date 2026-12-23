import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  circ,
  poli,
  linea,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const V = E => {
  const L = [
      [2, 1, 100],
      [1, 1, E.h],
      [1, 0, 40],
      [-1, 0, 0],
      [0, -1, 0],
    ],
    p = [];
  for (let i = 0; i < 5; i++)
    for (let j = i + 1; j < 5; j++) {
      const d = L[i][0] * L[j][1] - L[i][1] * L[j][0];
      if (!d) continue;
      const x = (L[i][2] * L[j][1] - L[i][1] * L[j][2]) / d + 0,
        y = (L[i][0] * L[j][2] - L[i][2] * L[j][0]) / d + 0;
      if (L.every(([a, b, c]) => a * x + b * y <= c + 1e-6) && !p.some(q => Math.hypot(q[0] - x, q[1] - y) < 1e-6))
        p.push([x, y]);
    }
  const m = [p.reduce((t, q) => t + q[0], 0) / p.length, p.reduce((t, q) => t + q[1], 0) / p.length];
  return p.sort((a, b) => Math.atan2(a[1] - m[1], a[0] - m[0]) - Math.atan2(b[1] - m[1], b[0] - m[0]));
};

export default {
  titulo: 'Programación lineal',
  curso: '1.º y 2.º',
  texto: 'Busca en la región factible el vértice que da más beneficio.',
  cursos: {
    1: [
      'Muchas decisiones tienen límites: horas, material, dinero. Cada límite se escribe como una inecuación y dibuja un semiplano. La zona que cumple todas es la región factible.',
      'Lo que se quiere hacer máximo o mínimo es la función objetivo, por ejemplo el beneficio.',
    ],
    2: [
      'El teorema fundamental dice que, si la región está acotada, el óptimo está en un vértice. Si dos vértices empatan, también valen todos los puntos del lado que los une.',
      'Las rectas de nivel unen puntos con el mismo beneficio. Desplázalas en paralelo hasta el último punto que toca la región.',
    ],
    mas2: [
      [
        'El método símplex',
        'Dantzig lo inventó en 1947 para problemas con miles de variables. Va saltando de vértice en vértice, siempre mejorando. Lo usan aerolíneas, refinerías y repartos.',
      ],
      [
        'Soluciones enteras',
        'Si se fabrican sillas, no vale 12,5. A veces redondear el vértice no da la mejor solución entera.',
      ],
    ],
  },
  lab: {
    pestana: 'El taller',
    inicio: { x: 10, y: 10, h: 80, px: 40, py: 30 },
    muestra: { x: 20, y: 60 },
    mandos: [
      ['x', 'Mesas al mes', 0, 60, 1, ''],
      ['y', 'Sillas al mes', 0, 110, 1, ''],
      ['px', 'Beneficio por mesa', 10, 80, 5, '€'],
      ['py', 'Beneficio por silla', 10, 80, 5, '€'],
      ['h', 'Horas de trabajo', 50, 100, 10, 'h'],
    ],
    pulsa(E, x, y) {
      const u = Math.round((x - 70) / 9),
        v = Math.round((420 - y) / 3.45);
      if (u >= 0 && u <= 60 && v >= 0 && v <= 110) {
        E.x = u;
        E.y = v;
      }
    },
    calcula(E) {
      const v = V(E),
        B = v.map(([a, b]) => a * E.px + b * E.py),
        m = Math.max(...B),
        fac = 2 * E.x + E.y <= 100 && E.x + E.y <= E.h && E.x <= 40;
      return {
        v,
        B,
        m,
        b: E.x * E.px + E.y * E.py,
        fac,
        opt: fac && Math.abs(E.x * E.px + E.y * E.py - m) < 0.01,
        emp: B.filter(q => Math.abs(q - m) < 0.01).length,
      };
    },
    etiqueta: s =>
      `${s.x} mesas y ${s.y} sillas: ${s.fac ? 'se puede' : 'no se puede'}; beneficio, ${numero(s.b, 0)} euros`,
    dibuja(s) {
      const X = v => 70 + v * 9,
        Y = v => 420 - v * 3.45,
        R = (a, b, c, col) => {
          const p = [];
          if (!b) return segmento(X(c / a), Y(0), X(c / a), Y(115), col, 4);
          for (const x of [0, 60]) p.push([X(x), Y((c - a * x) / b)]);
          return linea(p, col, 4);
        };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        poli(
          s.v.map(([a, b]) => [X(a), Y(b)]),
          '#bbf7d0',
          { trazo: 'none' },
        ) +
        serie(7, i => texto(i * 10, X(i * 10), 446, 18, GRIS)) +
        serie(6, i => texto(i * 20, 58, Y(i * 20) + 6, 18, GRIS, 'end')) +
        linea(
          [
            [70, 20],
            [70, 420],
            [620, 420],
          ],
          TINTA,
          3,
        ) +
        R(2, 1, 100, AZUL) +
        R(1, 1, s.h, MORADO) +
        R(1, 0, 40, '#b45309') +
        rect(622, 422, 340, 60, '#f8fafc') +
        rect(0, 421, 60, 2, '#f8fafc') +
        R(s.px, s.py, s.b, ROJO).replace('stroke-width="4"', 'stroke-width="3" stroke-dasharray="10 7"') +
        rect(622, 0, 338, 480, '#f8fafc') +
        s.v.map(([a, b]) => circ(X(a), Y(b), 8, VERDE)).join('') +
        circ(X(s.x), Y(s.y), 11, s.fac ? NARANJA : ROJO, { trazo: '#fff', g: 3 }) +
        texto('mesas', 610, 470, 20, GRIS, 'end') +
        texto('sillas', 80, 34, 20, GRIS, 'start') +
        [
          ['Madera: 2x + y ≤ 100', AZUL],
          [`Horas: x + y ≤ ${s.h}`, MORADO],
          ['Tableros: x ≤ 40', '#b45309'],
        ]
          .map(([t, c], i) => texto(t, 640, 60 + i * 36, 23, c, 'start'))
          .join('') +
        texto('Beneficio', 790, 230, 24, GRIS) +
        texto(`${numero(s.b, 0)} €`, 790, 288, 50, s.fac ? (s.opt ? VERDE : TINTA) : ROJO) +
        texto(
          s.fac ? (s.opt ? 'es el máximo' : 'se puede mejorar') : 'no hay recursos',
          790,
          334,
          24,
          s.fac ? (s.opt ? VERDE : GRIS) : ROJO,
        )
      );
    },
    nota: 'La recta roja de puntos une todos los pares con el mismo beneficio. Toca el dibujo para mover el punto.',
    panel: s => ({
      cifra: ['Beneficio', `${numero(s.b, 0)} €`],
      datos: s.v.map(([a, b], i) => [`Vértice (${numero(a, 0)}; ${numero(b, 0)})`, `${numero(s.B[i], 0)} €`]),
    }),
    misiones: [
      [
        'Con los beneficios del principio, encuentra la producción que más da.',
        'Calcula el beneficio en cada vértice.',
        '20 mesas y 60 sillas: 2.600 €. Se agotan la madera y las horas.',
        s => s.px === 40 && s.py === 30 && s.h === 80 && s.opt,
      ],
      [
        'Cambia los beneficios para que convenga no hacer ni una mesa.',
        'Que la silla dé mucho más.',
        'El óptimo salta al vértice (0; 80).',
        s => s.opt && s.x === 0,
      ],
      [
        'Haz que haya infinitas soluciones óptimas y elige una que no sea un vértice.',
        'La recta de nivel tiene que ser paralela a un lado: por ejemplo, el mismo beneficio en las dos.',
        'Todo el lado empata.',
        s => s.opt && s.emp === 2 && !s.v.some(([a, b]) => a === s.x && b === s.y),
      ],
      [
        'Encuentra un punto imposible con mucho beneficio: más de 4.000 € con los precios del principio.',
        'Sal de la región verde.',
        'Sin recursos, el beneficio es solo un número.',
        s => !s.fac && s.px === 40 && s.py === 30 && s.b > 4000,
      ],
    ],
  },
};
