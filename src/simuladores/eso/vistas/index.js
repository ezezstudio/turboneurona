import { TINTA, GRIS, AZUL, VERDE, rect, poli, texto, flecha, serie } from '../../../motor/trazos.js';

const M = [
  [
    [2, 1, 1],
    [1, 0, 0],
    [1, 0, 0],
  ],
  [
    [1, 3, 1],
    [1, 1, 1],
    [0, 1, 0],
  ],
  [
    [3, 0, 0],
    [2, 0, 0],
    [1, 1, 1],
  ],
];
const vis = h => ({
  al: [0, 1, 2].map(x => Math.max(h[0][x], h[1][x], h[2][x])),
  pe: [0, 1, 2].map(y => Math.max(...h[y])),
  pl: h.map(f => f.map(v => v > 0)),
});
const ig = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export default {
  titulo: 'Las vistas de una pieza',
  curso: '2.º y 3.º',
  texto: 'Monta cubos y mira la planta, el alzado y el perfil.',
  cursos: {
    2: [
      'Una pieza se describe con tres vistas. El alzado es lo que se ve de frente; la planta, desde arriba; el perfil, desde un lado.',
      'En el plano, la planta se dibuja debajo del alzado y el perfil izquierdo, a la derecha.',
    ],
    3: [
      'Las tres vistas están alineadas: alzado y planta comparten la anchura; alzado y perfil, la altura; planta y perfil, la profundidad.',
      'A veces, dos piezas distintas tienen las mismas vistas. Por eso se añaden líneas discontinuas para lo que no se ve.',
    ],
    mas3: [
      [
        'Las normas',
        'En Europa se usa el primer diedro: cada vista se dibuja en el lado contrario al que se mira. En Estados Unidos, al revés.',
      ],
    ],
  },
  lab: {
    pestana: 'La pieza',
    inicio: {
      q: 0,
      h: [
        [1, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
      ],
    },
    muestra: { h: M[0] },
    titular: {
      id: 'q',
      nombre: 'Vistas que hay que copiar',
      opciones: [
        [0, 'Fácil'],
        [1, 'Media'],
        [2, 'Difícil'],
      ],
    },
    mandos: [
      ...[0, 1, 2].flatMap(y =>
        [0, 1, 2].map(x => ({
          boton: s => `${['Fondo', 'Centro', 'Delante'][y]} ${x + 1}: ${s.h[y][x]}`,
          icono: 'pi pi-plus',
          hace: E => {
            E.h = E.h.map((f, j) => f.map((v, i) => (i === x && j === y ? (v + 1) % 4 : v)));
          },
        })),
      ),
      {
        boton: 'Quitar todos los cubos',
        icono: 'pi pi-trash',
        hace: E => {
          E.h = E.h.map(f => f.map(() => 0));
        },
      },
    ],
    calcula(E) {
      const v = vis(E.h),
        m = vis(M[E.q]);
      return {
        v,
        m,
        a: ig(v.al, m.al),
        b: ig(v.pl, m.pl),
        c: ig(v.pe, m.pe),
        n: E.h.flat().reduce((x, y) => x + y, 0),
      };
    },
    etiqueta: s =>
      `Pieza de ${s.n} cubos. Alzado ${s.a ? 'correcto' : 'distinto'}, planta ${s.b ? 'correcta' : 'distinta'}, perfil ${s.c ? 'correcto' : 'distinto'}`,
    dibuja(s) {
      const U = 52,
        P = (x, y, z) => [240 + (x - y) * U * 0.866, 170 + (x + y) * U * 0.5 - z * U];
      let g = '';
      for (let y = 0; y < 3; y++)
        for (let x = 0; x < 3; x++) {
          g += s.h[y][x]
            ? ''
            : poli([P(x, y, 0), P(x + 1, y, 0), P(x + 1, y + 1, 0), P(x, y + 1, 0)], '#e2e8f0', { trazo: '#94a3b8' });
          for (let z = 0; z < s.h[y][x]; z++)
            g +=
              poli([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#fde68a', {
                trazo: TINTA,
              }) +
              poli([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#7dd3fc', {
                trazo: TINTA,
              }) +
              poli([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#fdba74', {
                trazo: TINTA,
              });
        }
      const f = P(1.5, 3.6, 0),
        T = 34,
        vista = (x, y, col, c, ok, n) =>
          texto(n, x + 51, y - 10, 20, ok ? VERDE : TINTA) +
          serie(3, i =>
            serie(3, j => rect(x + i * T, y + j * T, T, T, col(i, j) ? c : '#fff', { trazo: '#cbd5e1', g: 1.5 })),
          ) +
          rect(x, y, 102, 102, 'none', { trazo: ok ? VERDE : GRIS, g: 4 }),
        juego = (v, X, ok) =>
          vista(X, 92, (i, j) => v.al[i] >= 3 - j, '#7dd3fc', ok && s.a, 'alzado') +
          vista(X, 262, (i, j) => v.pl[j][i], '#fde68a', ok && s.b, 'planta') +
          vista(X + 126, 92, (i, j) => v.pe[i] >= 3 - j, '#fdba74', ok && s.c, 'perfil');
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        flecha(f[0] - 28, f[1] + 40, f[0] - 2, f[1] + 2, AZUL, 5) +
        texto('de frente', f[0] - 40, f[1] + 66, 20, AZUL) +
        texto('Tu pieza', 590, 46, 24) +
        juego(s.v, 476, true) +
        texto('Objetivo', 830, 46, 24) +
        juego(s.m, 716, true) +
        (s.a && s.b && s.c ? texto('¡Coinciden las tres!', 700, 440, 28, VERDE) : '')
      );
    },
    nota: 'Cada botón pone un cubo más en esa columna. Después de tres, vuelve a cero. El perfil se mira desde la izquierda.',
    panel: s => ({
      lema: s.a && s.b && s.c ? 'Las tres vistas coinciden' : 'Compara las vistas',
      datos: [
        ['Cubos', s.n],
        ['Alzado', s.a ? 'bien' : 'distinto'],
        ['Planta', s.b ? 'bien' : 'distinta'],
        ['Perfil', s.c ? 'bien' : 'distinto'],
      ],
    }),
    misiones: [
      [
        'Copia las vistas de la pieza fácil.',
        'Empieza por la planta: te dice dónde hay cubos.',
        'La planta da el sitio; las otras dos, la altura.',
        s => s.q === 0 && s.a && s.b && s.c,
      ],
      [
        'Copia la pieza media.',
        'La torre de tres se ve en el alzado y en el perfil: cruza las dos.',
        'Alzado y perfil, juntos, sitúan cada altura.',
        s => s.q === 1 && s.a && s.b && s.c,
      ],
      [
        'Copia la difícil.',
        'Hay una escalera de lado.',
        'Un perfil escalonado delata la escalera.',
        s => s.q === 2 && s.a && s.b && s.c,
      ],
      [
        'Haz una pieza de 27 cubos y mira sus vistas.',
        'Llénalo todo hasta arriba.',
        'Un cubo de 3 × 3 × 3: las tres vistas son iguales.',
        s => s.n === 27,
      ],
    ],
  },
};
