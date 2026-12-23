import { rect, poli, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const ISO = (x, y, z, k, X, Y) => [X + (x - y) * k * 0.866, Y + (x + y) * k * 0.5 - z * k];

export default {
  titulo: 'Cuadrados y cubos',
  curso: '6.º',
  texto: 'Construye potencias con baldosas y con cubitos.',
  cursos: {
    6: [
      'Multiplicar un número por sí mismo es elevarlo al cuadrado: 5² = 5 × 5 = 25. Son las baldosas de un cuadrado de lado 5.',
      'Si lo multiplicas tres veces, es el cubo: 5³ = 5 × 5 × 5 = 125. Son los cubitos de un cubo de arista 5.',
    ],
    mas6: [
      [
        'Base y exponente',
        'En 5³, el 5 es la base y el 3, el exponente: dice cuántas veces se multiplica la base. No es 5 × 3.',
      ],
      ['La raíz cuadrada', 'Es el camino de vuelta: la raíz cuadrada de 49 es 7, porque 7² = 49.'],
    ],
  },
  lab: {
    pestana: 'La potencia',
    inicio: { n: 3, e: 2 },
    muestra: { n: 4, e: 3 },
    titular: {
      id: 'e',
      nombre: 'Potencia',
      opciones: [
        [2, 'Cuadrado'],
        [3, 'Cubo'],
      ],
    },
    mandos: [['n', 'Lado', 1, 10, 1, v => String(v)]],
    calcula: ({ n, e }) => ({ v: n ** e }),
    etiqueta: s => (s.e === 2 ? `Cuadrado de ${s.n} por ${s.n} baldosas` : `Cubo de ${s.n} cubitos de lado`),
    dibuja({ n, e }) {
      const f = rect(0, 0, 960, 480, '#f0fdfa');
      if (e === 2) {
        const k = 400 / 10,
          x = 480 - (n * k) / 2,
          y = 440 - n * k;
        return (
          f +
          serie(n * n, i =>
            rect(
              x + (i % n) * k + 1,
              y + Math.floor(i / n) * k + 1,
              k - 2,
              k - 2,
              (Math.floor(i / n) + (i % n)) % 2 ? '#5eead4' : '#14b8a6',
            ),
          ) +
          texto(n, x - 24, y + (n * k) / 2 + 8, 26) +
          texto(n, 480, y - 12, 26)
        );
      }
      const k = 22,
        Y = 230 - n * 0,
        p = (x, y, z) => ISO(x, y, z, k, 480, Y + (n > 6 ? 0 : 20)),
        cara = (a, b, c) =>
          serie(n * n, i => {
            const u = i % n,
              v = Math.floor(i / n);
            return poli([a(u, v), a(u + 1, v), a(u + 1, v + 1), a(u, v + 1)], b, { trazo: c, g: 1.5 });
          });
      return (
        f +
        cara((u, v) => p(u, v, n), '#99f6e4', '#0f766e') +
        cara((u, v) => p(u, n, v), '#2dd4bf', '#0f766e') +
        cara((u, v) => p(n, u, v), '#0d9488', '#134e4a') +
        texto(`${n} × ${n} × ${n}`, 150, 60, 28)
      );
    },
    panel: s => ({
      cifra: ['El resultado es', `${s.n}${s.e === 2 ? '²' : '³'} = ${numero(s.v)}`],
      texto: `Se calcula ${Array(s.e).fill(s.n).join(' × ')}.`,
      datos: [
        ['Al cuadrado', numero(s.n ** 2)],
        ['Al cubo', numero(s.n ** 3)],
      ],
    }),
    misiones: [
      [
        'Haz un cuadrado con 64 baldosas.',
        '¿Qué número por sí mismo da 64?',
        '8² = 64. Por eso la raíz cuadrada de 64 es 8.',
        s => s.e === 2 && s.v === 64,
      ],
      [
        'Haz un cubo de 27 cubitos.',
        'Pasa a «Cubo» y empieza por lados pequeños.',
        '3 × 3 × 3 = 27, como el cubo de Rubik.',
        s => s.e === 3 && s.v === 27,
      ],
      [
        'Construye el cubo de mil cubitos.',
        'Piensa en un decímetro cúbico, partido en centímetros.',
        '10³ = 1.000.',
        s => s.e === 3 && s.v === 1000,
      ],
      [
        'Vuelve a formar 64, pero ahora con un cubo.',
        'El lado es más pequeño que 8.',
        '4³ = 64 y 8² = 64. El 64 es cuadrado y cubo a la vez.',
        s => s.e === 3 && s.v === 64,
      ],
    ],
  },
};
