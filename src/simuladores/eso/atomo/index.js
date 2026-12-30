import { TINTA, CLARO, AZUL, VERDE, ROJO, rect, circ, texto, serie } from '../../../motor/trazos.js';

const EL = [
    '—',
    'Hidrógeno',
    'Helio',
    'Litio',
    'Berilio',
    'Boro',
    'Carbono',
    'Nitrógeno',
    'Oxígeno',
    'Flúor',
    'Neón',
    'Sodio',
    'Magnesio',
    'Aluminio',
    'Silicio',
    'Fósforo',
    'Azufre',
    'Cloro',
    'Argón',
    'Potasio',
    'Calcio',
  ],
  SI = [
    '—',
    'H',
    'He',
    'Li',
    'Be',
    'B',
    'C',
    'N',
    'O',
    'F',
    'Ne',
    'Na',
    'Mg',
    'Al',
    'Si',
    'P',
    'S',
    'Cl',
    'Ar',
    'K',
    'Ca',
  ];
const EST = {
  1: [1, 2],
  2: [3, 4],
  3: [6, 7],
  4: [9],
  5: [10, 11],
  6: [12, 13],
  7: [14, 15],
  8: [16, 17, 18],
  9: [19],
  10: [20, 21, 22],
  11: [23],
  12: [24, 25, 26],
  13: [27],
  14: [28, 29, 30],
  15: [31],
  16: [32, 33, 34, 36],
  17: [35, 37],
  18: [36, 38, 40],
  19: [39, 41],
  20: [40, 42, 43, 44, 46],
};
const reparte = e =>
  [2, 8, 8, 2].map(c => {
    const q = Math.min(c, e);
    e -= q;
    return q;
  });
const nivel = c => (c > 0 ? `${c === 1 ? '' : c}+` : c < 0 ? `${c === -1 ? '' : -c}−` : '');

export default {
  titulo: 'Construye un átomo',
  curso: '2.º y 3.º',
  texto: 'Añade protones, neutrones y electrones y mira qué has creado.',
  simulador: true,
  cursos: {
    2: [
      'Un átomo tiene un núcleo con protones, de carga positiva, y neutrones, sin carga. Alrededor están los electrones, con carga negativa.',
      'El número de protones dice qué elemento es. Si hay los mismos electrones que protones, el átomo es neutro.',
    ],
    3: [
      'El número atómico, Z, son los protones. El número másico, A, son los protones más los neutrones. Los átomos con el mismo Z y distinto A son isótopos.',
      'Si un átomo pierde o gana electrones, es un ion. Los electrones se reparten en capas: 2, 8, 8…',
    ],
    mas3: [
      [
        'Casi todo es hueco',
        'El núcleo es unas cien mil veces más pequeño que el átomo. Si el núcleo fuera un garbanzo en el centro del campo, los electrones estarían a cientos de metros.',
      ],
      [
        'Un modelo',
        'Dibujar capas redondas viene de Bohr. Hoy sabemos que los electrones no siguen órbitas, pero el dibujo sirve para contar.',
      ],
    ],
  },
  lab: {
    pestana: 'El átomo',
    inicio: { p: 1, n: 0, e: 1 },
    muestra: { p: 8, n: 8, e: 8 },
    mandos: [
      ['p', 'Protones', 1, 20, 1, ''],
      ['n', 'Neutrones', 0, 26, 1, ''],
      ['e', 'Electrones', 0, 20, 1, ''],
    ],
    calcula: E => ({ A: E.p + E.n, c: E.p - E.e, estable: EST[E.p].includes(E.p + E.n), capas: reparte(E.e) }),
    etiqueta: s => `${EL[s.p]} con ${s.n} neutrones y ${s.e} electrones`,
    dibuja(s) {
      let i = 0;
      const N = s.A,
        orden = Array.from({ length: N }, (_, k) => (k * s.p) % N < s.p),
        r = k => 8.6 * Math.sqrt(k + 0.4);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        s.capas
          .map((c, k) =>
            c || !k
              ? circ(330, 240, 90 + k * 44, 'none', { trazo: CLARO, g: 3 }) +
                serie(c, j => {
                  const q = (j / c) * 2 * Math.PI + k;
                  return (
                    circ(330 + (90 + k * 44) * Math.cos(q), 240 + (90 + k * 44) * Math.sin(q), 10, AZUL) +
                    texto('−', 330 + (90 + k * 44) * Math.cos(q), 246 + (90 + k * 44) * Math.sin(q), 18, '#fff')
                  );
                })
              : '',
          )
          .join('') +
        serie(N, k => {
          const j = N - 1 - k,
            q = j * 2.4,
            pr = orden[j];
          i++;
          return circ(330 + r(j) * Math.cos(q), 240 + r(j) * Math.sin(q), 11, pr ? ROJO : '#94a3b8', {
            trazo: '#fff',
            g: 1.5,
          });
        }) +
        rect(650, 90, 220, 220, '#fff', { trazo: TINTA, g: 4 }) +
        texto(SI[s.p], 755, 230, 96) +
        texto(s.A, 672, 140, 30, TINTA, 'start') +
        texto(s.p, 672, 290, 30, ROJO, 'start') +
        texto(nivel(s.c), 855, 140, 34, AZUL, 'end') +
        texto(EL[s.p], 760, 350, 28) +
        texto(s.estable ? 'núcleo estable' : 'núcleo inestable', 760, 385, 22, s.estable ? VERDE : ROJO)
      );
    },
    nota: 'Rojo: protón. Gris: neutrón. Azul: electrón. El tamaño del núcleo está muy exagerado.',
    dice: s => `${EL[s.p]}${s.c ? `, ion ${s.c > 0 ? 'positivo' : 'negativo'}` : ', átomo neutro'}.`,
    panel: s => ({
      lema: `${EL[s.p]}-${s.A}`,
      datos: [
        ['Número atómico, Z', s.p],
        ['Número másico, A', s.A],
        ['Carga', s.c > 0 ? `+${s.c}` : s.c < 0 ? `−${-s.c}` : '0'],
        ['Capas', s.capas.filter(Boolean).join(', ') || 'ninguna'],
      ],
    }),
    misiones: [
      [
        'Construye un átomo neutro de oxígeno-16.',
        'El oxígeno tiene 8 protones, y 16 es la suma con los neutrones.',
        'Ocho de cada cosa.',
        s => s.p === 8 && s.A === 16 && s.c === 0,
      ],
      [
        'Haz carbono-14, el que se usa para datar restos antiguos. Que sea neutro.',
        'El carbono tiene Z = 6.',
        'Es inestable: por eso sirve de reloj.',
        s => s.p === 6 && s.A === 14 && s.c === 0,
      ],
      [
        'Forma el ion Na⁺ con el isótopo estable del sodio.',
        'Z = 11. Le falta un electrón.',
        'Con 10 electrones tiene las capas llenas, como el neón.',
        s => s.p === 11 && s.A === 23 && s.e === 10,
      ],
      [
        'Forma un ion negativo con la última capa completa.',
        'El cloro y el flúor están a un paso.',
        'Los no metales tienden a ganar electrones.',
        s => s.c < 0 && [10, 18].includes(s.e) && s.estable,
      ],
      [
        'Haz un núcleo de helio-4 sin ningún electrón.',
        'Dos protones y dos neutrones.',
        'Es una partícula alfa, la que usó Rutherford para descubrir el núcleo.',
        s => s.p === 2 && s.n === 2 && s.e === 0,
      ],
    ],
  },
};
