import { TINTA, ROJO, rect, circ, poli, texto, serie, gira } from '../../../motor/trazos.js';

const D = [
  [0, -1, 'arriba'],
  [1, 0, 'derecha'],
  [0, 1, 'abajo'],
  [-1, 0, 'izquierda'],
];
const SITIOS = {
  casa: ['Casa', 0, 4, '#f59e0b'],
  cole: ['Colegio', 5, 0, '#dc2626'],
  parque: ['Parque', 0, 0, '#16a34a'],
  salud: ['Centro de salud', 5, 4, '#0ea5e9'],
  biblio: ['Biblioteca', 3, 2, '#7c3aed'],
};
const X = c => 105 + c * 150,
  Y = f => 60 + f * 90;

export default {
  titulo: 'El plano del barrio',
  curso: '1.º a 3.º',
  texto: 'Sigue las indicaciones para llegar a cada sitio.',
  cursos: {
    1: [
      'Un plano es un dibujo del barrio visto desde arriba, como lo vería un pájaro.',
      'Para llegar a un sitio, avanzas y giras a la derecha o a la izquierda.',
    ],
    2: [
      'Tu derecha y tu izquierda cambian cuando te das la vuelta. En el plano, ponte en el lugar de quien camina.',
      'Hay muchos caminos para llegar al mismo sitio. Unos son más cortos.',
    ],
    3: [
      'En los planos se usan símbolos y colores, y una leyenda explica qué es cada uno.',
      'También dicen dónde está el norte. Casi siempre está arriba.',
    ],
    mas3: [
      [
        'Los puntos cardinales',
        'El Sol sale por el este y se pone por el oeste. Si miras al norte, el este queda a tu derecha.',
      ],
    ],
  },
  lab: {
    pestana: 'El camino',
    inicio: { x: 0, y: 4, d: 0, pasos: 0, giros: 0, visto: '' },
    mandos: [
      {
        boton: 'Avanzar',
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          const [a, b] = D[E.d],
            x = E.x + a,
            y = E.y + b;
          if (x >= 0 && x <= 5 && y >= 0 && y <= 4) {
            E.x = x;
            E.y = y;
            E.pasos++;
            const s = Object.entries(SITIOS).find(([, q]) => q[1] === x && q[2] === y);
            if (s && s[0] !== 'casa') E.visto = [E.visto, s[0]].filter(Boolean).join(' ');
            if (s?.[0] === 'casa') {
              E.pasos = 0;
              E.giros = 0;
              E.visto = '';
            }
          }
        },
      },
      {
        boton: 'Girar a la izquierda',
        icono: 'pi pi-undo',
        hace: E => {
          E.d = (E.d + 3) % 4;
          E.giros++;
        },
      },
      {
        boton: 'Girar a la derecha',
        icono: 'pi pi-refresh',
        hace: E => {
          E.d = (E.d + 1) % 4;
          E.giros++;
        },
      },
    ],
    calcula: E => ({ aqui: Object.keys(SITIOS).find(k => SITIOS[k][1] === E.x && SITIOS[k][2] === E.y) ?? '' }),
    etiqueta: s => `Plano del barrio. Miras hacia ${D[s.d][2]}${s.aqui ? ` y estás en: ${SITIOS[s.aqui][0]}` : ''}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#d9f99d') +
      serie(5, i => rect(70, Y(i) - 18, 820, 36, '#cbd5e1')) +
      serie(6, i => rect(X(i) - 18, 30, 36, 420, '#cbd5e1')) +
      Object.values(SITIOS)
        .map(
          ([n, c, f, k]) =>
            rect(X(c) + (c === 5 ? -126 : 22), Y(f) + (f === 4 ? -72 : 22), 104, 48, k, { r: 4 }) +
            texto(
              n === 'Centro de salud' ? 'Salud' : n,
              X(c) + (c === 5 ? -74 : 74),
              Y(f) + (f === 4 ? -42 : 52),
              20,
              '#fff',
            ) +
            circ(X(c), Y(f), 11, k),
        )
        .join('') +
      gira(
        s.d * 90,
        X(s.x),
        Y(s.y),
        circ(X(s.x), Y(s.y), 22, '#fff', { trazo: TINTA, g: 4 }) +
          poli(
            [
              [X(s.x), Y(s.y) - 17],
              [X(s.x) + 12, Y(s.y) + 9],
              [X(s.x) - 12, Y(s.y) + 9],
            ],
            ROJO,
          ),
      ),
    nota: 'La punta roja dice hacia dónde miras. Cada vez que pasas por casa, la cuenta empieza de nuevo.',
    dice: s =>
      s.aqui ? `Has llegado: ${SITIOS[s.aqui][0].toLowerCase()}.` : `Vas por la calle, mirando hacia ${D[s.d][2]}.`,
    panel: s => ({
      lema: s.aqui ? SITIOS[s.aqui][0] : 'En la calle',
      datos: [
        ['Calles andadas', s.pasos],
        ['Giros', s.giros],
        ['Miras hacia', D[s.d][2]],
      ],
    }),
    misiones: [
      [
        'Ve de casa al parque.',
        'Está en la misma calle, todo recto.',
        'Has avanzado cuatro calles sin girar.',
        s => s.aqui === 'parque',
      ],
      [
        'Ve de casa al centro de salud girando una sola vez.',
        'Gira a la derecha antes de salir.',
        'Al girar, tu frente cambia, y con ella tu derecha y tu izquierda.',
        s => s.aqui === 'salud' && s.giros === 1,
      ],
      [
        'Llega a la biblioteca caminando solo 5 calles.',
        'Está tres calles a la derecha y dos hacia arriba.',
        'Hay varios caminos igual de cortos.',
        s => s.aqui === 'biblio' && s.pasos === 5,
      ],
      [
        'Pasa por la biblioteca y después llega al colegio.',
        'Desde la biblioteca, sigue hacia arriba y hacia la derecha.',
        'Has hecho un recorrido con parada, como un repartidor.',
        s => s.aqui === 'cole' && /biblio.*cole/.test(s.visto),
      ],
    ],
  },
};
