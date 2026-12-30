import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  NARANJA,
  rect,
  circ,
  linea,
  texto,
  flecha,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const G = Math.PI / 180;

export default {
  titulo: 'Suma de fuerzas',
  curso: '4.º',
  texto: 'Mueve dos fuerzas y encuentra la que hace lo mismo que las dos.',
  simulador: true,
  cursos: {
    4: [
      'Una fuerza es un vector: tiene módulo, dirección y sentido. Para sumar dos fuerzas se dibuja un paralelogramo; su diagonal es la resultante, la fuerza que hace lo mismo que las dos.',
      'Si las fuerzas son perpendiculares, la resultante se calcula con el teorema de Pitágoras. Si la resultante es cero, el cuerpo está en equilibrio.',
    ],
    mas4: [
      [
        'Componentes',
        'Una fuerza F con un ángulo α se descompone en Fx = F·cos α y Fy = F·sen α. Para sumar varias fuerzas, se suman por separado las x y las y.',
      ],
      [
        'Las leyes de Newton',
        'Si la resultante es cero, el cuerpo sigue como estaba: quieto o a velocidad constante. Si no, acelera: F = m·a.',
      ],
    ],
  },
  lab: {
    pestana: 'La resultante',
    inicio: { a: 30, p: 0, b: 40, q: 60, ver: 1 },
    muestra: { a: 40, p: 10, b: 35, q: 80 },
    mandos: [
      ['a', 'Fuerza azul', 0, 60, 5, 'N'],
      ['p', 'Dirección de la azul', 0, 355, 5, '°'],
      ['b', 'Fuerza naranja', 0, 60, 5, 'N'],
      ['q', 'Dirección de la naranja', 0, 355, 5, '°'],
    ],
    calcula(E) {
      const ax = E.a * Math.cos(E.p * G),
        ay = E.a * Math.sin(E.p * G),
        bx = E.b * Math.cos(E.q * G),
        by = E.b * Math.sin(E.q * G),
        x = ax + bx,
        y = ay + by;
      return { ax, ay, bx, by, x, y, r: Math.hypot(x, y), an: (Math.atan2(y, x) / G + 360) % 360 };
    },
    mueve(E, pieza, x, y) {
      const u = (x - 480) / 3.6,
        v = (245 - y) / 3.6,
        m = Math.max(0, Math.min(60, Math.round(Math.hypot(u, v) / 5) * 5)),
        g = (Math.round(Math.atan2(v, u) / G / 5) * 5 + 360) % 360;
      if (pieza === 'a') {
        E.a = m;
        E.p = g;
      } else if (pieza === 'b') {
        E.b = m;
        E.q = g;
      }
    },
    toca: (E, x, y) =>
      [
        ['a', E.a, E.p],
        ['b', E.b, E.q],
      ]
        .map(([k, m, g]) => [Math.hypot(480 + m * 3.6 * Math.cos(g * G) - x, 245 - m * 3.6 * Math.sin(g * G) - y), k])
        .filter(([d]) => d < 45)
        .sort((m, n) => m[0] - n[0])[0]?.[1],
    etiqueta: s => `Resultante de ${numero(s.r, 1)} newtons`,
    dibuja(s) {
      const X = v => 480 + v * 3.6,
        Y = v => 245 - v * 3.6;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        serie(27, i => segmento(i * 36 + 12, 0, i * 36 + 12, 480, '#e2e8f0', 1.5)) +
        serie(14, i => segmento(0, i * 36 - 7, 960, i * 36 - 7, '#e2e8f0', 1.5)) +
        linea(
          [
            [X(s.ax), Y(s.ay)],
            [X(s.x), Y(s.y)],
            [X(s.bx), Y(s.by)],
          ],
          GRIS,
          3,
          { guion: true },
        ) +
        flecha(480, 245, X(s.x), Y(s.y), VERDE, 10) +
        flecha(480, 245, X(s.ax), Y(s.ay), AZUL, 7) +
        flecha(480, 245, X(s.bx), Y(s.by), NARANJA, 7) +
        circ(480, 245, 15, TINTA) +
        texto(s.r < 0.5 ? 'En equilibrio' : `Resultante: ${numero(s.r, 1)} N`, 24, 40, 26, VERDE, 'start')
      );
    },
    nota: 'Arrastra la punta de una flecha o usa los mandos. Los ángulos se cuentan desde la derecha y hacia arriba.',
    panel: s => ({
      cifra: ['Resultante', `${numero(s.r, 1)} N`],
      datos: [
        ['Dirección', s.r < 0.5 ? 'ninguna' : `${numero(s.an, 0)}°`],
        ['Componente horizontal', `${numero(s.x, 1)} N`],
        ['Componente vertical', `${numero(s.y, 1)} N`],
      ],
    }),
    misiones: [
      [
        'Con 30 N y 40 N, consigue la resultante más grande posible.',
        'Haz que tiren en el mismo sentido.',
        '30 + 40 = 70. Solo se suman así cuando van juntas.',
        s => s.a === 30 && s.b === 40 && s.r > 69.9,
      ],
      [
        'Con 30 N y 40 N, consigue 50 N.',
        'Forma un ángulo recto.',
        'Pitágoras: 30² + 40² = 50².',
        s => [s.a, s.b].sort().join() === '30,40' && Math.abs(s.r - 50) < 0.01,
      ],
      [
        'Deja el cuerpo en equilibrio con dos fuerzas distintas de cero.',
        'Igual de fuertes y en sentidos contrarios.',
        'La resultante es cero: no acelera.',
        s => s.a > 0 && s.b > 0 && s.r < 0.01,
      ],
      [
        'Con dos fuerzas iguales, consigue una resultante igual de grande que cada una.',
        'Prueba con ángulos de más de 90 grados entre ellas.',
        'Pasa con 120 grados: se forman triángulos equiláteros.',
        s => s.a >= 20 && s.a === s.b && Math.abs(s.r - s.a) < 0.1,
      ],
    ],
  },
};
