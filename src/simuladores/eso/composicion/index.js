import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { GRIS, ROJO, VERDE, circ, poli, rect, segmento, serie, texto } from '../../../motor/trazos.js';

/* El cuadro va de 90 a 870 (780 de ancho) y de 20 a 420. Las posiciones van de -10 a 10 desde el centro */
const X = v => 480 + v * 36,
  Y = v => 220 - v * 18;
const TONO = ['#e2e8f0', '#94a3b8', '#475569', '#0f172a'],
  NOMBRE = ['Muy claro', 'Claro', 'Oscuro', 'Muy oscuro'];
/* Peso visual: el área multiplicada por lo que contrasta con el fondo blanco */
const peso = (r, tono) => (r / 10) ** 2 * (0.4 + tono * 0.4);

export default {
  titulo: 'Equilibrio y composición',
  curso: '2.º a 4.º',
  texto: 'Coloca dos formas en un cuadro y busca el equilibrio, con simetría y sin ella.',
  cursos: {
    2: [
      'Componer es decidir dónde va cada cosa. Cada elemento tiene un peso visual: pesa más lo grande, lo oscuro, lo que contrasta y lo que está lejos del centro.',
      'Una composición está equilibrada si los pesos de los dos lados se compensan. La simétrica pone lo mismo a cada lado: es serena y formal.',
    ],
    3: [
      'La asimétrica equilibra cosas distintas: una forma grande cerca del centro con una pequeña y oscura cerca del borde, como en un balancín. Es más dinámica.',
      'La regla de los tercios divide el cuadro en nueve partes y pone lo importante en uno de los cuatro cruces. Es una ayuda, no una obligación.',
    ],
    4: [
      'También se puede desequilibrar a propósito, para dar tensión o movimiento. Lo importante es que sea una decisión.',
    ],
    mas2: [
      [
        'Ritmo y proporción',
        'Repetir formas a intervalos crea ritmo, como en una fachada con ventanas. La proporción compara los tamaños entre sí.',
      ],
    ],
    mas4: [
      [
        'Míralo en los museos',
        'Busca «Las hilanderas» o «Las meninas», de Velázquez. Localiza el eje, los tercios y hacia dónde van las miradas de los personajes.',
      ],
      [
        'Límites de este modelo',
        'Aquí el peso sale de una fórmula inventada. En una obra real también pesan el color, la textura, una cara o una mirada.',
      ],
    ],
  },
  dibujo: lamina('#f1f5f9', d => {
    d.caja(14, 8, 132, 62, '#fff', { trazo: '#1e293b', g: 3 });
    d.circulo(58, 38, 21, '#94a3b8');
    d.circulo(128, 44, 9, '#0f172a');
    d.figura(
      [
        [80, 74],
        [71, 88],
        [89, 88],
      ],
      '#15803d',
    );
    d.segmento(20, 73, 140, 73, '#15803d', 3);
  }),
  lab: {
    pestana: 'El cuadro',
    inicio: { ar: 70, at: 1, ax: -5, ay: 0, br: 40, bt: 1, bx: 7, by: 0, guia: 'n', m: 'a' },
    muestra: { ar: 90, at: 1, ax: -3, br: 40, bt: 3, bx: 7, by: 3 },
    titular: {
      id: 'm',
      nombre: 'Forma',
      opciones: [
        ['a', 'Círculo'],
        ['b', 'Cuadrado'],
      ],
    },
    mandos: [
      ...['a', 'b'].flatMap(k => [
        [`${k}r`, 'Tamaño', 20, 110, 10, '', s => s.m === k],
        [`${k}t`, 'Tono', 0, 3, 1, v => NOMBRE[v], s => s.m === k],
        [
          `${k}x`,
          'Izquierda o derecha',
          -9,
          9,
          1,
          v => (v ? `${Math.abs(v)} a la ${v < 0 ? 'izquierda' : 'derecha'}` : 'centro'),
          s => s.m === k,
        ],
        [
          `${k}y`,
          'Abajo o arriba',
          -8,
          8,
          1,
          v => (v ? `${Math.abs(v)} hacia ${v < 0 ? 'abajo' : 'arriba'}` : 'centro'),
          s => s.m === k,
        ],
      ]),
      {
        id: 'guia',
        nombre: 'Guías',
        opciones: [
          ['n', 'Ninguna'],
          ['e', 'Eje'],
          ['t', 'Tercios'],
        ],
      },
    ],
    pulsa(E, x, y) {
      if (y > 420) return;
      E[`${E.m}x`] = Math.max(-9, Math.min(9, Math.round((x - 480) / 36)));
      E[`${E.m}y`] = Math.max(-8, Math.min(8, Math.round((220 - y) / 18)));
    },
    calcula(E) {
      const pa = peso(E.ar, E.at),
        pb = peso(E.br, E.bt),
        giro = pa * E.ax + pb * E.bx,
        total = Math.abs(pa * E.ax) + Math.abs(pb * E.bx),
        inclina = total ? giro / Math.max(total, 40) : 0;
      const lados = E.ax * E.bx < 0,
        simetrica = lados && E.ax === -E.bx && E.ar === E.br && E.at === E.bt && E.ay === E.by;
      const tercio = k =>
        Math.abs(Math.abs(E[`${k}x`] * 36) - 130) <= 26 && Math.abs(Math.abs(E[`${k}y`] * 18) - 66.7) <= 18;
      return {
        pa,
        pb,
        inclina,
        simetrica,
        lados,
        equilibrio: Math.abs(inclina) < 0.08,
        tercioA: tercio('a'),
        tercioB: tercio('b'),
      };
    },
    etiqueta: s =>
      `Un cuadro con un círculo y un cuadrado. ${s.equilibrio ? 'Está equilibrado' : `Pesa más el lado ${s.inclina < 0 ? 'izquierdo' : 'derecho'}`}`,
    dibuja(s) {
      const cae = s.inclina * 24,
        piezas = [
          [s.ar, circ(X(s.ax), Y(s.ay), s.ar, TONO[s.at], { trazo: GRIS, g: s.at ? 0 : 1.5 })],
          [
            s.br,
            rect(X(s.bx) - s.br * 0.89, Y(s.by) - s.br * 0.89, s.br * 1.78, s.br * 1.78, TONO[s.bt], {
              trazo: GRIS,
              g: s.bt ? 0 : 1.5,
            }),
          ],
        ].sort((a, b) => b[0] - a[0]);
      return (
        rect(0, 0, 960, 480, '#e7e5e4') +
        `<clipPath id="marco-composicion"><rect x="90" y="20" width="780" height="400"/></clipPath>` +
        rect(90, 20, 780, 400, '#fff') +
        `<g clip-path="url(#marco-composicion)">${piezas.map(p => p[1]).join('')}</g>` +
        (s.guia === 'e' ? segmento(480, 20, 480, 420, ROJO, 2.5, { guion: '10 8' }) : '') +
        (s.guia === 't'
          ? serie(
              2,
              i =>
                segmento(350 + i * 260, 20, 350 + i * 260, 420, ROJO, 2.5, { guion: '10 8' }) +
                segmento(90, 153 + i * 134, 870, 153 + i * 134, ROJO, 2.5, { guion: '10 8' }),
            )
          : '') +
        rect(90, 20, 780, 400, 'none', { trazo: '#1e293b', g: 6 }) +
        poli(
          [
            [480, 444],
            [464, 474],
            [496, 474],
          ],
          s.equilibrio ? VERDE : ROJO,
        ) +
        segmento(300, 444 - cae, 660, 444 + cae, s.equilibrio ? VERDE : ROJO, 6) +
        texto(
          s.equilibrio ? 'Equilibrado' : s.inclina < 0 ? 'Pesa a la izquierda' : 'Pesa a la derecha',
          700,
          462,
          20,
          GRIS,
          'start',
        )
      );
    },
    nota: 'Elige una forma y toca el cuadro para moverla. El balancín de abajo compara los pesos.',
    dice: s =>
      s.simetrica
        ? 'Simetría: lo mismo a cada lado. Da calma.'
        : s.equilibrio
          ? s.lados
            ? 'Equilibrio sin simetría: distintas, pero compensadas.'
            : 'Todo está cerca del centro: equilibrado y muy quieto.'
          : `Pesa más el lado ${s.inclina < 0 ? 'izquierdo' : 'derecho'}: hay tensión.`,
    panel: s => ({
      lema: s.simetrica
        ? 'Composición simétrica'
        : s.equilibrio
          ? 'Composición equilibrada'
          : 'Composición desequilibrada',
      texto: 'El peso visual crece con el tamaño y con lo oscuro. Su efecto crece al alejarse del centro.',
      datos: [
        ['Peso del círculo', numero(s.pa, 0)],
        ['Peso del cuadrado', numero(s.pb, 0)],
        [
          'En un cruce de tercios',
          [s.tercioA && 'círculo', s.tercioB && 'cuadrado'].filter(Boolean).join(' y ') || 'ninguna forma',
        ],
      ],
    }),
    misiones: [
      [
        'Haz una composición simétrica.',
        'Mismo tamaño, mismo tono, misma altura y a la misma distancia del centro.',
        'Es la de las fachadas y los escudos: seria y estable.',
        s => s.simetrica,
      ],
      [
        'Equilibra una forma grande con otra que sea la mitad o menos.',
        'La pequeña, más oscura y más lejos.',
        'Equilibrio asimétrico: funciona como un balancín.',
        s => s.equilibrio && s.lados && Math.max(s.ar, s.br) >= 2 * Math.min(s.ar, s.br),
      ],
      [
        'Equilibra dos formas del mismo tamaño y de distinto tono.',
        'La clara tiene que alejarse más del centro.',
        'Lo oscuro pesa más sobre un fondo blanco.',
        s => s.equilibrio && s.lados && s.ar === s.br && s.at !== s.bt,
      ],
      [
        'Pon el cuadrado en un cruce de los tercios y deja el cuadro equilibrado.',
        'Enciende la guía «Tercios».',
        'El centro del interés no tiene por qué estar en el centro.',
        s => s.tercioB && s.equilibrio && s.lados,
      ],
      [
        'Desequilibra el cuadro a propósito: las dos formas al mismo lado.',
        'Lleva las dos a la izquierda o las dos a la derecha.',
        'El vacío del otro lado también habla: da tensión, soledad o movimiento.',
        s => s.ax * s.bx > 0 && Math.min(Math.abs(s.ax), Math.abs(s.bx)) >= 4,
      ],
    ],
  },
};
