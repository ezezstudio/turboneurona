import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, poli, texto, flecha, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Pliegues y fallas',
  curso: '2.º',
  texto: 'Empuja y estira las rocas y ponles nombre a lo que sale.',
  simulador: true,
  cursos: {
    2: [
      'Las rocas se deforman según el esfuerzo y las condiciones. Cerca de la superficie, frías, son frágiles y se rompen. A más profundidad, con más temperatura y presión, son dúctiles y se pliegan.',
      'La compresión acorta: da pliegues y fallas inversas. La distensión alarga: da fallas normales. La cizalla desplaza en horizontal: da fallas de desgarre o en dirección.',
      'Un anticlinal tiene los materiales más antiguos en el núcleo; un sinclinal, los más modernos. En una falla normal, el labio que está encima del plano baja; en una inversa, sube.',
    ],
    mas2: [
      [
        'Asociaciones',
        'Varias fallas normales forman fosas tectónicas (graben) y bloques elevados (horst). El valle medio del Tajo está hundido entre fallas.',
      ],
      [
        'En España',
        'Los Pirineos y la cordillera Bética son de compresión: África empuja hacia el norte unos milímetros al año.',
      ],
      ['El rebote elástico', 'La roca acumula energía hasta que se rompe de golpe: es un terremoto.'],
    ],
  },
  lab: {
    pestana: 'Las rocas',
    inicio: { e: 0, p: 2, t: 'co', n: 0 },
    muestra: { e: 60, p: 14 },
    titular: {
      id: 't',
      nombre: 'Esfuerzo',
      opciones: [
        ['co', 'Compresión'],
        ['di', 'Distensión'],
        ['ci', 'Cizalla'],
      ],
    },
    mandos: [
      ['e', 'Intensidad', 0, 100, 5, '%'],
      ['p', 'Profundidad', 1, 20, 1, 'km'],
      {
        id: 'n',
        nombre: 'Es un',
        opciones: [
          [0, 'No lo sé'],
          ['pliegues', 'Pliegue'],
          ['falla normal', 'Falla normal'],
          ['falla inversa', 'Falla inversa'],
          ['falla de desgarre', 'Desgarre'],
        ],
      },
    ],
    calcula(E) {
      const T = 15 + 30 * E.p,
        d = E.p >= 10,
        x =
          E.e < 20
            ? 'elástico'
            : d
              ? E.t === 'co'
                ? 'pliegues'
                : E.t === 'di'
                  ? 'estiramiento'
                  : 'zona de cizalla dúctil'
              : { co: 'falla inversa', di: 'falla normal', ci: 'falla de desgarre' }[E.t];
      return { Tr: T, d, res: x, ok: E.n === x, rot: E.e >= 20 && !d };
    },
    etiqueta: s => `Profundidad ${s.p} kilómetros: ${s.res}`,
    dibuja(s) {
      const C = ['#fde68a', '#d97706', '#fef3c7', '#78716c', '#fca5a5'],
        H = 44,
        k = s.e / 100,
        W = s.t === 'co' ? 560 * (1 - 0.3 * k) : s.t === 'di' ? 440 * (1 + 0.3 * k) : 520,
        x0 = 340 - W / 2,
        y0 = 130;
      let g = '';
      if (s.t === 'ci') {
        const q = s.rot ? 70 * (k - 0.1) : 0;
        const cara = (a, b, dx) => {
          const p = [
            [a, 0],
            [b, 0],
            [b, 1],
            [a, 1],
          ].map(([u, v]) => [70 + u * 420 + v * 130 + (s.d ? v * k * 90 : 0) + dx, 330 - v * 190]);
          return p;
        };
        for (let i = 0; i < 5; i++) {
          const a = i / 5,
            b = (i + 1) / 5;
          if (s.rot) {
            const P = cara(a, b, 0),
              m = [(P[0][0] + P[3][0]) / 2, 235],
              n = [(P[1][0] + P[2][0]) / 2, 235];
            g +=
              poli(
                [
                  [P[0][0] - q, P[0][1]],
                  [P[1][0] - q, P[1][1]],
                  [n[0] - q, 235],
                  [m[0] - q, 235],
                ],
                C[i],
                { trazo: TINTA },
              ) +
              poli(
                [
                  [m[0] + q, 235],
                  [n[0] + q, 235],
                  [P[2][0] + q, P[2][1]],
                  [P[3][0] + q, P[3][1]],
                ],
                C[i],
                { trazo: TINTA },
              );
          } else g += poli(cara(a, b, 0), C[i], { trazo: TINTA });
        }
        if (s.rot) g += segmento(60, 235, 640, 235, ROJO, 5);
        g +=
          flecha(420, 120, 540, 120, NARANJA, 9) +
          flecha(240, 370, 120, 370, NARANJA, 9) +
          texto('visto desde arriba', 340, 425, 21, GRIS);
      } else {
        if (!s.rot) {
          const am = s.t === 'co' && s.d && s.e >= 20 ? 60 * k : s.t === 'co' ? 6 * k : 0,
            h = H * (s.t === 'co' ? 1 + 0.15 * k : 1 - 0.3 * k),
            f = (x, i) => {
              const cu = s.t === 'di' && s.d ? 26 * k * Math.exp(-(((x - 0.5) / 0.16) ** 2)) : 0;
              return y0 + i * h + am * Math.sin(x * 4 * Math.PI) + cu * (1 - i / 2.5);
            };
          for (let i = 0; i < 5; i++)
            g += poli(
              [
                ...Array.from({ length: 61 }, (_, j) => [x0 + (W * j) / 60, f(j / 60, i)]),
                ...Array.from({ length: 61 }, (_, j) => [x0 + (W * (60 - j)) / 60, f((60 - j) / 60, i + 1)]),
              ],
              C[i],
              { trazo: TINTA },
            );
          if (am > 25)
            g +=
              texto('anticlinal', x0 + W * 0.375, y0 - am - 14 + 10, 20, VERDE) +
              texto('sinclinal', x0 + W * 0.625 + 6, y0 + am - 14, 20, AZUL);
        } else {
          const co = s.t === 'co',
            d = 95 * k,
            sg = co ? 1 : -1,
            F0 = 320,
            sl = 0.55,
            dx = d * sl * sg,
            dy = -d * sg,
            X = y => F0 + (y - y0) * sl;
          const wi = 220;
          g =
            C.map((c, i) => {
              const a = y0 + i * H,
                b = a + H;
              return poli(
                [
                  [X(a) - 260 - (a - y0) * sl, a],
                  [X(a), a],
                  [X(b), b],
                  [X(b) - 260 - (b - y0) * sl, b],
                ],
                c,
                { trazo: TINTA },
              );
            }).join('') +
            C.map((c, i) => {
              const a = y0 + i * H,
                b = a + H,
                p = [
                  [X(a), a],
                  [X(a) + wi - (a - y0) * sl + 60, a],
                  [X(b) + wi - (b - y0) * sl + 60, b],
                  [X(b), b],
                ].map(([x, y]) => [x - dx, y + dy]);
              return poli(p, c, { trazo: TINTA });
            }).join('') +
            segmento(X(y0 - 70), y0 - 70, X(y0 + 5 * H + 50), y0 + 5 * H + 50, ROJO, 5);
        }
        const a = s.t === 'co';
        g += a
          ? flecha(20, 250, 60, 250, NARANJA, 10) + flecha(665, 250, 625, 250, NARANJA, 10)
          : flecha(60, 420, 14, 420, NARANJA, 10) + flecha(620, 420, 666, 420, NARANJA, 10);
      }
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        rect(690, 0, 270, 480, '#fff') +
        texto('profundidad', 825, 70, 21, GRIS) +
        texto(`${s.p} km`, 825, 112, 34) +
        texto('temperatura', 825, 180, 21, GRIS) +
        texto(`unos ${numero(s.Tr, 0)} °C`, 825, 220, 30, ROJO) +
        texto('comportamiento', 825, 290, 21, GRIS) +
        texto(s.e < 20 ? 'elástico' : s.d ? 'dúctil' : 'frágil', 825, 330, 32, AZUL) +
        (s.ok ? texto('Correcto', 825, 410, 28, VERDE) : s.n ? texto('Mira otra vez', 825, 410, 26, ROJO) : '')
      );
    },
    nota: 'Se supone que la temperatura sube 30 °C por kilómetro. En la realidad, el paso de frágil a dúctil depende también del tipo de roca y de la velocidad.',
    panel: s => ({
      lema:
        s.e < 20
          ? 'Si dejas de empujar, vuelve a su forma'
          : s.ok || s.res === 'estiramiento' || s.res.startsWith('zona')
            ? s.res[0].toUpperCase() + s.res.slice(1)
            : '¿Qué se ha formado?',
      texto:
        s.t === 'co'
          ? 'La corteza se acorta y se engrosa.'
          : s.t === 'di'
            ? 'La corteza se alarga y se adelgaza.'
            : 'Los bloques se deslizan de lado.',
    }),
    misiones: [
      [
        'Forma pliegues y ponles nombre.',
        'Comprime, pero en rocas calientes y profundas.',
        'Compresión y comportamiento dúctil.',
        s => s.res === 'pliegues' && s.ok,
      ],
      [
        'Forma una falla inversa y nómbrala.',
        'La misma compresión, cerca de la superficie.',
        'El bloque de encima sube: un pozo atravesaría dos veces la misma capa.',
        s => s.res === 'falla inversa' && s.ok,
      ],
      [
        'Forma una falla normal y nómbrala.',
        'Estira rocas frías.',
        'El bloque de encima baja. Es típica de las dorsales y los rift.',
        s => s.res === 'falla normal' && s.ok,
      ],
      [
        'Forma una falla como la de San Andrés y nómbrala.',
        'Los bloques se mueven de lado.',
        'Falla de desgarre: no crea ni destruye corteza.',
        s => s.res === 'falla de desgarre' && s.ok,
      ],
    ],
  },
};
