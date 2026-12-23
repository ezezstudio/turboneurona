import { GRIS, AZUL, NARANJA, rect, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Sucesiones',
  curso: '3.º',
  texto: 'Compara una progresión aritmética con una geométrica.',
  cursos: {
    3: [
      'Una sucesión es una lista ordenada de números. En una progresión aritmética se suma siempre lo mismo, la diferencia: 3, 5, 7, 9… Su término general es aₙ = a₁ + (n − 1)·d.',
      'En una geométrica se multiplica siempre por lo mismo, la razón: 3, 6, 12, 24… Su término general es aₙ = a₁·rⁿ⁻¹.',
    ],
    mas3: [
      [
        'Gauss y la suma',
        'Para sumar del 1 al 100, junta el primero con el último: 101, cincuenta veces. Sₙ = (a₁ + aₙ)·n : 2.',
      ],
      [
        'El tablero de ajedrez',
        'Un grano en la primera casilla, dos en la segunda, cuatro en la tercera… En las 64 casillas hay más de 18 trillones de granos.',
      ],
    ],
  },
  lab: {
    pestana: 'Las dos listas',
    inicio: { a: 2, d: 5, r: 1.5, n: 8 },
    muestra: { d: 8, r: 1.5, n: 10 },
    mandos: [
      ['a', 'Primer término', 1, 10, 1, ''],
      ['d', 'Diferencia de la aritmética', -5, 20, 1, ''],
      ['r', 'Razón de la geométrica', 0.5, 3, 0.1, ''],
      ['n', 'Número de términos', 3, 20, 1, ''],
    ],
    calcula(E) {
      const A = Array.from({ length: E.n }, (_, i) => E.a + i * E.d),
        G = Array.from({ length: E.n }, (_, i) => E.a * E.r ** i),
        s = l => l.reduce((p, q) => p + q, 0);
      return { A, G, sa: s(A), sg: s(G), cruce: G.findIndex((g, i) => i > 0 && g > A[i]) + 1 };
    },
    etiqueta: s =>
      `El término ${s.n} es ${numero(s.A.at(-1), 1)} en la aritmética y ${numero(s.G.at(-1), 1)} en la geométrica`,
    dibuja(s) {
      const M = Math.max(...s.A, ...s.G, 10),
        m = Math.min(0, ...s.A),
        y0 = 400 + (m < 0 ? (m / (M - m)) * 340 : 0),
        k = 340 / (M - m),
        w = 820 / s.n,
        c = v => (Math.abs(v) >= 1e4 ? numero(v / 1000, 0) + 'k' : numero(v, Math.abs(v) < 100 && v % 1 ? 1 : 0));
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        segmento(60, y0, 920, y0, GRIS, 3) +
        s.A.map((v, i) => rect(70 + i * w, v >= 0 ? y0 - v * k : y0, w * 0.38, Math.abs(v) * k, AZUL)).join('') +
        s.G.map((v, i) => rect(70 + i * w + w * 0.42, y0 - v * k, w * 0.38, v * k, NARANJA)).join('') +
        serie(s.n, i => texto(i + 1, 70 + i * w + w * 0.4, 432, 19, GRIS)) +
        texto(`aritmética: ${s.A.slice(0, 5).map(c).join(', ')}…`, 80, 40, 22, AZUL, 'start') +
        texto(`geométrica: ${s.G.slice(0, 5).map(c).join(', ')}…`, 80, 70, 22, NARANJA, 'start') +
        texto('número de término', 920, 462, 18, GRIS, 'end')
      );
    },
    panel: s => ({
      datos: [
        [`Término ${s.n}, aritmética`, numero(s.A.at(-1), 1)],
        [`Término ${s.n}, geométrica`, numero(s.G.at(-1), 1)],
        ['Suma, aritmética', numero(s.sa, 1)],
        ['Suma, geométrica', numero(s.sg, 1)],
      ],
      texto:
        s.cruce > 1
          ? `La geométrica pasa a la aritmética en el término ${s.cruce}.`
          : 'En estos términos, la geométrica no adelanta a la aritmética.',
    }),
    misiones: [
      [
        'Haz que el término 10 de la aritmética sea 47, empezando en 2.',
        'Hay nueve saltos entre el primero y el décimo.',
        '45 : 9 = 5 de diferencia.',
        s => s.n === 10 && s.a === 2 && s.A[9] === 47,
      ],
      [
        'Suma los 20 primeros números naturales.',
        'Empieza en 1 con diferencia 1.',
        '210: diez parejas de 21.',
        s => s.a === 1 && s.d === 1 && s.n === 20,
      ],
      [
        'Haz una geométrica que se vaya acercando a cero.',
        '¿Por qué número hay que multiplicar?',
        'Con una razón menor que 1. Así se reparte media tarta, y luego media de la media…',
        s => s.r < 1,
      ],
      [
        'Con una diferencia de 20, haz que la geométrica adelante a la aritmética antes del término 8.',
        'Sube la razón.',
        'Lo que crece multiplicando siempre acaba ganando a lo que crece sumando.',
        s => s.d === 20 && s.cruce > 1 && s.cruce < 8,
      ],
    ],
  },
};
