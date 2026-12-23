import {
  TINTA,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  elipse,
  camino,
  poli,
  texto,
  grafica,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Optimización',
  curso: '2.º',
  texto: 'Fabrica la caja con más volumen y la lata que gasta menos.',
  cursos: {
    2: [
      'Optimizar es encontrar el máximo o el mínimo de algo. Se escribe la función que interesa, se usa la condición del enunciado para dejarla con una sola variable, se deriva y se iguala a 0.',
      'Después hay que comprobar que es máximo o mínimo, con la segunda derivada o con el signo de la primera, y mirar también los extremos del intervalo.',
      'En la caja, V(x) = x(A − 2x)(B − 2x). En la lata, con volumen fijo V, la chapa es S(r) = 2πr² + 2V/r, y el mínimo sale cuando la altura es igual al diámetro.',
    ],
    mas2: [
      [
        'Por qué las latas no son así',
        'Las latas reales son algo más altas: el fondo y la tapa son más gruesos, se desperdicia chapa al cortar círculos y tienen que caber en la mano.',
      ],
      [
        'La naturaleza también optimiza',
        'La luz sigue el camino que tarda menos. Una pompa de jabón toma la forma de menor superficie: la esfera.',
      ],
    ],
  },
  lab: {
    pestana: 'El problema',
    inicio: { q: 'caja', x: 1, A: 30, B: 20, r: 2, V: 330 },
    muestra: { x: 4 },
    titular: {
      id: 'q',
      nombre: 'Problema',
      opciones: [
        ['caja', 'La caja'],
        ['lata', 'La lata'],
      ],
    },
    mandos: [
      ['x', 'Corte de las esquinas, x', 0, 15, 0.1, 'cm', s => s.q === 'caja'],
      ['A', 'Largo del cartón', 20, 40, 5, 'cm', s => s.q === 'caja'],
      ['B', 'Ancho del cartón', 15, 30, 5, 'cm', s => s.q === 'caja'],
      ['r', 'Radio de la lata, r', 1.5, 8, 0.1, 'cm', s => s.q === 'lata'],
      {
        id: 'V',
        nombre: 'Capacidad',
        opciones: [
          [330, '330 ml'],
          [500, '500 ml'],
          [1000, '1 litro'],
        ],
        si: s => s.q === 'lata',
      },
    ],
    calcula(E) {
      if (E.q === 'caja') {
        const m = Math.min(E.A, E.B) / 2,
          x = Math.min(E.x, m),
          f = t => t * (E.A - 2 * t) * (E.B - 2 * t),
          o = (E.A + E.B - Math.sqrt(E.A ** 2 - E.A * E.B + E.B ** 2)) / 6;
        return { x, f, v: f(x), d: E.A * E.B - 4 * (E.A + E.B) * x + 12 * x * x, o, vo: f(o), M: m, X: x };
      }
      const f = r => 2 * Math.PI * r * r + (2 * E.V) / r,
        o = Math.cbrt(E.V / 2 / Math.PI);
      return {
        f,
        v: f(E.r),
        d: 4 * Math.PI * E.r - (2 * E.V) / E.r ** 2,
        o,
        vo: f(o),
        h: E.V / Math.PI / E.r ** 2,
        M: 8,
        X: E.r,
      };
    },
    etiqueta: s =>
      s.q === 'caja'
        ? `Caja de ${numero(s.v, 0)} centímetros cúbicos`
        : `Lata que gasta ${numero(s.v, 1)} centímetros cuadrados`,
    dibuja(s) {
      const caja = s.q === 'caja',
        top = caja ? s.vo * 1.15 : Math.max(s.f(1.5), s.f(8)) * 1.05,
        p = 10 ** Math.floor(Math.log10(top)),
        paso = top / p > 5 ? 2 * p : top / p > 2 ? p : p / 2,
        g = grafica({
          x: 520,
          y: 30,
          w: 410,
          h: 380,
          ejeX: [0, caja ? s.M : 8, caja ? (s.M > 10 ? 3 : 2) : 1, caja ? 'x (cm)' : 'r (cm)'],
          ejeY: [0, Math.ceil(top / paso) * paso, paso, caja ? 'V (cm³)' : 'S (cm²)'],
          curvas: [
            { f: t => (!caja && t < 1.5 ? NaN : s.f(t)), color: AZUL },
            { f: t => s.v + s.d * (t - s.X), color: NARANJA, g: 3 },
          ],
          puntos: [[s.X, s.v, ROJO]],
        });
      let d;
      if (caja) {
        const k = 5,
          w = s.A * k,
          h = s.B * k,
          c = s.x * k,
          X = 50,
          Y = 24;
        d =
          rect(X, Y, w, h, '#fed7aa', { trazo: TINTA }) +
          [
            [0, 0],
            [w - c, 0],
            [0, h - c],
            [w - c, h - c],
          ]
            .map(([a, b]) => rect(X + a, Y + b, c, c, '#fff', { trazo: ROJO, guion: true }))
            .join('') +
          rect(X + c, Y + c, w - 2 * c, h - 2 * c, '#fdba74', { trazo: TINTA, guion: true });
        const L = (s.A - 2 * s.x) * 5,
          P = (s.B - 2 * s.x) * 2.2,
          H = s.x * 5,
          bx = 60,
          by = 440;
        d +=
          poli(
            [
              [bx, by],
              [bx + L, by],
              [bx + L + P, by - P * 0.6],
              [bx + P, by - P * 0.6],
            ],
            '#fb923c',
            { trazo: TINTA },
          ) +
          poli(
            [
              [bx, by],
              [bx + L, by],
              [bx + L, by - H],
              [bx, by - H],
            ],
            '#fdba74',
            { trazo: TINTA, op: 0.75 },
          ) +
          poli(
            [
              [bx + L, by],
              [bx + L + P, by - P * 0.6],
              [bx + L + P, by - P * 0.6 - H],
              [bx + L, by - H],
            ],
            '#ea9a55',
            { trazo: TINTA, op: 0.75 },
          );
      } else {
        const k = Math.min(17, 380 / (s.h + s.r * 0.6)),
          r = s.r * k,
          h = s.h * k,
          x = 230,
          y = 240 + h / 2;
        d =
          camino(`M${x - r} ${y - h}V${y}A${r} ${r * 0.28} 0 0 0 ${x + r} ${y}V${y - h}Z`, '#fca5a5', {
            trazo: TINTA,
            g: 3,
          }) +
          elipse(x, y - h, r, r * 0.28, '#e2e8f0', { trazo: TINTA, g: 3 }) +
          texto(`altura ${numero(s.h, 1)} cm`, x, 466, 22);
      }
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        d +
        g +
        texto(
          caja ? `${numero(s.v, 0)} cm³` : `${numero(s.v, 1)} cm²`,
          725,
          474,
          28,
          Math.abs(s.X - s.o) <= 0.05 ? VERDE : AZUL,
        )
      );
    },
    nota: 'La recta naranja es la tangente. En el óptimo es horizontal.',
    dice: s =>
      Math.abs(s.X - s.o) <= 0.05
        ? 'La derivada vale casi 0: es el óptimo.'
        : s.d > 0
          ? 'Derivada positiva: la función crece.'
          : 'Derivada negativa: la función decrece.',
    panel: s => ({
      cifra: [s.q === 'caja' ? 'Volumen' : 'Chapa', s.q === 'caja' ? `${numero(s.v, 0)} cm³` : `${numero(s.v, 1)} cm²`],
      datos: [
        ['Derivada', numero(s.d, 1)],
        ...(s.q === 'lata'
          ? [['Altura : diámetro', numero(s.h / 2 / s.r, 2)]]
          : [['Alto de la caja', `${numero(s.x, 1)} cm`]]),
      ],
    }),
    misiones: [
      [
        'Con el cartón de 30 × 20, corta las esquinas para que la caja tenga el mayor volumen.',
        'Busca la tangente horizontal.',
        'x ≈ 3,9 cm, y caben 1.056 cm³. La otra solución de la ecuación no tiene sentido: no cabe.',
        s => s.q === 'caja' && s.A === 30 && s.B === 20 && Math.abs(s.x - s.o) <= 0.05,
      ],
      [
        'Con un cartón cuadrado, encuentra el corte óptimo y compáralo con el lado.',
        'Prueba con 30 × 30.',
        'Siempre es la sexta parte del lado.',
        s => s.q === 'caja' && s.A === s.B && Math.abs(s.x - s.o) <= 0.05,
      ],
      [
        'Diseña la lata de 330 ml que gasta menos chapa.',
        'Mueve el radio hasta que la derivada sea casi 0.',
        'r ≈ 3,7 cm: la altura es igual al diámetro.',
        s => s.q === 'lata' && s.V === 330 && Math.abs(s.r - s.o) <= 0.05,
      ],
      [
        'Haz una lata de 330 ml como las de refresco, con la altura casi el doble que el diámetro, y mira cuánta chapa más gasta.',
        'Un radio cercano a 3.',
        'Solo un 5 % más o menos: cerca del mínimo, la curva es casi plana.',
        s => s.q === 'lata' && s.V === 330 && s.h / 2 / s.r > 1.7 && s.h / 2 / s.r < 2.1,
      ],
    ],
  },
};
