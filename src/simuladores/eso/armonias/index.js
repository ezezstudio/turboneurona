import { TINTA, rect, circ, poli, sector, serie } from '../../../motor/trazos.js';

const NC = {
  0: 'rojo',
  30: 'naranja',
  60: 'amarillo',
  90: 'verde lima',
  120: 'verde',
  150: 'verde esmeralda',
  180: 'cian',
  210: 'azul celeste',
  240: 'azul',
  270: 'violeta',
  300: 'magenta',
  330: 'rosa',
};
const AR = { mono: [0], ana: [0, 30, -30], comp: [0, 180], tri: [0, 120, 240], split: [0, 150, 210] };

export default {
  titulo: 'Armonías de color',
  curso: '1.º y 2.º',
  texto: 'Gira la rueda del color y monta combinaciones.',
  cursos: {
    1: [
      'La rueda del color coloca los tonos en círculo. Los que están enfrente son complementarios: juntos se hacen más vivos el uno al otro. Los vecinos son análogos y dan calma.',
      'El tono es el nombre del color; la saturación, su viveza; la luminosidad, lo claro u oscuro que es.',
    ],
    2: [
      'Una armonía es una combinación que sigue una regla: análoga, complementaria, tríada… Suele funcionar mejor un color dominante, otro secundario y un acento pequeño.',
      'Los colores cálidos parecen acercarse; los fríos, alejarse.',
    ],
    mas2: [
      [
        'Dos ruedas',
        'Esta es la rueda de la luz, la de las pantallas: enfrente del rojo está el cian. En la de los pintores, que mezclan pigmentos, está el verde.',
      ],
      ['Leer sin esfuerzo', 'Para que un texto se lea, más que el tono importa el contraste de luminosidad.'],
    ],
  },
  lab: {
    pestana: 'La paleta',
    inicio: { r: 'mono', h: 210, s: 70, l: 50 },
    muestra: { r: 'tri', h: 210 },
    mandos: [
      {
        id: 'r',
        nombre: 'Armonía',
        opciones: [
          ['mono', 'Monocroma'],
          ['ana', 'Análoga'],
          ['comp', 'Complementaria'],
          ['tri', 'Tríada'],
          ['split', 'Complementaria dividida'],
        ],
      },
      ['h', 'Tono principal', 0, 330, 30, v => NC[v]],
      ['s', 'Saturación', 0, 100, 5, '%'],
      ['l', 'Luminosidad', 10, 90, 5, '%'],
    ],
    calcula(E) {
      const t = AR[E.r].map(d => (E.h + d + 360) % 360);
      return {
        t,
        c:
          E.r === 'mono'
            ? [0, 20, -20].map(d => `hsl(${E.h} ${E.s}% ${Math.max(5, Math.min(95, E.l + d))}%)`)
            : t.map(h => `hsl(${h} ${E.s}% ${E.l}%)`),
        cal: t.every(h => h <= 60 || h >= 330),
        fri: t.every(h => h >= 150 && h <= 270),
      };
    },
    etiqueta: s => `Armonía de ${s.t.map(h => NC[h]).join(', ')}`,
    dibuja(s) {
      const [a, b = a, c = b] = s.c,
        P = (h, r) => [230 + r * Math.sin((h * Math.PI) / 180), 240 - r * Math.cos((h * Math.PI) / 180)];
      return (
        rect(0, 0, 960, 480, '#fff') +
        serie(12, i =>
          sector(230, 240, 195, i * 30 - 15, i * 30 + 15, `hsl(${i * 30} ${s.s}% ${s.l}%)`, { trazo: '#fff', g: 2 }),
        ) +
        circ(230, 240, 100, '#fff') +
        (s.t.length > 1
          ? poli(
              s.t.map(h => P(h, 98)),
              'none',
              { trazo: TINTA, g: 4 },
            )
          : '') +
        s.t.map((h, i) => circ(...P(h, 148), i ? 14 : 20, 'none', { trazo: TINTA, g: 5 })).join('') +
        rect(490, 40, 440, 400, a, { r: 6 }) +
        circ(650, 200, 110, b) +
        poli(
          [
            [930, 440],
            [930, 230],
            [720, 440],
          ],
          c,
        ) +
        rect(520, 380, 150, 18, c) +
        rect(520, 408, 100, 10, b)
      );
    },
    nota: 'A la derecha, un cartel hecho solo con esos colores.',
    panel: s => ({
      lema: {
        mono: 'Monocroma',
        ana: 'Análoga',
        comp: 'Complementaria',
        tri: 'Tríada',
        split: 'Complementaria dividida',
      }[s.r],
      datos: [['Tonos', s.t.map(h => NC[h]).join(', ')]],
      texto: {
        mono: 'Un solo tono, más claro y más oscuro. Tranquila y fácil.',
        ana: 'Tonos vecinos. Suave, como un atardecer.',
        comp: 'Tonos opuestos. El máximo contraste.',
        tri: 'Tres tonos a la misma distancia. Alegre.',
        split: 'Un tono y los dos vecinos de su opuesto. Contraste, pero más suave.',
      }[s.r],
    }),
    misiones: [
      [
        'Haz una combinación de amarillo y azul, uno enfrente del otro.',
        'Elige la armonía de opuestos.',
        'En la rueda de la luz son complementarios.',
        s => s.r === 'comp' && s.t.includes(60),
      ],
      [
        'Prepara un cartel de otoño: tres tonos vecinos y todos cálidos.',
        'Análoga, alrededor del naranja.',
        'Rojo, naranja y amarillo: calor y cercanía.',
        s => s.r === 'ana' && s.cal && s.s > 0,
      ],
      [
        'Usa los tres colores de la luz con los que funciona una pantalla.',
        'Rojo, verde y azul están a la misma distancia.',
        'Es una tríada.',
        s => s.r === 'tri' && s.t.includes(0) && s.s > 0,
      ],
      [
        'Haz una paleta sin color: solo grises.',
        'Deja un único tono y quítale la viveza.',
        'Sin saturación, el tono da igual.',
        s => s.r === 'mono' && s.s === 0,
      ],
      [
        'Prepara un cartel tranquilo de mar: tres tonos fríos, claros (70 % o más) y poco vivos (50 % o menos).',
        'Análoga, alrededor del azul celeste.',
        'Los tonos pastel fríos relajan.',
        s => s.r === 'ana' && s.fri && s.l >= 70 && s.s <= 50 && s.s > 0,
      ],
    ],
  },
};
