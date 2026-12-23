import { TINTA, AZUL, rect, texto } from '../../../motor/trazos.js';
import { suena, frecuencia } from '../../../motor/sonido.js';

const N = ['do', 'do♯', 're', 're♯', 'mi', 'fa', 'fa♯', 'sol', 'sol♯', 'la', 'la♯', 'si', 'do'],
  BL = [0, 2, 4, 5, 7, 9, 11, 12],
  NE = [
    [1, 0],
    [3, 1],
    [6, 3],
    [8, 4],
    [10, 5],
  ];
const IN = [
  'unísono',
  'segunda menor',
  'segunda mayor',
  'tercera menor',
  'tercera mayor',
  'cuarta justa',
  'tritono',
  'quinta justa',
  'sexta menor',
  'sexta mayor',
  'séptima menor',
  'séptima mayor',
  'octava',
];
const AC = {
  '4,7': 'mayor',
  '3,7': 'menor',
  '3,6': 'disminuido',
  '4,8': 'aumentado',
  '4,7,10': 'de séptima de dominante',
  '4,7,11': 'mayor con séptima mayor',
  '3,7,10': 'menor con séptima',
};
const nom = n => {
  if (n.length === 2) return ['Intervalo', IN[n[1] - n[0]]];
  for (const r of n) {
    const k = [...new Set(n.map(v => (v - r + 12) % 12))]
      .filter(Boolean)
      .sort((a, b) => a - b)
      .join();
    if (AC[k]) return ['Acorde', `${N[r]} ${AC[k]}`];
  }
  return n.length
    ? [n.length === 1 ? 'Nota' : 'Grupo', n.length === 1 ? N[n[0]] : 'sin nombre sencillo']
    : ['', 'silencio'];
};

export default {
  titulo: 'Intervalos y acordes',
  curso: '1.º a 4.º',
  texto: 'Junta notas, escucha y ponles nombre.',
  cursos: {
    1: [
      'Un intervalo es la distancia entre dos notas. Se mide en tonos y semitonos: de una tecla a la siguiente, contando las negras, hay un semitono.',
      'De do a do hay 12 semitonos: es la octava.',
    ],
    2: [
      'Un acorde son tres notas o más a la vez. El acorde de tríada se forma con la fundamental, la tercera y la quinta.',
      'Si la tercera es mayor, de 4 semitonos, el acorde es mayor. Si es menor, de 3, el acorde es menor.',
    ],
    3: [
      'El acorde disminuido tiene la quinta de 6 semitonos y suena tenso. El aumentado, de 8, suena extraño.',
      'Las consonancias suenan estables. Las disonancias piden resolver.',
    ],
    4: [
      'Un acorde de séptima añade una cuarta nota. El de dominante, sol-si-re-fa, quiere ir a do: contiene un tritono.',
      'Un acorde está invertido si la nota más grave no es la fundamental.',
    ],
    mas3: [
      [
        'La razón física',
        'En la quinta justa, las frecuencias están en proporción de 3 a 2. Cuanto más sencilla es la proporción, más consonante suena.',
      ],
    ],
  },
  lab: {
    pestana: 'El teclado',
    inicio: { n: [0], oye: 0 },
    muestra: { n: [0, 4, 7] },
    mandos: [
      {
        boton: 'Escuchar',
        icono: 'pi pi-volume-up',
        principal: true,
        no: s => !s.n.length,
        hace: E => {
          suena(E.n.map(frecuencia), { dura: 1.4 });
          E.oye++;
        },
      },
      {
        boton: 'Nota a nota',
        icono: 'pi pi-volume-up',
        no: s => !s.n.length,
        hace: E => E.n.forEach((v, i) => suena([frecuencia(v)], { dura: 0.45, retraso: i * 0.45 })),
      },
      ...N.map((t, i) => ({
        boton: s => `${s.n.includes(i) ? 'Quitar' : 'Añadir'} ${i === 12 ? 'do agudo' : t}`,
        icono: 'pi pi-circle',
        hace: E => {
          E.n = E.n.includes(i) ? E.n.filter(v => v !== i) : [...E.n, i].sort((a, b) => a - b);
        },
      })),
      {
        boton: 'Borrar las notas',
        icono: 'pi pi-trash',
        hace: E => {
          E.n = [];
        },
      },
    ],
    pulsa(E, x, y) {
      let k = y < 260 ? NE.find(([, i]) => Math.abs(x - (60 + (i + 1) * 105)) < 34)?.[0] : undefined;
      if (k === undefined && x > 60 && x < 900 && y > 80) k = BL[Math.floor((x - 60) / 105)];
      if (k === undefined) return;
      if (E.n.includes(k)) E.n = E.n.filter(v => v !== k);
      else {
        E.n = [...E.n, k].sort((a, b) => a - b);
        suena([frecuencia(k)]);
      }
    },
    calcula(E) {
      const [q, t] = nom(E.n);
      return { q, t, st: E.n.length > 1 ? E.n.at(-1) - E.n[0] : 0 };
    },
    etiqueta: s => `Notas ${s.n.map(v => N[v]).join(', ')}: ${s.t}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      texto(`${s.q ? s.q + ': ' : ''}${s.t}`, 480, 50, 32, AZUL) +
      BL.map(
        (v, i) =>
          rect(60 + i * 105, 80, 105, 360, s.n.includes(v) ? '#7dd3fc' : '#fff', { trazo: TINTA, g: 3, r: 4 }) +
          texto(N[v], 112 + i * 105, 415, 26),
      ).join('') +
      NE.map(
        ([v, i]) =>
          rect(60 + (i + 1) * 105 - 34, 80, 68, 190, s.n.includes(v) ? AZUL : '#1e293b', { trazo: TINTA, g: 3, r: 4 }) +
          texto(N[v], 60 + (i + 1) * 105, 250, 18, '#fff'),
      ).join(''),
    nota: 'Toca las teclas del dibujo o usa los botones. Las teclas negras también se pueden llamar con bemoles: re♯ es la misma tecla que mi♭.',
    panel: s => ({
      lema: s.t[0].toUpperCase() + s.t.slice(1),
      datos:
        s.n.length > 1
          ? [
              ['Notas', s.n.map(v => N[v]).join(', ')],
              [
                'Semitonos entre vecinas',
                s.n
                  .slice(1)
                  .map((v, i) => v - s.n[i])
                  .join(' y '),
              ],
            ]
          : undefined,
      texto: 'Cuenta los semitonos: ahí está el secreto del nombre.',
    }),
    misiones: [
      [
        'Forma una quinta justa desde do y escúchala.',
        'Son siete semitonos.',
        'Do y sol: el intervalo más estable después de la octava.',
        s => s.n.join() === '0,7' && s.oye > 0,
      ],
      [
        'Forma el acorde de do mayor.',
        'Fundamental, 4 semitonos más y 3 más.',
        'Do, mi, sol.',
        s => s.t === 'do mayor',
      ],
      [
        'Conviértelo en menor cambiando una sola nota.',
        'Baja la de en medio.',
        'Con mi♭, que aquí es re♯. Un semitono cambia el carácter.',
        s => s.t === 'do menor',
      ],
      [
        'Busca un tritono: tres tonos justos.',
        'Seis semitonos.',
        'Do y fa♯. Suena tenso: pide moverse.',
        s => s.n.length === 2 && s.st === 6,
      ],
      [
        'Forma un acorde de séptima de dominante.',
        'A un acorde mayor, añádele una nota a 10 semitonos de la fundamental.',
        'Do, mi, sol y si♭. Está pidiendo ir a fa.',
        s => s.t.includes('dominante'),
      ],
    ],
  },
};
