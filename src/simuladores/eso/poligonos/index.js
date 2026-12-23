import { TINTA, AZUL, ROJO, rect, poli, linea, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const NOM = {
  3: 'Triángulo equilátero',
  4: 'Cuadrado',
  5: 'Pentágono',
  6: 'Hexágono',
  7: 'Heptágono',
  8: 'Octógono',
  9: 'Eneágono',
  10: 'Decágono',
  11: 'Undecágono',
  12: 'Dodecágono',
};

export default {
  titulo: 'Polígonos: ángulos y áreas',
  curso: '1.º',
  texto: 'Añade lados y descubre las fórmulas partiendo en triángulos.',
  cursos: {
    1: [
      'Un polígono regular tiene todos los lados y todos los ángulos iguales. Desde un vértice se puede partir en n − 2 triángulos. Como cada triángulo suma 180°, los ángulos suman 180° · (n − 2).',
      'La apotema va del centro a la mitad de un lado. El área es perímetro por apotema, entre dos.',
    ],
    mas1: [
      [
        'Hacia el círculo',
        'Con muchos lados, el polígono casi es una circunferencia. Arquímedes usó uno de 96 lados para acercarse a π.',
      ],
      [
        'Embaldosar',
        'Solo tres polígonos regulares llenan el suelo sin dejar huecos: el triángulo, el cuadrado y el hexágono. Su ángulo cabe justo en 360°.',
      ],
    ],
  },
  lab: {
    pestana: 'El polígono',
    inicio: { n: 4, l: 4, v: 'a' },
    muestra: { n: 6 },
    titular: {
      id: 'v',
      nombre: 'Parte en triángulos',
      opciones: [
        ['a', 'Desde un vértice'],
        ['c', 'Desde el centro'],
      ],
    },
    mandos: [
      ['n', 'Lados', 3, 12, 1, ''],
      ['l', 'Longitud del lado', 1, 10, 1, 'cm'],
    ],
    calcula: ({ n, l }) => {
      const ap = l / 2 / Math.tan(Math.PI / n);
      return { suma: 180 * (n - 2), an: (180 * (n - 2)) / n, ce: 360 / n, ap, P: n * l, A: (n * l * ap) / 2 };
    },
    etiqueta: s => `${NOM[s.n]} de lado ${s.l}`,
    dibuja(s) {
      const R = 195,
        p = Array.from({ length: s.n }, (_, i) => {
          const q = ((i + 0.5) / s.n) * 2 * Math.PI + Math.PI / 2;
          return [300 + R * Math.cos(q), 240 + R * Math.sin(q)];
        }),
        T = ['#7dd3fc', '#fdba74', '#86efac', '#ddd6fe', '#fde68a', '#fecaca'],
        tri =
          s.v === 'a'
            ? Array.from({ length: s.n - 2 }, (_, i) => [p[0], p[i + 1], p[i + 2]])
            : p.map((q, i) => [[300, 240], q, p[(i + 1) % s.n]]),
        m = [(p[0][0] + p[s.n - 1][0]) / 2, (p[0][1] + p[s.n - 1][1]) / 2];
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        tri.map((t, i) => poli(t, T[i % 6], { trazo: '#fff' })).join('') +
        poli(p, 'none', { trazo: TINTA, g: 6 }) +
        (s.v === 'c'
          ? linea([[300, 240], m], ROJO, 5) + texto('apotema', 312, (240 + m[1]) / 2 + 6, 20, ROJO, 'start')
          : '') +
        texto(NOM[s.n], 760, 90, 28) +
        (s.v === 'a'
          ? texto(`${s.n - 2} ${s.n === 3 ? 'triángulo' : 'triángulos'} × 180°`, 760, 170, 28) +
            texto(`Suma: ${s.suma}°`, 760, 220, 34, AZUL) +
            texto(`Cada ángulo: ${numero(s.an, 1)}°`, 760, 270, 28)
          : texto(`Apotema: ${numero(s.ap, 2)} cm`, 760, 170, 26, ROJO) +
            texto(`Perímetro: ${s.P} cm`, 760, 215, 26) +
            texto(`Área: ${numero(s.A, 1)} cm²`, 760, 275, 36, AZUL))
      );
    },
    panel: s => ({
      datos: [
        ['Suma de los ángulos', `${s.suma}°`],
        ['Cada ángulo', `${numero(s.an, 1)}°`],
        ['Ángulo central', `${numero(s.ce, 1)}°`],
        ['Diagonales', (s.n * (s.n - 3)) / 2],
        ['Área', `${numero(s.A, 1)} cm²`],
      ],
    }),
    misiones: [
      [
        'Encuentra el polígono cuyos ángulos suman 720 grados.',
        '720 : 180 da el número de triángulos.',
        'Cuatro triángulos: es el hexágono.',
        s => s.suma === 720,
      ],
      [
        'Encuentra uno con ángulos de 144 grados.',
        'Cuantos más lados, más abierto.',
        'El decágono.',
        s => s.an === 144,
      ],
      [
        'Haz un hexágono de 24 cm de perímetro y míralo partido desde el centro.',
        'Divide el perímetro entre los lados.',
        'Son seis triángulos equiláteros: el lado mide lo mismo que el radio.',
        s => s.n === 6 && s.l === 4 && s.v === 'c',
      ],
      [
        'Con un perímetro de 24 cm, encuentra el polígono con más área.',
        'Compara el triángulo de lado 8, el cuadrado de 6, el octógono de 3…',
        'El de 12 lados. A igual perímetro, cuanto más se parece al círculo, más área.',
        s => s.P === 24 && s.n === 12,
      ],
    ],
  },
};
