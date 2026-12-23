import {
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

export default {
  titulo: 'Vectores y producto escalar',
  curso: '1.º',
  texto: 'Mueve dos vectores y mide su ángulo, su proyección y su área.',
  cursos: {
    1: [
      'Un vector tiene módulo, dirección y sentido. En coordenadas, u = (u₁, u₂) y su módulo es √(u₁² + u₂²).',
      'El producto escalar es u · v = u₁v₁ + u₂v₂ = |u||v| cos α. Vale 0 si los vectores son perpendiculares, es positivo si el ángulo es agudo y negativo si es obtuso.',
      'La proyección de u sobre v mide (u · v) : |v|. El área del paralelogramo que forman es |u₁v₂ − u₂v₁|.',
    ],
    mas1: [
      [
        'El trabajo',
        'En Física, el trabajo es el producto escalar de la fuerza y el desplazamiento. Una fuerza perpendicular al movimiento no hace trabajo.',
      ],
      [
        'Distancia de un punto a una recta',
        'd = |Ax₀ + By₀ + C| : √(A² + B²). Sale de una proyección sobre el vector normal, (A, B).',
      ],
    ],
  },
  lab: {
    pestana: 'Los vectores',
    inicio: { a: 3, b: 2, c: 4, d: -1, v: 'pro' },
    titular: {
      id: 'v',
      nombre: 'Ver',
      opciones: [
        ['pro', 'Proyección'],
        ['sum', 'Suma y resta'],
        ['are', 'Área'],
      ],
    },
    mandos: [
      ['a', 'u: horizontal', -6, 6, 1, ''],
      ['b', 'u: vertical', -5, 5, 1, ''],
      ['c', 'v: horizontal', -6, 6, 1, ''],
      ['d', 'v: vertical', -5, 5, 1, ''],
    ],
    toca: (E, x, y) =>
      Math.hypot(330 + E.a * 42 - x, 240 - E.b * 42 - y) < 32
        ? 'u'
        : Math.hypot(330 + E.c * 42 - x, 240 - E.d * 42 - y) < 32
          ? 'v'
          : undefined,
    mueve(E, p, x, y) {
      const q = [
        Math.max(-6, Math.min(6, Math.round((x - 330) / 42))),
        Math.max(-5, Math.min(5, Math.round((240 - y) / 42))),
      ];
      if (p === 'u') [E.a, E.b] = q;
      else [E.c, E.d] = q;
    },
    calcula({ a, b, c, d }) {
      const m = Math.hypot(a, b),
        n = Math.hypot(c, d),
        e = a * c + b * d;
      return {
        m,
        n,
        e,
        an: m && n ? (Math.acos(Math.max(-1, Math.min(1, e / m / n))) * 180) / Math.PI : null,
        p: n ? e / n : null,
        ar: Math.abs(a * d - b * c),
      };
    },
    etiqueta: s => `Vectores (${s.a}, ${s.b}) y (${s.c}, ${s.d}); producto escalar ${s.e}`,
    dibuja(s) {
      const X = v => 330 + v * 42,
        Y = v => 240 - v * 42;
      let e = '';
      if (s.v === 'pro' && s.n) {
        const k = s.e / s.n ** 2,
          q = [k * s.c, k * s.d];
        e =
          segmento(X(s.a), Y(s.b), X(q[0]), Y(q[1]), GRIS, 3, { guion: true }) +
          segmento(X(0), Y(0), X(q[0]), Y(q[1]), VERDE, 14, { op: 0.6 });
      }
      if (s.v === 'sum')
        e =
          linea(
            [
              [X(s.a), Y(s.b)],
              [X(s.a + s.c), Y(s.b + s.d)],
              [X(s.c), Y(s.d)],
            ],
            GRIS,
            2.5,
            { guion: true },
          ) +
          flecha(X(0), Y(0), X(s.a + s.c), Y(s.b + s.d), VERDE, 6) +
          flecha(X(s.c), Y(s.d), X(s.a), Y(s.b), MORADO, 4);
      if (s.v === 'are')
        e = poli(
          [
            [X(0), Y(0)],
            [X(s.a), Y(s.b)],
            [X(s.a + s.c), Y(s.b + s.d)],
            [X(s.c), Y(s.d)],
          ],
          '#bbf7d0',
          { trazo: VERDE },
        );
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        serie(17, i => segmento(X(i - 8), 0, X(i - 8), 480, '#e2e8f0', 1.5)) +
        serie(11, i => segmento(0, Y(i - 5), 680, Y(i - 5), '#e2e8f0', 1.5)) +
        segmento(0, 240, 680, 240, GRIS, 2.5) +
        segmento(330, 0, 330, 480, GRIS, 2.5) +
        e +
        flecha(X(0), Y(0), X(s.a), Y(s.b), AZUL, 6) +
        flecha(X(0), Y(0), X(s.c), Y(s.d), NARANJA, 6) +
        texto('u', X(s.a) + 14, Y(s.b) - 12, 27, AZUL) +
        texto('v', X(s.c) + 14, Y(s.d) + 28, 27, NARANJA) +
        rect(680, 0, 280, 480, '#fff') +
        texto('u · v', 820, 70, 26, GRIS) +
        texto(numero(s.e, 0), 820, 124, 50, s.e > 0 ? VERDE : s.e < 0 ? ROJO : AZUL) +
        texto(s.an === null ? 'sin ángulo' : `ángulo: ${numero(s.an, 1)}°`, 820, 190, 25) +
        texto(
          s.v === 'pro'
            ? s.p === null
              ? ''
              : `proyección: ${numero(s.p, 2)}`
            : s.v === 'are'
              ? `área: ${s.ar}`
              : `u + v = (${s.a + s.c}, ${s.b + s.d})`.replace(/-/g, '−'),
          820,
          270,
          26,
          VERDE,
        ) +
        (s.v === 'sum' ? texto(`u − v = (${s.a - s.c}, ${s.b - s.d})`.replace(/-/g, '−'), 820, 310, 26, MORADO) : '')
      );
    },
    nota: 'Puedes arrastrar las puntas de los vectores.',
    panel: s => ({
      datos: [
        ['Módulo de u', numero(s.m, 2)],
        ['Módulo de v', numero(s.n, 2)],
        ['Producto escalar', numero(s.e, 0)],
        ['Proyección de u sobre v', s.p === null ? '—' : numero(s.p, 2)],
        ['Área', s.ar],
      ],
    }),
    misiones: [
      [
        'Sin mover u = (3, 2), coloca v perpendicular a él.',
        'El producto escalar tiene que dar 0. Cambia de orden las coordenadas y el signo de una.',
        'Por ejemplo, (−2, 3) o (2, −3).',
        s => s.a === 3 && s.b === 2 && s.n && s.e === 0,
      ],
      [
        'Pon dos vectores que formen exactamente 45 grados.',
        'Prueba con uno sobre el eje.',
        '(4, 0) y (3, 3), por ejemplo.',
        s => s.an !== null && Math.abs(s.an - 45) < 1e-6,
      ],
      [
        'Consigue un producto escalar de −10 o menos, y explica con la proyección por qué es negativo.',
        'El ángulo tiene que ser obtuso.',
        'La proyección va en sentido contrario a v.',
        s => s.e <= -10,
      ],
      [
        'Haz un paralelogramo de área 12 con u y v no perpendiculares.',
        'El área es |u₁v₂ − u₂v₁|.',
        'Es lo mismo que base por altura.',
        s => s.v === 'are' && s.ar === 12 && s.e !== 0,
      ],
      [
        'Haz que u y v no sean cero y el área sea nula.',
        'Tienen que ir en la misma dirección.',
        'Son linealmente dependientes: uno es múltiplo del otro.',
        s => s.m && s.n && s.ar === 0,
      ],
    ],
  },
};
