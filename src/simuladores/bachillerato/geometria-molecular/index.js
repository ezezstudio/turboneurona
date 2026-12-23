import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, circ, elipse, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const GE = {
  '1/1': ['Lineal', 180],
  '2/0': ['Lineal', 180],
  '3/0': ['Trigonal plana', 120],
  '2/1': ['Angular', 119],
  '4/0': ['Tetraédrica', 109.5],
  '3/1': ['Pirámide trigonal', 107],
  '2/2': ['Angular', 104.5],
  '1/3': ['Lineal', 180],
  '5/0': ['Bipirámide trigonal', 0],
  '4/1': ['Balancín', 0],
  '3/2': ['Forma de T', 0],
  '2/3': ['Lineal', 180],
  '6/0': ['Octaédrica', 90],
  '5/1': ['Pirámide cuadrada', 0],
  '4/2': ['Cuadrada plana', 90],
};
const EJ = {
  '2/0': 'BeCl₂, CO₂',
  '3/0': 'BF₃',
  '2/1': 'SO₂',
  '4/0': 'CH₄',
  '3/1': 'NH₃',
  '2/2': 'H₂O',
  '5/0': 'PCl₅',
  '4/1': 'SF₄',
  '3/2': 'ClF₃',
  '2/3': 'XeF₂',
  '6/0': 'SF₆',
  '5/1': 'BrF₅',
  '4/2': 'XeF₄',
};
const Q = Math.sqrt(3) / 2,
  D = {
    2: [
      [1, 0, 0],
      [-1, 0, 0],
    ],
    3: [
      [1, 0, 0],
      [-0.5, 0, Q],
      [-0.5, 0, -Q],
    ],
    4: [
      [0, 1, 0],
      [0.943, -0.333, 0],
      [-0.471, -0.333, 0.816],
      [-0.471, -0.333, -0.816],
    ],
    5: [
      [1, 0, 0],
      [-0.5, 0, Q],
      [-0.5, 0, -Q],
      [0, 1, 0],
      [0, -1, 0],
    ],
    6: [
      [0, 1, 0],
      [0, -1, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
    ],
  };

export default {
  titulo: 'La forma de las moléculas',
  curso: '2.º',
  texto: 'Cuenta pares de electrones y predice la geometría.',
  cursos: {
    2: [
      'Los pares de electrones que rodean al átomo central se repelen y se colocan lo más lejos posible unos de otros. Es la teoría RPECV, y con ella se predice la forma de una molécula contando pares.',
      'Los pares sin compartir también ocupan sitio, y empujan más que los de enlace. Por eso el ángulo baja de 109,5° en el metano a 107° en el amoniaco y a 104,5° en el agua.',
      'Si las polaridades de los enlaces se anulan por simetría, la molécula es apolar, aunque sus enlaces sean polares. Es lo que pasa en el CO₂ y el CCl₄.',
    ],
    mas2: [
      [
        'Hibridación',
        'Con dos direcciones, sp; con tres, sp²; con cuatro, sp³. Explica los ángulos con orbitales mezclados.',
      ],
      [
        'La polaridad importa',
        'El agua es polar: por eso disuelve la sal y hierve a 100 °C. Si su molécula fuera recta, no habría océanos.',
      ],
    ],
  },
  lab: {
    pestana: 'La molécula',
    inicio: { e: 4, p: 0, g: 20, i: 1 },
    muestra: { e: 3, p: 1, g: 60 },
    mandos: [
      ['e', 'Átomos unidos al central', 2, 6, 1, ''],
      ['p', 'Pares sin compartir', 0, 3, 1, ''],
      ['g', 'Girar', 0, 360, 5, '°'],
      {
        id: 'i',
        nombre: 'Átomos de alrededor',
        opciones: [
          [1, 'Todos iguales'],
          [0, 'Uno distinto'],
        ],
      },
    ],
    calcula(E) {
      const n = E.e + E.p;
      if (n > 6 || !GE[`${E.e}/${E.p}`]) return { n, mal: true, ge: null };
      const d = D[n],
        l = n === 5 ? [0, 1, 2].slice(0, E.p) : n === 6 ? [0, 1].slice(0, E.p) : [...Array(E.p).keys()],
        en = d.filter((_, i) => !l.includes(i)),
        su = [0, 1, 2].map(k => en.reduce((t, v) => t + v[k], 0)),
        ap = E.i === 1 && Math.hypot(...su) < 0.02;
      return { n, mal: false, ge: GE[`${E.e}/${E.p}`], en, li: l.map(i => d[i]), ap, su, ej: EJ[`${E.e}/${E.p}`] };
    },
    etiqueta: s =>
      s.mal
        ? 'Demasiados pares alrededor del átomo'
        : `Geometría ${s.ge[0].toLowerCase()}, ${s.ap ? 'apolar' : 'polar'}`,
    dibuja(s) {
      if (s.mal)
        return (
          rect(0, 0, 960, 480, '#f8fafc') +
          texto(s.n > 6 ? 'No caben más de seis pares' : 'No se conoce ninguna así', 480, 220, 36, ROJO) +
          texto('Quita átomos o pares sin compartir.', 480, 270, 24, GRIS)
        );
      const a = (s.g * Math.PI) / 180,
        b = 0.35,
        R = 150,
        P = ([x, y, z]) => {
          const u = x * Math.cos(a) + z * Math.sin(a),
            w = -x * Math.sin(a) + z * Math.cos(a);
          return [320 + u * R, 240 - (y * Math.cos(b) - w * Math.sin(b)) * R, y * Math.sin(b) + w * Math.cos(b)];
        },
        L = [
          ...s.en.map((v, i) => {
            const [x, y, z] = P(v),
              r = 34 + z * 8,
              c = !s.i && !i ? NARANJA : '#7dd3fc';
            return [z, segmento(320, 240, x, y, TINTA, 9 + z * 3) + circ(x, y, r, c, { trazo: TINTA })];
          }),
          ...s.li.map(v => {
            const [x, y, z] = P(v.map(k => k * 0.62)),
              an = (Math.atan2(y - 240, x - 320) * 180) / Math.PI;
            return [
              z,
              `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${an.toFixed(1)})">${elipse(0, 0, 44, 27, '#fde047', { op: 0.8, trazo: '#a16207' })}${circ(6, -8, 5, TINTA)}${circ(6, 8, 5, TINTA)}</g>`,
            ];
          }),
          [0, circ(320, 240, 38, ROJO, { trazo: TINTA })],
        ].sort((m, n) => m[0] - n[0]);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        L.map(l => l[1]).join('') +
        texto(s.ge[0], 780, 120, s.ge[0].length > 15 ? 28 : 34, AZUL) +
        texto(s.ge[1] ? `${numero(s.ge[1], 1)}°` : s.n === 6 ? 'cerca de 90°' : '90° y 120°', 780, 176, 32) +
        texto(s.ap ? 'apolar' : 'polar', 780, 250, 30, s.ap ? VERDE : ROJO) +
        texto(s.i ? 'por ejemplo' : 'con todos iguales', 780, 330, 20, GRIS) +
        texto(s.ej, 780, 370, 32)
      );
    },
    nota: 'En amarillo, los pares sin compartir. Los ángulos son orientativos: cambian un poco de una molécula a otra.',
    panel: s =>
      s.mal
        ? { texto: 'Prueba con menos pares.' }
        : {
            lema: s.ge[0],
            datos: [
              ['Direcciones en total', s.n],
              ['De enlace', s.e],
              ['Sin compartir', s.p],
              ['Ejemplo', s.ej],
            ],
            texto: s.ap ? 'Las polaridades se anulan entre sí.' : 'La molécula tiene un lado más negativo que otro.',
          },
    misiones: [
      [
        'Monta la molécula de agua.',
        'El oxígeno tiene seis electrones de valencia: dos en enlaces y cuatro libres.',
        'Dos átomos y dos pares: angular, 104,5°.',
        s => s.e === 2 && s.p === 2,
      ],
      [
        'Monta una molécula lineal y apolar con el átomo central en medio, sin pares libres.',
        'Como el CO₂.',
        'Un doble enlace cuenta como una sola dirección.',
        s => s.e === 2 && !s.p && s.ap,
      ],
      [
        'Haz que un tetraedro sea polar sin poner pares libres.',
        'Rompe la simetría.',
        'Como el CH₃Cl: un átomo distinto basta.',
        s => s.e === 4 && !s.p && !s.i,
      ],
      [
        'Encuentra una molécula apolar que tenga pares libres.',
        'Los pares tienen que quedar enfrentados o repartidos por igual.',
        'XeF₄ o XeF₂: la simetría lo anula todo.',
        s => !s.mal && s.p > 0 && s.ap,
      ],
    ],
  },
};
