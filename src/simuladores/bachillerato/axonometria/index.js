import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, poli, texto, flecha } from '../../../motor/trazos.js';

const VI = { iso: ['Isométrica', 30, 30, 0.816], cab: ['Caballera', 0, 45, 0.5], mil: ['Militar', 45, 45, 1] };
const pie = s => {
  const r = [];
  for (let x = 0; x < s.a; x++)
    for (let y = 0; y < s.f; y++) for (let z = 0; z < (y >= s.q && x >= s.a - s.e ? 1 : s.h); z++) r.push([x, y, z]);
  return r;
};

export default {
  titulo: 'Perspectivas axonométricas',
  curso: '1.º y 2.º',
  texto: 'Dibuja la misma pieza en isométrica y en caballera.',
  cursos: {
    1: [
      'Una perspectiva axonométrica dibuja un objeto con tres ejes y conserva el paralelismo: lo que es paralelo en la realidad lo es en el papel. Por eso se puede medir sobre ella.',
      'En la isométrica, los tres ejes forman 120° entre sí y se reducen lo mismo. En la caballera, una cara se ve de frente, sin deformar, y la profundidad se dibuja a 45° y reducida, normalmente a la mitad.',
    ],
    2: [
      'El coeficiente de reducción isométrico es 0,816. En el dibujo isométrico se suele tomar 1, y la figura sale un 22,5 % mayor.',
      'En la militar, la planta se ve sin deformar, girada: se usa para jardines y edificios vistos desde arriba. Una circunferencia se ve como una elipse salvo en la cara que no se deforma.',
    ],
    mas1: [
      [
        'En los videojuegos',
        'Muchos juegos de construir ciudades usan una perspectiva parecida a la isométrica: los edificios del fondo no se hacen más pequeños.',
      ],
    ],
    mas2: [
      [
        'Lo que no hay',
        'No hay puntos de fuga, así que el ojo la nota rara en objetos grandes. Para eso está la cónica.',
      ],
    ],
  },
  lab: {
    pestana: 'La pieza',
    inicio: { v: 'iso', a: 3, f: 3, h: 2, q: 1, e: 3, r: 1, c: 0 },
    muestra: { h: 3 },
    titular: { id: 'v', nombre: 'Perspectiva', opciones: Object.entries(VI).map(([k, w]) => [k, w[0]]) },
    mandos: [
      ['a', 'Ancho', 1, 4, 1, ''],
      ['f', 'Fondo', 1, 4, 1, ''],
      ['h', 'Alto', 1, 4, 1, ''],
      ['e', 'Ancho del escalón', 0, 4, 1, ''],
      ['q', 'El escalón empieza en el fondo', 0, 4, 1, ''],
      {
        id: 'r',
        nombre: 'Reducción',
        opciones: [
          [1, 'La que toca'],
          [0, 'Ninguna'],
        ],
      },
      {
        id: 'c',
        nombre: 'Circunferencias',
        opciones: [
          [0, 'Ocultas'],
          [1, 'En cada cara'],
        ],
      },
    ],
    calcula(E) {
      const V = VI[E.v],
        k = E.r ? V[3] : 1,
        cz = E.v === 'iso' ? k : 1;
      return { V, k, cz, n: pie(E).length, bl: pie(E) };
    },
    etiqueta: s => `Pieza de ${s.n} cubos en perspectiva ${s.V[0].toLowerCase()}`,
    dibuja(s) {
      const U = 52,
        R = Math.PI / 180,
        D =
          s.v === 'iso'
            ? [
                [Math.cos(30 * R) * s.k, Math.sin(30 * R) * s.k],
                [-Math.cos(30 * R) * s.k, Math.sin(30 * R) * s.k],
                [0, -s.k],
              ]
            : s.v === 'cab'
              ? [
                  [1, 0],
                  [-Math.SQRT1_2 * s.k, Math.SQRT1_2 * s.k],
                  [0, -1],
                ]
              : [
                  [Math.SQRT1_2, Math.SQRT1_2],
                  [-Math.SQRT1_2, Math.SQRT1_2],
                  [0, -(s.r ? 0.7 : 1)],
                ],
        M = [s.a / 2, s.f / 2, s.h / 2],
        P = (x, y, z) =>
          [0, 1].map(i => (i ? 235 : 330) + U * ((x - M[0]) * D[0][i] + (y - M[1]) * D[1][i] + (z - M[2]) * D[2][i])),
        Cu = ([x, y, z]) =>
          poli([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#bae6fd', {
            trazo: TINTA,
          }) +
          poli([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#38bdf8', {
            trazo: TINTA,
          }) +
          poli([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#0284c7', {
            trazo: TINTA,
          }),
        ci = f =>
          poli(
            Array.from({ length: 40 }, (_, i) => {
              const a = (i / 40) * 2 * Math.PI;
              return P(...f(0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)));
            }),
            'none',
            { trazo: ROJO, g: 4 },
          ),
        eje = (v, t, c) => {
          const o = [90, 390],
            L = 62;
          return (
            flecha(o[0], o[1], o[0] + v[0] * L, o[1] + v[1] * L, c, 4) +
            texto(t, o[0] + v[0] * (L + 20), o[1] + v[1] * (L + 20) + 7, 21, c)
          );
        };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        [...s.bl]
          .sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2])
          .map(Cu)
          .join('') +
        (s.c ? ci((u, v) => [u * Math.min(s.a, s.f), v * Math.min(s.a, s.f), s.h]) : '') +
        (s.c ? ci((u, v) => [u, s.f, v]) + ci((u, v) => [s.a, s.f - 1 + u, v]) : '') +
        eje(D[0], 'x', ROJO) +
        eje(D[1], 'y', VERDE) +
        eje(D[2], 'z', AZUL) +
        texto(s.V[0], 795, 90, 34, AZUL) +
        texto('ángulos entre ejes', 795, 160, 21, GRIS) +
        texto(
          s.v === 'iso' ? '120°, 120° y 120°' : s.v === 'cab' ? '90°, 135° y 135°' : '90°, 135° y 135°',
          795,
          194,
          25,
        ) +
        texto('reducción', 795, 262, 21, GRIS) +
        texto(
          !s.r
            ? 'ninguna'
            : s.v === 'iso'
              ? '0,816 en los tres'
              : s.v === 'cab'
                ? '0,5 en la profundidad'
                : '0,7 en la altura',
          795,
          296,
          25,
        ) +
        texto('cara sin deformar', 795, 364, 21, GRIS) +
        texto(s.v === 'iso' ? 'ninguna' : s.v === 'cab' ? 'el alzado' : 'la planta', 795, 398, 27, VERDE)
      );
    },
    nota: 'La reducción de la militar no siempre se aplica: se suele usar entre 0,6 y 0,8, o ninguna.',
    panel: s => ({
      datos: [
        ['Cubos', s.n],
        ['Ancho, fondo y alto', `${s.a}, ${s.f} y ${s.h}`],
      ],
      texto:
        s.v === 'cab' && !s.r
          ? 'Sin reducir, la profundidad parece mayor de lo que es.'
          : 'Las aristas paralelas siguen siendo paralelas.',
    }),
    misiones: [
      [
        'Dibuja un cubo de 3 × 3 × 3, sin escalón, en isométrica.',
        'Pon el escalón a cero de ancho.',
        'Su contorno es un hexágono regular.',
        s => s.v === 'iso' && s.a === 3 && s.f === 3 && s.h === 3 && s.n === 27,
      ],
      [
        'Pasa el mismo cubo a caballera con su reducción y luego quítasela.',
        'Cambia la perspectiva y después la reducción.',
        'Sin reducir parece un prisma alargado: el ojo se engaña.',
        s => s.v === 'cab' && !s.r && s.n === 27,
      ],
      [
        'Encuentra una perspectiva en la que la circunferencia de la cara de arriba se vea redonda.',
        'Enseña las circunferencias y prueba las tres.',
        'La militar: la planta no se deforma. En la caballera es la del alzado.',
        s => s.v === 'mil' && s.c === 1,
      ],
      [
        'Construye una escalera de dos alturas con 14 cubos justos.',
        'Una base completa y un muro al fondo. Por ejemplo, ancho 3, fondo 3 y alto variable.',
        'Pasar de los cubos a la perspectiva y al revés es lo que pide un examen de vistas.',
        s => s.n === 14,
      ],
    ],
  },
};
