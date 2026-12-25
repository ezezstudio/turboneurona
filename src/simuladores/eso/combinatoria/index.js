import { GRIS, AZUL, rect, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = n => (n < 2 ? 1 : n * F(n - 1)),
  L = 'ABCDEF',
  COL = ['#7dd3fc', '#fdba74', '#86efac', '#ddd6fe', '#fde68a', '#fecaca'];
const lista = (n, k, o, r) => {
  const s = [];
  const va = (c, desde) => {
    if (c.length === k) {
      s.push(c);
      return;
    }
    for (let i = o ? 0 : desde; i < n; i++) if (r || !c.includes(i)) va([...c, i], r ? i : i + 1);
  };
  va([], 0);
  return s;
};

export default {
  titulo: 'Contar sin contar',
  curso: '4.º',
  texto: 'Variaciones, permutaciones y combinaciones, con todos los casos a la vista.',
  cursos: {
    4: [
      'Contar bien es responder a dos preguntas. ¿Importa el orden? ¿Se puede repetir?',
      'Si importa el orden, son variaciones: n·(n − 1)·… o, con repetición, nᵏ. Si usas todos los elementos, son permutaciones: n!. Si no importa, son combinaciones: hay que dividir entre las formas de ordenar cada grupo, k!.',
    ],
    mas4: [
      ['Factorial', '5! = 5 · 4 · 3 · 2 · 1 = 120. Crece muy deprisa: 10! ya son más de tres millones y medio.'],
      ['La lotería', 'En la Primitiva se eligen 6 números de 49 sin orden: hay 13.983.816 combinaciones.'],
    ],
  },
  lab: {
    pestana: 'Los casos',
    inicio: { n: 4, k: 2, o: 1, r: 1 },
    muestra: { n: 5, k: 3, o: 0, r: 0 },
    mandos: [
      ['n', 'Letras para elegir', 2, 6, 1, ''],
      ['k', 'Cuántas eliges', 1, 4, 1, ''],
      {
        id: 'o',
        nombre: '¿Importa el orden?',
        opciones: [
          [1, 'Sí'],
          [0, 'No'],
        ],
      },
      {
        id: 'r',
        nombre: '¿Se repite?',
        opciones: [
          [1, 'Sí'],
          [0, 'No'],
        ],
      },
    ],
    calcula(E) {
      const l = lista(E.n, E.k, E.o, E.r);
      return {
        l,
        t: l.length,
        nom: E.o
          ? E.r
            ? 'Variaciones con repetición'
            : E.n === E.k
              ? 'Permutaciones'
              : 'Variaciones'
          : E.r
            ? 'Combinaciones con repetición'
            : 'Combinaciones',
      };
    },
    etiqueta: s => `${s.nom}: ${s.t} casos`,
    dibuja(s) {
      const tam =
          [34, 26, 20, 15, 12, 9].find(
            q => Math.floor(620 / (s.k * q + q * 0.7)) * Math.floor(420 / (q * 1.35)) >= Math.min(s.t, 400),
          ) ?? 7,
        w = s.k * tam + tam * 0.7,
        c = Math.floor(620 / w),
        m = Math.min(s.t, c * Math.floor(430 / (tam * 1.35)));
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        s.l
          .slice(0, m)
          .map((g, i) =>
            g
              .map((v, j) => {
                const x = 24 + (i % c) * w + j * tam,
                  y = 24 + Math.floor(i / c) * tam * 1.35;
                return (
                  rect(x, y, tam - 1, tam, COL[v], { trazo: '#94a3b8', g: 0.8 }) +
                  (tam > 13 ? texto(L[v], x + tam / 2, y + tam * 0.76, tam * 0.7) : '')
                );
              })
              .join(''),
          )
          .join('') +
        (m < s.t ? texto(`y ${numero(s.t - m, 0)} más`, 330, 466, 20, GRIS) : '') +
        texto(numero(s.t, 0), 805, 180, 80, AZUL) +
        texto(s.t === 1 ? 'caso' : 'casos', 805, 220, 26) +
        s.nom
          .split(' con ')
          .map((t, i) => texto(i ? `con ${t}` : t, 805, 310 + i * 32, 25))
          .join('')
      );
    },
    panel: s => ({
      lema: s.nom,
      datos: [['Total', numero(s.t, 0)]],
      texto: !s.t
        ? 'No hay ningún caso: no puedes elegir más letras de las que hay sin repetir.'
        : s.o
          ? s.r
            ? `${s.n} opciones en cada sitio: ${s.n}^${s.k} = ${s.t}`
            : `${Array.from({ length: s.k }, (_, i) => s.n - i).join(' · ')} = ${s.t}`
          : s.r
            ? 'El orden no cuenta y se puede repetir, como al elegir bolas de helado.'
            : `${Array.from({ length: s.k }, (_, i) => s.n - i).join(' · ')} : ${F(s.k)} = ${s.t}`,
    }),
    misiones: [
      [
        'De 5 personas hay que elegir 2 delegadas con el mismo cargo. ¿Cuántas parejas hay?',
        '¿Importa el orden? ¿Puede repetir una persona?',
        'Combinaciones: 5 · 4 : 2 = 10.',
        s => s.n === 5 && s.k === 2 && !s.o && !s.r,
      ],
      [
        'En una carrera de 6, ¿de cuántas formas puede quedar el podio?',
        'No es lo mismo el oro que el bronce.',
        'Variaciones: 6 · 5 · 4 = 120.',
        s => s.n === 6 && s.k === 3 && s.o === 1 && !s.r,
      ],
      [
        '¿Cuántas claves de 4 letras se hacen con 6 letras, si se pueden repetir?',
        'En cada sitio hay 6 opciones.',
        '6⁴ = 1.296.',
        s => s.n === 6 && s.k === 4 && s.o === 1 && s.r === 1,
      ],
      [
        '¿De cuántas formas se sientan 4 amigos en 4 sillas?',
        'Se usan todos y ninguno se repite.',
        'Permutaciones: 4! = 24.',
        s => s.n === 4 && s.k === 4 && s.o === 1 && !s.r,
      ],
      [
        'Encuentra un caso con justo 6 resultados sin que importe el orden y sin repetir.',
        'Prueba con 4 letras.',
        '4 sobre 2 son 6. Y 6 sobre 1, también.',
        s => !s.o && !s.r && s.t === 6,
      ],
    ],
  },
};
