import { TINTA, GRIS, AZUL, ROJO, rect, circ, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

/* símbolo, nombre, radio (pm), electronegatividad, tipo */
const T =
  'H Hidrógeno 31 2.2 n|He Helio 28 0 g|Li Litio 128 .98 m|Be Berilio 96 1.57 m|B Boro 84 2.04 s|C Carbono 76 2.55 n|N Nitrógeno 71 3.04 n|O Oxígeno 66 3.44 n|F Flúor 57 3.98 n|Ne Neón 58 0 g|Na Sodio 166 .93 m|Mg Magnesio 141 1.31 m|Al Aluminio 121 1.61 m|Si Silicio 111 1.9 s|P Fósforo 107 2.19 n|S Azufre 105 2.58 n|Cl Cloro 102 3.16 n|Ar Argón 106 0 g|K Potasio 203 .82 m|Ca Calcio 176 1 m|Sc Escandio 170 1.36 m|Ti Titanio 160 1.54 m|V Vanadio 153 1.63 m|Cr Cromo 139 1.66 m|Mn Manganeso 139 1.55 m|Fe Hierro 132 1.83 m|Co Cobalto 126 1.88 m|Ni Níquel 124 1.91 m|Cu Cobre 132 1.9 m|Zn Cinc 122 1.65 m|Ga Galio 122 1.81 m|Ge Germanio 120 2.01 s|As Arsénico 119 2.18 s|Se Selenio 120 2.55 n|Br Bromo 120 2.96 n|Kr Criptón 116 3 g'
    .split('|')
    .map((l, i) => {
      const [s, n, r, e, t] = l.split(' '),
        z = i + 1;
      const g = z === 1 ? 1 : z === 2 ? 18 : z < 11 ? (z < 5 ? z - 2 : z + 8) : z < 19 ? (z < 13 ? z - 10 : z) : z - 18;
      return { s, n, r: +r, e: s === 'Kr' ? 0 : +e, t, z, g, p: z < 3 ? 1 : z < 11 ? 2 : z < 19 ? 3 : 4 };
    });
const TIPO = {
    m: ['Metal', '#bfdbfe'],
    n: ['No metal', '#fde68a'],
    s: ['Semimetal', '#bbf7d0'],
    g: ['Gas noble', '#ddd6fe'],
  },
  X = g => 30 + (g - 1) * 50,
  Y = p => 46 + (p - 1) * 78;
const FAM = { 1: 'alcalinos', 2: 'alcalinotérreos', 17: 'halógenos', 18: 'gases nobles' };

export default {
  titulo: 'La tabla periódica',
  curso: '3.º y 4.º',
  texto: 'Recorre los elementos y descubre qué se repite.',
  cursos: {
    3: [
      'La tabla periódica ordena los elementos por su número atómico. Las filas se llaman periodos y las columnas, grupos. Los elementos de un grupo se parecen porque tienen los mismos electrones en la última capa.',
      'A la izquierda están los metales y a la derecha, los no metales. La última columna son los gases nobles, que casi no reaccionan.',
    ],
    4: [
      'Algunas propiedades se repiten de forma ordenada. El radio aumenta hacia abajo y disminuye hacia la derecha. La electronegatividad, la fuerza con que un átomo atrae los electrones de un enlace, va al revés.',
      'Los electrones de la última capa, los de valencia, deciden cómo se une cada elemento.',
    ],
    mas3: [
      [
        'Mendeléyev',
        'En 1869 dejó huecos para elementos que nadie conocía y predijo cómo serían. El galio y el germanio aparecieron poco después, y acertó.',
      ],
    ],
    mas4: [
      [
        'Por qué encoge hacia la derecha',
        'En un periodo, cada elemento tiene un protón más y las mismas capas: el núcleo tira con más fuerza.',
      ],
    ],
  },
  lab: {
    pestana: 'El elemento',
    inicio: { z: 1, q: 'tipo' },
    muestra: { z: 17 },
    mandos: [
      {
        id: 'q',
        nombre: 'Pinta',
        opciones: [
          ['tipo', 'Tipo'],
          ['r', 'Radio'],
          ['e', 'Electronegatividad'],
        ],
      },
      ['z', 'Número atómico', 1, 36, 1, ''],
    ],
    calcula: E => ({ x: T[E.z - 1] }),
    pulsa(E, x, y) {
      const e = T.find(q => x >= X(q.g) && x < X(q.g) + 50 && y >= Y(q.p) && y < Y(q.p) + 76);
      if (e) E.z = e.z;
    },
    etiqueta: s => `Tabla periódica con ${s.x.n} elegido`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      serie(18, i => texto(i + 1, X(i + 1) + 24, 34, 16, GRIS)) +
      T.map(e => {
        const c =
            s.q === 'tipo'
              ? TIPO[e.t][1]
              : s.q === 'r'
                ? `hsl(205 80% ${98 - (e.r / 203) * 50}%)`
                : e.e
                  ? `hsl(25 90% ${98 - (e.e / 3.98) ** 1.4 * 45}%)`
                  : '#fff',
          yo = e.z === s.z;
        return (
          rect(X(e.g) + 1, Y(e.p), 47, 72, c, { trazo: yo ? ROJO : '#94a3b8', g: yo ? 5 : 1.5 }) +
          texto(e.z, X(e.g) + 7, Y(e.p) + 20, 15, GRIS, 'start') +
          texto(e.s, X(e.g) + 25, Y(e.p) + 52, 24)
        );
      }).join('') +
      (s.q === 'tipo'
        ? Object.values(TIPO)
            .map(
              ([n, c], i) =>
                rect(40 + i * 170, 392, 24, 24, c, { trazo: '#94a3b8', g: 1.5 }) +
                texto(n, 72 + i * 170, 411, 20, TINTA, 'start'),
            )
            .join('')
        : texto(
            s.q === 'r' ? 'más oscuro: átomo más grande' : 'más oscuro: atrae más los electrones',
            40,
            411,
            20,
            TINTA,
            'start',
          )) +
      circ(850, 418, s.x.r / 4.2, AZUL, { op: 0.5 }) +
      texto(`${s.x.n}`, 780, 450, 24, TINTA, 'end'),
    nota: 'Los 36 primeros elementos. Toca uno. Radios covalentes en picómetros y electronegatividades de Pauling.',
    panel: s => ({
      lema: `${s.x.n} (${s.x.s})`,
      datos: [
        ['Tipo', TIPO[s.x.t][0].toLowerCase()],
        ['Periodo', s.x.p],
        ['Grupo', `${s.x.g}${FAM[s.x.g] && s.x.z > 1 ? `, ${FAM[s.x.g]}` : ''}`],
        ['Radio', `${s.x.r} pm`],
        ['Electronegatividad', s.x.e ? numero(s.x.e, 2) : 'sin valor'],
      ],
    }),
    misiones: [
      [
        'Encuentra el halógeno del periodo 3.',
        'Los halógenos son el grupo 17.',
        'Es el cloro. Le falta un electrón para completar la capa.',
        s => s.z === 17,
      ],
      [
        'Busca el elemento más electronegativo.',
        'Pinta la electronegatividad: arriba y a la derecha.',
        'El flúor es el que más tira de los electrones.',
        s => s.z === 9 && s.q === 'e',
      ],
      [
        'Busca el átomo más grande de los 36.',
        'Pinta el radio: abajo y a la izquierda.',
        'El potasio tiene cuatro capas y pocos protones para sujetarlas.',
        s => s.z === 19 && s.q === 'r',
      ],
      [
        'Encuentra un semimetal del grupo 14 que se usa en los chips.',
        'Está justo debajo del carbono.',
        'El silicio conduce solo en ciertas condiciones: por eso es útil.',
        s => s.z === 14,
      ],
      [
        'Elige un gas noble del periodo 4.',
        'Está al final de la fila.',
        'Es el criptón. Con la última capa completa, casi no reacciona.',
        s => s.z === 36,
      ],
    ],
  },
};
