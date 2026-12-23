import { TINTA, VERDE, ROJO, rect, poli, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'El teorema de Pitágoras',
  curso: '1.º a 3.º',
  texto: 'Cambia los catetos y compara los tres cuadrados.',
  cursos: {
    1: [
      'En un triángulo rectángulo, los lados que forman el ángulo recto se llaman catetos y el lado largo, hipotenusa.',
      'El cuadrado hecho sobre la hipotenusa tiene la misma área que los otros dos juntos: a² + b² = c².',
    ],
    2: [
      'Con dos lados puedes calcular el tercero. Para la hipotenusa, c = √(a² + b²). Para un cateto, a = √(c² − b²).',
      'Sirve para la diagonal de un rectángulo, la altura de un triángulo isósceles o una escalera apoyada.',
    ],
    3: [
      'Si los lados de un triángulo cumplen a² + b² = c², es rectángulo. Si c² es mayor, es obtusángulo; si es menor, acutángulo.',
      'La distancia entre dos puntos del plano también es un Pitágoras.',
    ],
    mas3: [
      [
        'Ternas pitagóricas',
        'Son tres números enteros que lo cumplen: 3, 4 y 5; 5, 12 y 13; 8, 15 y 17. Los múltiplos también valen.',
      ],
    ],
  },
  lab: {
    pestana: 'Las áreas',
    inicio: { a: 2, b: 5, g: 90 },
    muestra: { a: 3, b: 4 },
    mandos: [
      ['a', 'Un lado', 1, 15, 1, ''],
      ['b', 'Otro lado', 1, 15, 1, ''],
      ['g', 'Ángulo entre los dos', 45, 135, 5, '°'],
    ],
    calcula({ a, b, g }) {
      const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((g * Math.PI) / 180));
      return { c, s: a * a + b * b, r: Math.abs(c - Math.round(c)) < 1e-9 };
    },
    etiqueta: s => `Triángulo de lados ${s.a}, ${s.b} y ${numero(s.c, 2)}`,
    dibuja(s) {
      const q = (s.g * Math.PI) / 180,
        C = [0, 0],
        A = [s.b, 0],
        B = [s.a * Math.cos(q), s.a * Math.sin(q)],
        cuad = (p, r, sg) => {
          const n = [(r[1] - p[1]) * sg, (p[0] - r[0]) * sg];
          return [p, r, [r[0] + n[0], r[1] + n[1]], [p[0] + n[0], p[1] + n[1]]];
        },
        Q = [cuad(C, A, 1), cuad(C, B, -1), cuad(A, B, 1)],
        T = Q.flat(),
        x0 = Math.min(...T.map(p => p[0])),
        x1 = Math.max(...T.map(p => p[0])),
        y0 = Math.min(...T.map(p => p[1])),
        y1 = Math.max(...T.map(p => p[1])),
        k = Math.min(560 / (x1 - x0), 440 / (y1 - y0)),
        P = ([x, y]) => [30 + (x - x0) * k, 460 - (y - y0) * k],
        col = ['#7dd3fc', '#fdba74', '#86efac'],
        v = [s.b * s.b, s.a * s.a, s.c * s.c];
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        Q.map((f, i) => {
          const m = P([f.reduce((t, p) => t + p[0], 0) / 4, f.reduce((t, p) => t + p[1], 0) / 4]),
            l = Math.sqrt(v[i]) * k;
          return (
            poli(f.map(P), col[i], { trazo: TINTA }) +
            (l > 34 ? texto(numero(v[i], 1), m[0], m[1] + 8, Math.min(34, l * 0.34)) : '')
          );
        }).join('') +
        poli([C, A, B].map(P), '#fff', { trazo: TINTA, g: 5 }) +
        texto(`${s.a}² + ${s.b}² = ${s.s}`, 780, 140, 30) +
        texto(`c² = ${numero(s.c ** 2, 1)}`, 780, 190, 30, VERDE) +
        texto(
          s.g === 90 ? 'Son iguales' : s.g > 90 ? 'c² es mayor' : 'c² es menor',
          780,
          250,
          26,
          s.g === 90 ? VERDE : ROJO,
        ) +
        texto(`c = ${numero(s.c, 2)}`, 780, 330, 34)
      );
    },
    panel: s => ({
      cifra: ['Tercer lado', numero(s.c, 2)],
      datos: [
        ['Suma de los cuadrados', s.s],
        ['Cuadrado del tercero', numero(s.c ** 2, 1)],
      ],
      texto:
        s.g === 90
          ? 'Con un ángulo recto, las dos áreas pequeñas llenan la grande.'
          : 'Sin ángulo recto, el teorema no se cumple.',
    }),
    misiones: [
      [
        'Haz un triángulo rectángulo con los tres lados enteros.',
        'Prueba con 3 y 4.',
        '9 + 16 = 25: la hipotenusa mide 5.',
        s => s.g === 90 && s.r,
      ],
      [
        'Encuentra otro que no sea 3, 4 y 5 ni un múltiplo suyo.',
        'Prueba con 5 y con 8.',
        '5, 12 y 13, o bien 8, 15 y 17.',
        s => s.g === 90 && s.r && s.a / s.b !== 0.75 && s.b / s.a !== 0.75,
      ],
      [
        'Un cable va desde lo alto de un poste de 6 metros hasta un punto del suelo a 8 metros del pie. ¿Cuánto mide?',
        'Es la hipotenusa de catetos 6 y 8.',
        '10 metros. Es la terna 3, 4, 5 por dos.',
        s => s.g === 90 && [s.a, s.b].sort().join() === '6,8',
      ],
      [
        'Haz un triángulo con c² mayor que la suma, y que c sea entero.',
        'Abre el ángulo por encima de 90. Prueba 3 y 5 con 120 grados.',
        '3, 5 y 7: es obtusángulo.',
        s => s.g > 90 && s.r,
      ],
    ],
  },
};
