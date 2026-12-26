import { lamina } from '../../../motor/dibujo.js';
import { TINTA, circ, gira, poli, rect, segmento } from '../../../motor/trazos.js';

const PALETA = {
  c: [
    'Cálidos',
    ['#dc2626', '#f97316', '#facc15', '#fb7185'],
    '#fff7ed',
    'Rojo, naranja y amarillo recuerdan al fuego y al sol. Parecen acercarse.',
  ],
  f: [
    'Fríos',
    ['#1d4ed8', '#0891b2', '#16a34a', '#7c3aed'],
    '#eff6ff',
    'Azul, verde y morado recuerdan al agua y a la noche. Dan calma.',
  ],
  m: [
    'Primarios',
    ['#dc2626', '#1d4ed8', '#facc15', '#1e293b'],
    '#ffffff',
    'Rojo, azul y amarillo. De ellos salen casi todos los demás colores de la pintura.',
  ],
};
const FORMA = {
  c: ['Círculos', 'Los círculos parecen rodar y flotar.'],
  r: ['Cuadrados', 'Los cuadrados parecen firmes y tranquilos.'],
  t: ['Triángulos', 'Los triángulos tienen puntas: parecen moverse o avisar.'],
  l: ['Líneas', 'Las líneas llevan la mirada de un lado a otro.'],
};
/* Números que parecen al azar, pero salen siempre igual */
const azar = i => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
function pieza(f, x, y, r, color) {
  if (f === 'c') return circ(x, y, r, color);
  if (f === 'r') return rect(x - r, y - r, r * 2, r * 2, color);
  if (f === 't')
    return poli(
      [
        [x - r, y + r * 0.8],
        [x, y - r],
        [x + r, y + r * 0.8],
      ],
      color,
    );
  return segmento(x - r * 1.3, y, x + r * 1.3, y, color, Math.max(5, r / 4));
}

