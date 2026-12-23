import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Identidades notables',
  curso: '2.º y 3.º',
  texto: 'Corta un cuadrado y descubre de dónde sale cada fórmula.',
  cursos: {
    2: [
      'El cuadrado de una suma no es la suma de los cuadrados. (a + b)² = a² + 2ab + b². Falta el doble del producto.',
      'Se ve con un cuadrado de lado a + b: dentro hay dos cuadrados y dos rectángulos iguales.',
    ],
    3: [
      'El cuadrado de una resta es (a − b)² = a² − 2ab + b². La suma por la diferencia es (a + b)(a − b) = a² − b².',
      'También sirven al revés, para factorizar: x² + 6x + 9 = (x + 3)².',
    ],
    mas3: [['Cálculo mental', '102² = 100² + 2 · 100 · 2 + 2² = 10.404. Y 21 × 19 = 20² − 1² = 399.']],
  },
  lab: {
    pestana: 'Las áreas',
    inicio: { q: 'suma', a: 5, b: 2 },
    muestra: { a: 6, b: 3 },
    titular: {
      id: 'q',
      nombre: 'Identidad',
      opciones: [
        ['suma', '(a + b)²'],
        ['resta', '(a − b)²'],
        ['dif', '(a + b)(a − b)'],
      ],
    },
    mandos: [
      ['a', 'a', 2, 100, 1, '', s => s.q !== ''],
      ['b', 'b', 1, 20, 1, ''],
    ],
    calcula: ({ q, a, b }) => ({
      r: q === 'suma' ? (a + b) ** 2 : q === 'resta' ? (a - b) ** 2 : (a + b) * (a - b),
      vale: q === 'suma' || b < a,
    }),
    etiqueta: s => `Áreas con a = ${s.a} y b = ${s.b}`,
    dibuja(s) {
      const { a, b, q } = s,
        r = (x, y, w, h, c, t, k = 1) =>
          rect(x, y, w, h, c, { trazo: TINTA }) +
          (Math.min(w, h) > 26 && t
            ? texto(t, x + w / 2, y + h / 2 + 8, Math.min(26, (w / t.length) * 1.5, h * 0.7))
            : '');
      let d = '';
      if (!s.vale) d = texto('Aquí a tiene que ser mayor que b', 300, 240, 26, ROJO);
      else if (q === 'suma') {
        const k = 380 / (a + b),
          A = a * k,
          B = b * k;
        d =
          r(90, 40, A, A, '#7dd3fc', 'a²') +
          r(90 + A, 40, B, A, '#fdba74', 'ab') +
          r(90, 40 + A, A, B, '#fdba74', 'ab') +
          r(90 + A, 40 + A, B, B, '#86efac', 'b²') +
          texto('a', 90 + A / 2, 30, 24) +
          texto('b', 90 + A + B / 2, 30, 24);
      } else if (q === 'resta') {
        const k = 380 / a,
          A = a * k,
          B = b * k;
        d =
          r(90, 40, A - B, A - B, '#7dd3fc', '(a − b)²') +
          r(90 + A - B, 40, B, A - B, '#fecaca', 'quitas') +
          r(90, 40 + A - B, A - B, B, '#fecaca', 'quitas') +
          r(90 + A - B, 40 + A - B, B, B, '#fca5a5', 'b²') +
          texto('a', 74, 240, 24) +
          texto('b', 90 + A - B / 2, 30, 24);
      } else {
        const k = Math.min(380 / a, 480 / (a + b)),
          A = a * k,
          B = b * k;
        d =
          r(60, 40, A, A - B, '#7dd3fc', 'a·(a − b)') +
          r(60 + A, 40, B, A - B, '#fdba74', 'b·(a − b)') +
          (B > 3
            ? rect(60, 40 + A - B, A - B, B, '#fdba74', { trazo: TINTA, op: 0.35, guion: true }) +
              texto('este trozo estaba aquí', 60 + (A - B) / 2, Math.min(462, 40 + A + 24), 18, GRIS)
            : '');
      }
      const f = {
          suma: [`${a}²`, `2 · ${a} · ${b}`, `${b}²`],
          resta: [`${a}²`, `− 2 · ${a} · ${b}`, `${b}²`],
          dif: [`${a}²`, `− ${b}²`],
        }[q],
        v = { suma: [a * a, 2 * a * b, b * b], resta: [a * a, -2 * a * b, b * b], dif: [a * a, -b * b] }[q];
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        d +
        f
          .map(
            (t, i) =>
              texto(t, 700, 110 + i * 54, 28) +
              texto(numero(v[i], 0), 910, 110 + i * 54, 28, [AZUL, NARANJA, VERDE][i], 'end'),
          )
          .join('') +
        segmento(590, 260, 920, 260, TINTA, 3) +
        texto(numero(s.r, 0), 910, 308, 40, TINTA, 'end') +
        (q === 'suma' ? texto(`Si solo sumas los cuadrados: ${numero(a * a + b * b, 0)}`, 750, 380, 21, ROJO) : '')
      );
    },
    panel: s => ({
      cifra: [
        { suma: `(${s.a} + ${s.b})²`, resta: `(${s.a} − ${s.b})²`, dif: `(${s.a} + ${s.b})(${s.a} − ${s.b})` }[s.q],
        numero(s.r, 0),
      ],
      texto: {
        suma: '(a + b)² = a² + 2ab + b²',
        resta: '(a − b)² = a² − 2ab + b². Al quitar las dos tiras, quitas b² dos veces: hay que devolverlo una.',
        dif: '(a + b)(a − b) = a² − b². Cortas la tira y la pones al lado.',
      }[s.q],
    }),
    misiones: [
      [
        'Calcula 13² con la primera fórmula: usa a = 10.',
        '13 = 10 + 3.',
        '100 + 60 + 9 = 169.',
        s => s.q === 'suma' && s.a === 10 && s.b === 3,
      ],
      [
        'Haz que los dos rectángulos naranjas juntos valgan lo mismo que a².',
        '2ab = a².',
        'Pasa cuando a es el doble de b.',
        s => s.q === 'suma' && s.a === 2 * s.b,
      ],
      [
        'Calcula 98² con la segunda.',
        '98 = 100 − 2.',
        '10.000 − 400 + 4 = 9.604.',
        s => s.q === 'resta' && s.a === 100 && s.b === 2,
      ],
      [
        'Calcula 23 × 17 con la tercera.',
        'Busca el número que está en medio.',
        '20² − 3² = 391.',
        s => s.q === 'dif' && s.a === 20 && s.b === 3,
      ],
    ],
  },
};
