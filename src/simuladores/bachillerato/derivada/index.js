import { GRIS, AZUL, VERDE, ROJO, NARANJA, MORADO, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = {
  cua: ['x² : 2 − 2', x => (x * x) / 2 - 2, x => x],
  cub: ['x³ : 3 − x', x => x ** 3 / 3 - x, x => x * x - 1],
  sen: ['2 sen x', x => 2 * Math.sin(x), x => 2 * Math.cos(x)],
  exp: ['eˣ : 2 − 1', x => Math.exp(x) / 2 - 1, x => Math.exp(x) / 2],
  abs: ['|x|', x => Math.abs(x), x => (x > 0 ? 1 : x < 0 ? -1 : NaN)],
};

export default {
  titulo: 'La derivada',
  curso: '1.º y 2.º',
  texto: 'Junta dos puntos hasta que la secante se vuelve tangente.',
  cursos: {
    1: [
      'La tasa de variación media entre dos puntos es la pendiente de la recta secante que pasa por ellos. Si acercas los puntos, la secante se convierte en la tangente, y su pendiente es la derivada.',
      'f′(a) = lím (f(a + h) − f(a)) : h, cuando h tiende a 0. Es la tasa de variación instantánea: la velocidad, si f es la posición.',
      'Donde la derivada es positiva, la función crece; donde es negativa, decrece. En un máximo o un mínimo de una función derivable, vale 0.',
    ],
    2: [
      'La derivada segunda mide la curvatura: si es positiva, la función es convexa (∪); si es negativa, cóncava (∩). Donde cambia de signo hay un punto de inflexión.',
      'Una función derivable es continua, pero no al revés: |x| es continua en 0 y no derivable, porque tiene un pico.',
      'El teorema del valor medio dice que, en un intervalo, hay algún punto en el que la tangente es paralela a la secante.',
    ],
    mas1: [['La recta tangente', 'Su ecuación es y − f(a) = f′(a)(x − a).']],
    mas2: [
      [
        'No basta con que valga cero',
        'En x³, la derivada en 0 vale 0 y no hay ni máximo ni mínimo: es un punto de inflexión con tangente horizontal.',
      ],
      ['L’Hôpital', 'En los límites 0/0 o ∞/∞, se pueden derivar por separado el numerador y el denominador.'],
    ],
  },
  lab: {
    pestana: 'La función',
    inicio: { q: 'cua', a: 1, h: 2, d: 0 },
    muestra: { q: 'cub', a: 1.5, h: 0, d: 1 },
    mandos: [
      { id: 'q', nombre: 'Función', opciones: Object.entries(F).map(([k, w]) => [k, w[0]]) },
      ['a', 'Punto a', -3, 3, 0.1, ''],
      ['h', 'Distancia h', 0, 3, 0.1, v => (v ? numero(v, 1) : 'tiende a 0')],
      {
        id: 'd',
        nombre: 'Gráfica de la derivada',
        opciones: [
          [0, 'Oculta'],
          [1, 'Visible'],
        ],
      },
    ],
    calcula(E) {
      const [, f, d] = F[E.q],
        a = +E.a.toFixed(2),
        D = d(a),
        m = E.h ? (f(a + E.h) - f(a)) / E.h : D;
      return { f, dF: d, A: a, fa: f(a), D, m };
    },
    etiqueta: s => `Pendiente ${Number.isNaN(s.m) ? 'sin definir' : numero(s.m, 2)} en el punto ${numero(s.A, 1)}`,
    dibuja(s) {
      const g = grafica({
        x: 50,
        y: 20,
        w: 620,
        h: 430,
        ejeX: [-4, 4, 1, ''],
        ejeY: [-4, 4, 1, ''],
        curvas: [
          { f: s.f, color: AZUL, g: 5 },
          ...(s.d
            ? [{ f: x => (Math.abs(x) < 0.02 && s.q === 'abs' ? NaN : s.dF(x)), color: MORADO, guion: true, g: 4 }]
            : []),
          ...(Number.isNaN(s.m) ? [] : [{ f: x => s.fa + s.m * (x - s.A), color: s.h ? NARANJA : VERDE, g: 4 }]),
        ],
        puntos: [
          ...(Math.abs(s.fa) <= 4 ? [[s.A, s.fa, ROJO]] : []),
          ...(s.h && Math.abs(s.f(s.A + s.h)) <= 4 && s.A + s.h <= 4 ? [[s.A + s.h, s.f(s.A + s.h), ROJO]] : []),
          ...(s.d && Math.abs(s.D) <= 4 ? [[s.A, s.D, MORADO]] : []),
        ],
      });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        texto(F[s.q][0], 815, 70, 29, AZUL) +
        texto(s.h ? 'secante' : 'tangente', 815, 150, 24, s.h ? NARANJA : VERDE) +
        texto(Number.isNaN(s.m) ? 'no existe' : numero(s.m, 3), 815, 200, 44, s.h ? NARANJA : VERDE) +
        texto('pendiente', 815, 230, 20, GRIS) +
        (s.d
          ? texto('derivada', 815, 320, 24, MORADO) +
            texto(Number.isNaN(s.D) ? 'no existe' : numero(s.D, 3), 815, 360, 34, MORADO)
          : '')
      );
    },
    panel: s => ({
      cifra: [s.h ? 'Tasa de variación media' : 'Derivada', Number.isNaN(s.m) ? 'no existe' : numero(s.m, 3)],
      datos: [
        ['Punto', `(${numero(s.A, 1)}; ${numero(s.fa, 2)})`],
        ['h', s.h ? numero(s.h, 1) : '→ 0'],
      ],
      texto: Number.isNaN(s.m)
        ? 'Por la izquierda, la pendiente es −1 y, por la derecha, 1: no hay una tangente única.'
        : s.D > 0.001
          ? 'La función crece en ese punto.'
          : s.D < -0.001
            ? 'La función decrece en ese punto.'
            : 'Tangente horizontal.',
    }),
    misiones: [
      [
        'Junta los dos puntos hasta que la secante sea tangente, en a = 1 de la primera función.',
        'Lleva h a cero.',
        'La derivada de x² : 2 es x. En a = 1 vale 1.',
        s => s.q === 'cua' && s.A === 1 && !s.h,
      ],
      [
        'Encuentra un máximo de la función cúbica con la derivada.',
        'La tangente tiene que ser horizontal, y la función pasar de crecer a decrecer.',
        'En x = −1: la derivada, x² − 1, pasa de positiva a negativa.',
        s => s.q === 'cub' && !s.h && s.A === -1,
      ],
      [
        'Encuentra la función y el punto en los que no hay derivada.',
        'Busca un pico.',
        '|x| en 0: es continua, pero no derivable.',
        s => Number.isNaN(s.D) && !s.h,
      ],
      [
        'Con la gráfica de la derivada visible, encuentra dónde la función exponencial tiene pendiente 1.',
        'eᵃ : 2 = 1.',
        'En a = ln 2, casi 0,7.',
        s => s.q === 'exp' && s.d === 1 && !s.h && s.A === 0.7,
      ],
      [
        'En la función 2 sen x, encuentra el punto de inflexión del origen: pendiente máxima.',
        'Mira dónde la derivada tiene su punto más alto.',
        'Ahí cambia de curvatura: la segunda derivada vale 0.',
        s => s.q === 'sen' && s.A === 0 && !s.h,
      ],
    ],
  },
};