export default {
  titulo: 'Pinta como un artista',
  curso: '1.º a 3.º',
  texto: 'Elige colores, formas y orden, y descubre qué se siente al mirar tu cuadro.',
  cursos: {
    1: [
      'Un cuadro no tiene que parecerse a algo de verdad. También se puede pintar solo con formas y colores.',
      'Hay colores cálidos, como el rojo y el naranja, y colores fríos, como el azul y el verde.',
    ],
    2: [
      'Las formas en orden dan calma. Las formas desordenadas parecen moverse.',
      'El tamaño también cuenta: lo grande se ve primero.',
    ],
    3: [
      'Los artistas que pintan con formas y colores, sin copiar cosas, hacen arte abstracto. Vasili Kandinsky pintaba escuchando música. Piet Mondrian usaba líneas rectas y colores primarios.',
      'Sonia Delaunay llenaba sus cuadros y sus telas de círculos de colores. Mira los tuyos: ¿se parecen a los de alguno?',
    ],
    mas3: [
      [
        'Ponle título',
        'Un título cambia lo que vemos. Llama a tu cuadro «Tormenta», y luego «Fiesta». ¿Lo miras igual?',
      ],
    ],
  },
  dibujo: lamina('#fff7ed', d => {
    d.caja(22, 10, 116, 70, '#fff', { trazo: '#78350f', g: 5 });
    d.circulo(56, 40, 19, '#1d4ed8');
    d.circulo(56, 40, 9, '#facc15');
    d.figura(
      [
        [84, 64],
        [102, 26],
        [120, 64],
      ],
      '#dc2626',
    );
    d.caja(36, 62, 26, 9, '#1e293b');
  }),
  lab: {
    pestana: 'Tu cuadro',
    inicio: { c: 'm', f: 'c', n: 6, t: 30, o: 'f', giro: 0, otra: 0 },
    mandos: [
      { id: 'c', nombre: 'Colores', opciones: Object.entries(PALETA).map(([k, v]) => [k, v[0]]) },
      { id: 'f', nombre: 'Formas', opciones: Object.entries(FORMA).map(([k, v]) => [k, v[0]]) },
      {
        id: 'o',
        nombre: 'Orden',
        opciones: [
          ['f', 'En filas'],
          ['d', 'Por todas partes'],
        ],
      },
      ['n', 'Cuántas', 1, 24, 1],
      ['t', 'Tamaño', 15, 90, 5, v => (v < 35 ? 'Pequeño' : v < 65 ? 'Mediano' : 'Grande')],
      ['giro', 'Inclinar', 0, 90, 15, v => `${v}°`],
      { boton: 'Otra mezcla', icono: 'pi pi-refresh', hace: E => (E.otra = (E.otra + 1) % 40) },
    ],
    calcula({ c, o, giro, f }) {
      const quieto = o === 'f' && giro % 90 === 0;
      return {
        siente:
          c === 'f'
            ? quieto
              ? 'Calma'
              : 'Agua que se mueve'
            : c === 'c'
              ? quieto
                ? 'Calor'
                : 'Fiesta, energía'
              : quieto
                ? 'Orden'
                : 'Juego',
        color: PALETA[c],
        forma: FORMA[f],
        quieto,
      };
    },
    etiqueta: s =>
      `Un cuadro abstracto con ${s.n} formas: ${s.forma[0].toLowerCase()} en colores ${s.color[0].toLowerCase()}`,
    dibuja(s) {
      const filas = s.n <= 6 ? 1 : s.n <= 14 ? 2 : 3,
        porFila = Math.ceil(s.n / filas);
      let t = '';
      for (let i = 0; i < s.n; i++) {
        const k = i + s.otra * 31,
          fila = Math.floor(i / porFila),
          enFila = Math.min(porFila, s.n - fila * porFila);
        const x = s.o === 'f' ? 110 + (740 * ((i % porFila) + 0.5)) / enFila : 130 + azar(k) * 700,
          y = s.o === 'f' ? 50 + (380 * (fila + 0.5)) / filas : 70 + azar(k + 500) * 340,
          r = s.o === 'f' ? s.t : s.t * (0.6 + azar(k + 900) * 0.8);
        t += gira(
          s.o === 'f' ? s.giro : s.giro + azar(k + 77) * s.giro,
          x,
          y,
          pieza(s.f, x, y, r, s.color[1][(i + s.otra) % 4]),
        );
      }
      return (
        rect(0, 0, 960, 480, '#e7e5e4') +
        `<clipPath id="lienzo-artista"><rect x="100" y="40" width="760" height="400"/></clipPath>` +
        rect(100, 40, 760, 400, s.color[2]) +
        `<g clip-path="url(#lienzo-artista)">${t}</g>` +
        rect(90, 30, 780, 420, 'none', { trazo: '#78350f', g: 20 }) +
        rect(100, 40, 760, 400, 'none', { trazo: TINTA, g: 2 })
      );
    },
    nota: 'No hay cuadros mal hechos. Prueba y mira qué te hace sentir.',
    dice: s => `Este cuadro puede hacer pensar en: ${s.siente.toLowerCase()}. ¿Y a ti?`,
    panel: s => ({
      lema: `Colores ${s.color[0].toLowerCase()}`,
      texto: [s.color[3], s.forma[1]],
      datos: [
        ['Formas', `${s.n} ${s.forma[0].toLowerCase()}`],
        ['Orden', s.quieto ? 'Tranquilo' : 'Con movimiento'],
      ],
    }),
    misiones: [
      [
        'Pinta algo que dé calma: colores fríos y formas en filas.',
        'No inclines las formas.',
        'Colores fríos y mucho orden: parece el mar en un día tranquilo.',
        s => s.c === 'f' && s.quieto,
      ],
      [
        'Pinta una fiesta: colores cálidos, por todas partes y quince formas o más.',
        'Sube «Cuántas».',
        '¡Cuánto movimiento! Los colores cálidos llaman la atención.',
        s => s.c === 'c' && s.o === 'd' && s.n >= 15,
      ],
      [
        'Haz un cuadro con una sola forma muy grande.',
        'Baja «Cuántas» y sube «Tamaño».',
        'Cuando hay una sola cosa, miramos solo eso.',
        s => s.n === 1 && s.t >= 65,
      ],
      [
        'Pinta lluvia: líneas inclinadas y colores fríos.',
        'Usa «Inclinar».',
        'Nadie ha dibujado una gota y ya parece que llueve.',
        s => s.f === 'l' && s.c === 'f' && s.giro >= 30 && s.n >= 10,
      ],
    ],
  },
};
