import {
  GRIS,
  CLARO,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  poli,
  linea,
  texto,
  flecha,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const C = (a, b, d = 2) => `${numero(a, d)} ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : numero(Math.abs(b), d)}i`;

export default {
  titulo: 'Números complejos',
  curso: '1.º',
  texto: 'Mueve dos números por el plano y mira qué hacen la suma y el producto.',
  cursos: {
    1: [
      'Un número complejo z = a + bi tiene una parte real y otra imaginaria, con i² = −1. Se representa como un punto del plano, su afijo. El módulo es la distancia al origen, r = √(a² + b²), y el argumento, el ángulo con el eje real.',
      'Sumar complejos es sumar vectores. Multiplicar es más curioso: se multiplican los módulos y se suman los argumentos. Multiplicar por i es girar 90 grados.',
      'En forma polar, z = r(cos α + i sen α). La fórmula de De Moivre dice que zⁿ tiene módulo rⁿ y argumento nα. Por eso las n raíces de un complejo son los vértices de un polígono regular.',
    ],
    mas1: [
      [
        'El conjugado',
        'El conjugado de a + bi es a − bi: su simétrico respecto al eje real. Su producto es un número real, |z|², y por eso sirve para dividir.',
      ],
      [
        'Todas las ecuaciones tienen solución',
        'El teorema fundamental del álgebra dice que un polinomio de grado n tiene n raíces complejas, contadas con su multiplicidad.',
      ],
    ],
  },
  lab: {
    pestana: 'Los números',
    inicio: { o: '+', a: 2, b: 1, c: 1, d: 2, n: 3 },
    muestra: { o: '×', a: 2, b: 1, c: 1, d: 1 },
    titular: {
      id: 'o',
      nombre: 'Operación',
      opciones: [
        ['+', 'Suma'],
        ['×', 'Producto'],
        [':', 'Cociente'],
        ['^', 'Potencia'],
        ['r', 'Raíces'],
      ],
    },
    mandos: [
      ['a', 'z: parte real', -4, 4, 0.5, ''],
      ['b', 'z: parte imaginaria', -4, 4, 0.5, ''],
      ['c', 'w: parte real', -4, 4, 0.5, '', s => '+×:'.includes(s.o)],
      ['d', 'w: parte imaginaria', -4, 4, 0.5, '', s => '+×:'.includes(s.o)],
      ['n', 'Exponente o índice', 2, 8, 1, '', s => '^r'.includes(s.o)],
    ],
    toca: (E, x, y) => {
      const p = (a, b) => Math.hypot(320 + a * 34 - x, 240 - b * 34 - y);
      return p(E.a, E.b) < 30 ? 'z' : '+×:'.includes(E.o) && p(E.c, E.d) < 30 ? 'w' : undefined;
    },
    mueve(E, p, x, y) {
      const v = [(x - 320) / 34, (240 - y) / 34].map(q => Math.max(-4, Math.min(4, Math.round(q * 2) / 2)));
      if (p === 'z') [E.a, E.b] = v;
      else [E.c, E.d] = v;
    },
    calcula({ o, a, b, c, d, n }) {
      const r = Math.hypot(a, b),
        t = Math.atan2(b, a),
        P = (m, q) => [m * Math.cos(q), m * Math.sin(q)],
        w = c * c + d * d;
      const R =
        o === '+'
          ? [[a + c, b + d]]
          : o === '×'
            ? [[a * c - b * d, a * d + b * c]]
            : o === ':'
              ? w
                ? [[(a * c + b * d) / w, (b * c - a * d) / w]]
                : []
              : o === '^'
                ? [P(r ** n, n * t)]
                : r
                  ? Array.from({ length: n }, (_, k) => P(r ** (1 / n), (t + 2 * k * Math.PI) / n))
                  : [[0, 0]];
      return { r, t: ((t * 180) / Math.PI + 360) % 360, R: R.map(p => p.map(v => (Math.abs(v) < 1e-9 ? 0 : v))) };
    },
    etiqueta: s => `z vale ${C(s.a, s.b, 1)}; resultado: ${s.R.map(p => C(...p)).join('; ')}`,
    dibuja(s) {
      const M = Math.max(6.5, ...s.R.flat().map(v => Math.abs(v) * 1.1)),
        k = '^'.includes(s.o) ? 220 / M : 34,
        X = v => 320 + v * k,
        Y = v => 240 - v * k,
        dos = '+×:'.includes(s.o),
        v = (p, c, t) =>
          flecha(320, 240, Math.max(-500, Math.min(1400, X(p[0]))), Y(p[1]), c, 5) +
          texto(t, X(p[0]) + 16, Y(p[1]) - 12, 24, c),
        F = M / 6.5 > 1.5 ? 10 ** Math.ceil(Math.log10(M / 6.5)) : 1;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        serie(
          19,
          i =>
            segmento(X((i - 9) * F), 0, X((i - 9) * F), 480, '#e2e8f0', 1.5) +
            (i > 1 && i < 17 ? segmento(0, Y((i - 9) * F), 640, Y((i - 9) * F), '#e2e8f0', 1.5) : ''),
        ) +
        segmento(0, 240, 640, 240, GRIS, 3) +
        segmento(320, 0, 320, 480, GRIS, 3) +
        (F > 1 ? texto(`cada raya, ${numero(F, 0)}`, 12, 466, 18, GRIS, 'start') : '') +
        (s.o === '+'
          ? linea(
              [
                [X(s.a), Y(s.b)],
                [X(s.a + s.c), Y(s.b + s.d)],
                [X(s.c), Y(s.d)],
              ],
              GRIS,
              2.5,
              { guion: true },
            )
          : '') +
        (s.o === 'r' && s.r
          ? circ(320, 240, s.r ** (1 / s.n) * k, 'none', { trazo: CLARO, g: 2.5 }) +
            poli(
              s.R.map(p => [X(p[0]), Y(p[1])]),
              'none',
              { trazo: VERDE, guion: true },
            )
          : '') +
        v([s.a, s.b], AZUL, 'z') +
        (dos ? v([s.c, s.d], NARANJA, 'w') : '') +
        s.R.map(p => flecha(320, 240, X(p[0]), Y(p[1]), VERDE, 5) + circ(X(p[0]), Y(p[1]), 7, VERDE)).join('') +
        rect(650, 0, 310, 480, '#fff') +
        texto(`z = ${C(s.a, s.b, 1)}`, 800, 70, 25, AZUL) +
        texto(`módulo ${numero(s.r, 2)}, ${numero(s.t, 1)}°`, 800, 102, 20, GRIS) +
        (dos
          ? texto(`w = ${C(s.c, s.d, 1)}`, 800, 160, 25, NARANJA) +
            texto(
              `módulo ${numero(Math.hypot(s.c, s.d), 2)}, ${numero(((Math.atan2(s.d, s.c) * 180) / Math.PI + 360) % 360, 1)}°`,
              800,
              192,
              20,
              GRIS,
            )
          : '') +
        (s.R.length
          ? s.R.map((p, i) =>
              texto(C(...p), 800, (s.o === 'r' ? 190 : 290) + i * 34, s.o === 'r' ? 22 : 29, VERDE),
            ).join('') +
            (s.o === 'r'
              ? ''
              : texto(
                  `módulo ${numero(Math.hypot(...s.R[0]), 2)}, ${numero(((Math.atan2(s.R[0][1], s.R[0][0]) * 180) / Math.PI + 360) % 360, 1)}°`,
                  800,
                  324,
                  20,
                  GRIS,
                ))
          : texto('No se divide entre 0', 800, 290, 24, ROJO))
      );
    },
    nota: 'Puedes arrastrar los puntos z y w.',
    panel: s => ({
      lema: {
        '+': 'Se suman como vectores',
        '×': 'Módulos por módulos, ángulos más ángulos',
        ':': 'Se dividen módulos y se restan ángulos',
        '^': 'Fórmula de De Moivre',
        r: 'Un polígono regular de raíces',
      }[s.o],
      datos: [
        ['Módulo de z', numero(s.r, 3)],
        ['Argumento de z', `${numero(s.t, 1)}°`],
        ['Conjugado de z', C(s.a, -s.b, 1)],
      ],
    }),
    misiones: [
      [
        'Multiplica z = 2 + i por un número que lo gire 90 grados sin cambiar su módulo.',
        'Tiene módulo 1 y argumento 90°.',
        'Es la unidad imaginaria, i.',
        s => s.o === '×' && s.a === 2 && s.b === 1 && s.c === 0 && s.d === 1,
      ],
      [
        'Encuentra dos complejos no reales cuyo producto sea real y positivo.',
        'Los argumentos tienen que compensarse.',
        'El conjugado, por ejemplo: z · z̄ = |z|².',
        s => s.o === '×' && s.b && s.d && s.R[0][1] === 0 && s.R[0][0] > 0,
      ],
      [
        'Eleva 1 + i a la potencia que da un número real por primera vez.',
        'Su argumento es 45°. ¿Cuántas veces hay que sumarlo para llegar a 180°?',
        '(1 + i)⁴ = −4.',
        s => s.o === '^' && s.a === 1 && s.b === 1 && s.n === 4,
      ],
      [
        'Calcula las cuatro raíces cuartas de 1.',
        'Su primer afijo está en el 1. Los demás completan un polígono.',
        '1, i, −1 y −i: un cuadrado.',
        s => s.o === 'r' && s.n === 4 && s.a === 1 && s.b === 0,
      ],
      [
        'Divide y consigue como resultado un imaginario puro.',
        'Los argumentos se tienen que diferenciar en 90°.',
        'z y w son perpendiculares.',
        s => s.o === ':' && s.R.length && s.R[0][0] === 0 && s.R[0][1] !== 0,
      ],
    ],
  },
};
