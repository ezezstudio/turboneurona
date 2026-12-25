import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  poli,
  linea,
  texto,
  flecha,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = [
    [0, 0],
    [1, 0],
    [1, 0.4],
    [0.4, 0.4],
    [0.4, 0.8],
    [0.8, 0.8],
    [0.8, 1.2],
    [0.4, 1.2],
    [0.4, 1.6],
    [1, 1.6],
    [1, 2],
    [0, 2],
  ],
  P = { id: [1, 0, 0, 1], gi: [0, -1, 1, 0], si: [-1, 0, 0, 1], ho: [2, 0, 0, 2], ci: [1, 1, 0, 1] };

export default {
  titulo: 'Matrices que transforman',
  curso: '2.º',
  texto: 'Cambia una matriz y mira qué le hace al plano y al área.',
  cursos: {
    2: [
      'Una matriz de 2 × 2 transforma el plano: cada punto (x, y) va a otro. Sus columnas dicen a dónde van los vectores (1, 0) y (0, 1), y con eso basta para saberlo todo.',
      'El valor absoluto del determinante es por cuánto se multiplica el área. Si es negativo, la figura queda como en un espejo. Si es 0, el plano se aplasta en una recta y la matriz no tiene inversa.',
      'Multiplicar matrices es encadenar transformaciones. Como el orden importa, A·B no suele ser igual que B·A.',
    ],
    mas2: [
      [
        'La matriz inversa',
        'Deshace la transformación: A⁻¹·A = I. En 2 × 2, se cambian a y d, se cambia el signo de b y c, y se divide todo entre el determinante.',
      ],
      [
        'Gráficos de videojuegos',
        'Cada giro y cada zoom de un videojuego es un producto de matrices. Las tarjetas gráficas hacen miles de millones por segundo.',
      ],
      ['El rango', 'Es cuántas columnas son linealmente independientes. Aquí, 2 si el determinante no es 0.'],
    ],
  },
  lab: {
    pestana: 'La matriz',
    inicio: { a: 1, b: 0, c: 0, d: 1 },
    muestra: { b: 1, a: 1.5 },
    mandos: [
      ['a', 'a (columna 1, arriba)', -2, 2, 0.5, ''],
      ['b', 'b (columna 2, arriba)', -2, 2, 0.5, ''],
      ['c', 'c (columna 1, abajo)', -2, 2, 0.5, ''],
      ['d', 'd (columna 2, abajo)', -2, 2, 0.5, ''],
      ...[
        ['gi', 'Giro de 90°'],
        ['si', 'Simetría'],
        ['ci', 'Cizalla'],
        ['id', 'Identidad'],
      ].map(([k, n]) => ({
        boton: n,
        icono: 'pi pi-clone',
        hace: E => {
          [E.a, E.b, E.c, E.d] = P[k];
        },
      })),
    ],
    calcula: ({ a, b, c, d }) => {
      const D = a * d - b * c;
      return { D, inv: D ? [d / D, -b / D, -c / D, a / D] : null, ran: D ? 2 : a || b || c || d ? 1 : 0 };
    },
    etiqueta: s => `Matriz ${s.a}, ${s.b}, ${s.c}, ${s.d} con determinante ${numero(s.D, 2)}`,
    dibuja(s) {
      const k = 52,
        X = x => 330 + x * k,
        Y = y => 240 - y * k,
        T = ([x, y]) => [X(s.a * x + s.b * y), Y(s.c * x + s.d * y)],
        m = (v, x, y, c = TINTA) => texto(numero(v, 2), x, y, 27, c);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        serie(
          13,
          i =>
            linea([T([i - 6, -6]), T([i - 6, 6])], '#cbd5e1', 1.5) +
            linea([T([-6, i - 6]), T([6, i - 6])], '#cbd5e1', 1.5),
        ) +
        segmento(0, 240, 680, 240, GRIS, 2.5) +
        segmento(330, 0, 330, 480, GRIS, 2.5) +
        poli(
          [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1],
          ].map(T),
          '#fde68a',
          { op: 0.75, trazo: NARANJA },
        ) +
        poli(
          F.map(([x, y]) => [X(x), Y(y)]),
          'none',
          { trazo: '#94a3b8', guion: true },
        ) +
        poli(F.map(T), AZUL, { op: 0.45, trazo: '#0c4a6e' }) +
        flecha(X(0), Y(0), ...T([1, 0]), ROJO, 6) +
        flecha(X(0), Y(0), ...T([0, 1]), VERDE, 6) +
        rect(690, 0, 270, 480, '#fff') +
        linea(
          [
            [752, 60],
            [740, 60],
            [740, 150],
            [752, 150],
          ],
          TINTA,
          4,
        ) +
        linea(
          [
            [898, 60],
            [910, 60],
            [910, 150],
            [898, 150],
          ],
          TINTA,
          4,
        ) +
        m(s.a, 785, 94, ROJO) +
        m(s.b, 865, 94, VERDE) +
        m(s.c, 785, 138, ROJO) +
        m(s.d, 865, 138, VERDE) +
        texto('determinante', 825, 215, 21, GRIS) +
        texto(numero(s.D, 2), 825, 262, 44, s.D > 0 ? AZUL : s.D < 0 ? MORADO : ROJO) +
        texto(s.D > 0 ? 'conserva la orientación' : s.D < 0 ? 'la invierte' : 'aplasta el plano', 825, 296, 19, GRIS) +
        (s.inv
          ? texto('inversa', 825, 356, 21, GRIS) +
            m(s.inv[0], 780, 396) +
            m(s.inv[1], 870, 396) +
            m(s.inv[2], 780, 434) +
            m(s.inv[3], 870, 434)
          : texto('no tiene inversa', 825, 380, 22, ROJO))
      );
    },
    nota: 'La F de puntos es la original. El cuadrado amarillo era el cuadrado unidad.',
    panel: s => ({
      cifra: ['Determinante', numero(s.D, 2)],
      datos: [
        ['Rango', s.ran],
        ['El área se multiplica por', numero(Math.abs(s.D), 2)],
      ],
    }),
    misiones: [
      [
        'Haz que la figura tenga el doble de área sin deformar los ángulos rectos.',
        'Estira solo en una dirección.',
        'Por ejemplo, a = 2 y d = 1: determinante 2.',
        s => Math.abs(s.D) === 2 && s.a * s.b + s.c * s.d === 0,
      ],
      [
        'Gira la figura media vuelta.',
        'Cada vector tiene que ir a su opuesto.',
        'Es −I. Determinante 1: no cambia ni el área ni la orientación.',
        s => s.a === -1 && s.d === -1 && !s.b && !s.c,
      ],
      [
        'Aplasta el plano en una recta sin poner ninguna fila ni columna de ceros.',
        'Haz que las dos columnas sean proporcionales.',
        'Determinante 0 y rango 1: no se puede deshacer.',
        s => s.D === 0 && s.a * s.b * s.c * s.d !== 0,
      ],
      [
        'Refleja la figura respecto a la recta y = x.',
        'El vector (1, 0) tiene que ir a (0, 1), y al revés.',
        'Determinante −1: es un espejo.',
        s => !s.a && !s.d && s.b === 1 && s.c === 1,
      ],
      [
        'Encuentra una matriz, distinta de I y de −I, que sea su propia inversa.',
        'Hazla dos veces y vuelves al principio.',
        'Las simetrías cumplen A² = I.',
        s => s.inv && s.inv.every((v, i) => v === [s.a, s.b, s.c, s.d][i]) && !(s.a === s.d && !s.b && !s.c),
      ],
    ],
  },
};
