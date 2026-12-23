import { TINTA, AZUL, NARANJA, MORADO, rect, circ, texto, serie, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const g = (d, c, a, w) => a * Math.exp(-(((d - c) / w) ** 2));
const EST = d => 12 + g(d, 13, 80, 2.6) + g(d, 21, 42, 4.2),
  PRO = d => 4 + g(d, 21, 86, 4),
  LH = d => 8 + g(d, 14, 84, 1.1),
  GRO = d => (d <= 5 ? 9 - 1.5 * d : Math.min(12, 1.5 + (d - 5) * 0.85));
const fase = d => (d <= 5 ? 'Menstruación' : d < 13 ? 'Fase folicular' : d <= 15 ? 'Ovulación' : 'Fase lútea');

export default {
  titulo: 'El ciclo menstrual',
  curso: '3.º',
  texto: 'Recorre los días del ciclo con sus hormonas y sus cambios.',
  cursos: {
    3: [
      'El ciclo menstrual prepara el cuerpo para un posible embarazo. Se cuenta desde el primer día de la regla y suele durar entre 21 y 35 días.',
      'En cada ciclo madura un óvulo y el útero forma una capa interior, el endometrio. Si no hay embarazo, la capa se expulsa con sangre: es la menstruación.',
    ],
    mas3: [
      [
        'Quién manda',
        'La hipófisis, en el cerebro, suelta hormonas que hacen madurar el óvulo. El ovario fabrica estrógenos y progesterona, que actúan en el útero.',
      ],
      [
        'Días fértiles',
        'El óvulo vive cerca de un día y los espermatozoides, hasta cinco. Como la ovulación no siempre cae el mismo día, contar días no es un método anticonceptivo fiable. El preservativo, además, protege de infecciones.',
      ],
      ['Dolor', 'Una molestia suave es frecuente. Si el dolor no deja hacer vida normal, hay que consultarlo.'],
    ],
  },
  lab: {
    pestana: 'El día',
    inicio: { d: 1 },
    muestra: { d: 14 },
    mandos: [['d', 'Día del ciclo', 1, 28, 1, '']],
    calcula: ({ d }) => ({ fase: fase(d), e: EST(d), p: PRO(d), l: LH(d), g: GRO(d) }),
    etiqueta: s => `Día ${s.d}: ${s.fase.toLowerCase()}`,
    dibuja(s) {
      const G = grafica({
          y: 30,
          h: 210,
          ejeX: [1, 28, 3, ''],
          ejeY: [0, 100, 25, 'hormonas'],
          sinNumeros: true,
          curvas: [
            { f: EST, color: AZUL },
            { f: PRO, color: NARANJA },
            { f: LH, color: MORADO, guion: true },
          ],
        }),
        x = G.X(s.d);
      return (
        rect(0, 0, 960, 480, '#fdf2f8') +
        G +
        texto('estrógenos', 300, 90, 20, AZUL) +
        texto('progesterona', 830, 70, 20, NARANJA) +
        texto('LH', 520, 60, 20, MORADO) +
        serie(28, i => rect(G.X(i + 1) - 13, 440 - GRO(i + 1) * 9, 26, GRO(i + 1) * 9, i < 5 ? '#dc2626' : '#fb7185')) +
        serie(28, i => {
          const d = i + 1;
          return d % 3 === 1 ? texto(d, G.X(d), 464, 18) : '';
        }) +
        texto('capa del útero', 100, 300, 20, '#be123c', 'start') +
        (s.d < 14
          ? circ(x, 262, 6 + s.d, '#fde68a', { trazo: NARANJA })
          : s.d < 16
            ? circ(x + 16, 262, 8, '#fde68a', { trazo: NARANJA }) + circ(x - 6, 262, 14, '#fef3c7', { trazo: NARANJA })
            : circ(x, 262, Math.max(4, 28 - s.d), '#facc15', { trazo: NARANJA })) +
        segmento(x, 30, x, 440, TINTA, 3, { guion: true })
      );
    },
    nota: 'Ciclo de ejemplo de 28 días. En la adolescencia es normal que sea irregular.',
    dice: s =>
      ({
        Menstruación: 'La capa del útero se desprende.',
        'Fase folicular': 'Madura un óvulo y la capa vuelve a crecer.',
        Ovulación: 'El óvulo sale del ovario hacia la trompa.',
        'Fase lútea': 'El útero está listo. Si no hay embarazo, las hormonas bajan.',
      })[s.fase],
    panel: s => ({
      lema: s.fase,
      datos: [
        ['Día', s.d],
        ['Estrógenos', `${numero(s.e, 0)} %`],
        ['Progesterona', `${numero(s.p, 0)} %`],
        ['Capa del útero', `${numero(s.g, 0)} mm`],
      ],
      texto: 'Los porcentajes comparan cada hormona con un máximo de referencia.',
    }),
    misiones: [
      [
        'Busca el día de la ovulación.',
        'Una hormona sube de golpe justo entonces.',
        'El pico de LH hace que el óvulo salga.',
        s => s.d === 14,
      ],
      [
        'Encuentra un día en el que la progesterona esté en lo más alto.',
        'Es después de la ovulación.',
        'La progesterona mantiene la capa del útero.',
        s => s.p > 85,
      ],
      [
        'Encuentra el día en que la capa del útero es más fina.',
        'Justo al acabar la regla.',
        'Desde ahí vuelve a crecer.',
        s => s.g < 2,
      ],
      [
        'Busca un día de la fase folicular con más de la mitad de estrógenos.',
        'Muy cerca de la ovulación.',
        'Los estrógenos hacen crecer la capa y, al subir, disparan la LH.',
        s => s.fase === 'Fase folicular' && s.e > 50,
      ],
    ],
  },
};
