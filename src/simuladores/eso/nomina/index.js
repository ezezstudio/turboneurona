import { TINTA, GRIS, AZUL, VERDE, NARANJA, rect, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const TR = [
  [12450, 19],
  [20200, 24],
  [35200, 30],
  [60000, 37],
  [300000, 45],
  [Infinity, 47],
];
const cuota = b => {
  let q = 0,
    a = 0;
  for (const [h, t] of TR) {
    if (b > a) q += ((Math.min(b, h) - a) * t) / 100;
    a = h;
  }
  return q;
};

export default {
  titulo: 'Una nómina por dentro',
  curso: '4.º',
  texto: 'Pasa del sueldo bruto al que llega a la cuenta, con los datos de España.',
  simulador: true,
  cursos: {
    4: [
      'El salario bruto es lo que dice el contrato. De ahí se restan la cotización a la Seguridad Social y la retención del IRPF. Lo que queda es el neto, lo que llega a la cuenta.',
      'La Seguridad Social paga las pensiones, las bajas y el paro. El IRPF es un impuesto progresivo: quien gana más paga un porcentaje mayor.',
    ],
    mas4: [
      [
        'Los tramos',
        'Pasar de tramo no hace que cobres menos. El porcentaje más alto se aplica solo a la parte que pasa del límite.',
      ],
      [
        'La empresa también paga',
        'Además del bruto, la empresa ingresa cerca de un 32 % más en la Seguridad Social. En la nómina también aparece.',
      ],
      ['Doce o catorce', 'Hay dos pagas extra. Si se reparten entre los doce meses, se dice que están prorrateadas.'],
    ],
  },
  lab: {
    pestana: 'El sueldo',
    inicio: { b: 20000, p: 14, h: 0 },
    muestra: { b: 32000 },
    mandos: [
      ['b', 'Bruto al año', 16000, 80000, 500, '€'],
      {
        id: 'p',
        nombre: 'Pagas',
        opciones: [
          [14, '14 pagas'],
          [12, '12 pagas'],
        ],
      },
      ['h', 'Hijos a cargo', 0, 4, 1, ''],
    ],
    calcula(E) {
      const ss = Math.min(E.b, 61214.4) * 0.065,
        n = E.b - ss,
        red =
          n <= 14852
            ? 7302
            : n <= 17673.52
              ? 7302 - 1.75 * (n - 14852)
              : n <= 19747.5
                ? 2364.34 - 1.14 * (n - 17673.52)
                : 0,
        base = Math.max(0, n - 2000 - red),
        min = 5550 + [0, 2400, 5100, 9100, 13600][E.h],
        irpf = Math.max(0, cuota(base) - cuota(min)),
        ne = n - irpf;
      return {
        ss,
        base,
        irpf,
        ne,
        pi: (irpf / E.b) * 100,
        mes: ne / E.p,
        bm: E.b / E.p,
        em: Math.min(E.b, 61214.4) * 0.32,
        tr: TR.find(([h]) => base <= h)[1],
      };
    },
    etiqueta: s => `De ${numero(s.b, 0)} euros brutos llegan ${numero(s.ne, 0)} al año`,
    dibuja(s) {
      const W = 880,
        k = v => (v / s.b) * W,
        a = k(s.ne),
        b = k(s.irpf),
        c = k(s.ss);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto(`Bruto: ${numero(s.b, 0)} € al año`, 40, 52, 28, TINTA, 'start') +
        rect(40, 76, a, 100, VERDE) +
        rect(40 + a, 76, b, 100, NARANJA) +
        rect(40 + a + b, 76, c, 100, AZUL) +
        texto('neto', 40 + a / 2, 136, 28, '#fff') +
        [
          [VERDE, 'Llega a tu cuenta', s.ne],
          [NARANJA, `IRPF, ${numero(s.pi, 1)} %`, s.irpf],
          [AZUL, 'Seguridad Social, 6,5 %', s.ss],
        ]
          .map(
            ([c2, t, v], i) =>
              rect(40, 212 + i * 50, 26, 26, c2) +
              texto(t, 80, 234 + i * 50, 24, TINTA, 'start') +
              texto(`${numero(v, 0)} €`, 520, 234 + i * 50, 24, TINTA, 'end'),
          )
          .join('') +
        rect(600, 206, 320, 160, '#fff', { trazo: GRIS, r: 6 }) +
        texto('Cada paga', 760, 242, 22, GRIS) +
        texto(`${numero(s.mes, 2)} €`, 760, 296, 44, VERDE) +
        texto(`${s.p} al año`, 760, 338, 21) +
        texto(`A la empresa le cuestas ${numero(s.b + s.em, 0)} €`, 40, 430, 23, GRIS, 'start')
      );
    },
    nota: 'Contrato indefinido, persona sola y tipos de 2026. El IRPF usa la escala de referencia y no las deducciones de cada comunidad: la nómina real varía un poco.',
    panel: s => ({
      cifra: ['Neto por paga', `${numero(s.mes, 2)} €`],
      datos: [
        ['Bruto por paga', `${numero(s.bm, 2)} €`],
        ['Retención de IRPF', `${numero(s.pi, 1)} %`],
        ['Tramo más alto', `${s.tr} %`],
      ],
      texto: 'El porcentaje del último tramo solo afecta a la última parte del sueldo.',
    }),
    misiones: [
      [
        'Encuentra un bruto con el que lleguen a la cuenta entre 1.990 y 2.010 € en 12 pagas.',
        'Pon 12 pagas y sube el bruto de poco en poco.',
        'De cada cuatro o cinco euros, uno sostiene pensiones, hospitales y escuelas.',
        s => s.p === 12 && s.mes >= 1990 && s.mes <= 2010,
      ],
      [
        'Mira cuánto cambia el IRPF de 30.000 € brutos al tener dos hijos. Ponlo.',
        'Compara con cero hijos.',
        'Baja unos mil euros al año.',
        s => s.b === 30000 && s.h === 2,
      ],
      [
        'Haz que el tramo más alto sea del 37 %, pero que la retención total no llegue al 25 %.',
        'Un sueldo alto, sin exagerar.',
        'Solo la última parte paga el 37 %.',
        s => s.tr === 37 && s.pi < 25,
      ],
      [
        '¿Es verdad que se puede cobrar menos por pasar de tramo? Busca un sueldo que acabe de pasar al 30 % y compara con 500 € menos.',
        'La base pasa de 20.200 €. Mira el dato «Tramo más alto».',
        'El neto siempre sube: es un mito.',
        s => s.tr === 30 && s.base - 500 < 20200,
      ],
    ],
  },
};
