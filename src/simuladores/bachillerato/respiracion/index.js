import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  circ,
  camino,
  linea,
  texto,
  flecha,
  serie,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = [
  ['Glucólisis', 'en el citosol', '1 glucosa → 2 piruvatos', 2, 2, 0, 0],
  ['Entrada en la mitocondria', 'en la matriz', '2 piruvatos → 2 acetil-CoA + 2 CO₂', 0, 2, 0, 2],
  ['Ciclo de Krebs', 'en la matriz', '2 acetil-CoA → 4 CO₂', 2, 6, 2, 4],
  ['Cadena respiratoria', 'en la membrana interna', 'NADH, FADH₂ y O₂ → agua y ATP', 0, 0, 0, 0],
];

export default {
  titulo: 'La respiración celular',
  curso: '2.º',
  texto: 'Sigue la glucosa hasta el ATP, con oxígeno y sin él.',
  simulador: true,
  cursos: {
    2: [
      'La respiración celular saca la energía de la glucosa poco a poco y la guarda en ATP. Tiene cuatro etapas: glucólisis, formación de acetil-CoA, ciclo de Krebs y cadena respiratoria.',
      'Casi todo el ATP sale al final. El NADH y el FADH₂ llevan electrones a la membrana interna; al pasar de una proteína a otra, se bombean protones, y al volver mueven la ATP sintasa, una turbina molecular. El último en recibir los electrones es el oxígeno, y se forma agua.',
      'Sin oxígeno, la cadena se para. La célula fermenta: así recupera el NAD⁺ y puede seguir con la glucólisis, pero solo gana 2 ATP por glucosa.',
    ],
    mas2: [
      [
        '¿36, 38 o 30?',
        'Muchos libros dan 38 ATP, contando 3 por NADH y 2 por FADH₂. Las medidas actuales dan 2,5 y 1,5, y un total de unos 30 a 32.',
      ],
      [
        'Yogur, pan y vino',
        'Las bacterias del yogur hacen fermentación láctica. Las levaduras, alcohólica: el CO₂ hincha el pan.',
      ],
      ['El cianuro', 'Bloquea la última proteína de la cadena. La célula tiene oxígeno, pero no puede usarlo.'],
      [
        'Una mitocondria prestada',
        'Las mitocondrias tienen su propio ADN: vienen de una bacteria que se quedó a vivir dentro de otra célula hace unos 2.000 millones de años.',
      ],
    ],
  },
  lab: {
    pestana: 'La célula',
    inicio: { p: 0, o: 1, c: 0, f: 'lac', t: 0 },
    muestra: { p: 4 },
    mandos: [
      {
        id: 'o',
        nombre: 'Oxígeno',
        opciones: [
          [1, 'Hay'],
          [0, 'No hay'],
        ],
      },
      {
        id: 'c',
        nombre: 'Cianuro',
        opciones: [
          [0, 'No'],
          [1, 'Sí'],
        ],
      },
      {
        id: 'f',
        nombre: 'Si fermenta',
        opciones: [
          ['lac', 'A lactato'],
          ['alc', 'A etanol'],
        ],
        si: s => !s.aer,
      },
      {
        boton: 'Etapa siguiente',
        icono: 'pi pi-arrow-right',
        principal: true,
        no: s => s.p >= s.max,
        hace: E => {
          E.p++;
        },
      },
      {
        boton: 'Otra glucosa',
        icono: 'pi pi-refresh',
        hace: E => {
          E.p = 0;
        },
      },
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * 0.5) % 1;
    },
    calcula(E) {
      const aer = E.o === 1 && !E.c,
        max = aer ? 4 : 2,
        p = Math.min(E.p, max);
      let a = 0,
        n = 0,
        f = 0,
        c = 0;
      if (aer)
        for (let i = 0; i < p; i++) {
          a += F[i][3];
          n += F[i][4];
          f += F[i][5];
          c += F[i][6];
        }
      else {
        if (p > 0) {
          a = 2;
          n = 2;
        }
        if (p > 1) {
          n = 0;
          c = E.f === 'alc' ? 2 : 0;
        }
      }
      if (aer && p === 4) {
        a += n * 2.5 + f * 1.5;
        n = 0;
        f = 0;
      }
      return { aer, max, pa: p, at: a, na: n, fa: f, co: c, ef: ((a * 30.5) / 2870) * 100 };
    },
    etiqueta: s => `Etapa ${s.pa}: ${numero(s.at, 0)} ATP`,
    dibuja(s) {
      const on = i => s.pa > i,
        act = s.pa - 1,
        E1 = (i, x, y, w, h, t, u) =>
          rect(x, y, w, h, act === i ? '#fde68a' : on(i) ? '#dcfce7' : '#fff', {
            trazo: act === i ? NARANJA : on(i) ? VERDE : '#94a3b8',
            g: 3,
            r: 8,
          }) +
          texto(t, x + w / 2, y + h / 2 - 2, 22) +
          texto(u, x + w / 2, y + h / 2 + 24, 18, GRIS);
      return (
        rect(0, 0, 960, 480, '#eff6ff') +
        texto('citosol', 20, 30, 20, GRIS, 'start') +
        E1(0, 40, 60, 250, 80, 'Glucólisis', '+2 ATP, +2 NADH') +
        (s.aer
          ? flecha(165, 146, 165, 232, TINTA, 4) +
            camino('M60 230Q30 440 200 450H560Q720 440 690 320Q670 210 500 214H180Q80 210 60 230Z', '#fed7aa', {
              trazo: '#c2410c',
              g: 6,
            }) +
            linea(
              Array.from({ length: 23 }, (_, i) => [470 + i * 9, i % 2 ? 330 : 250]),
              '#c2410c',
              3,
            ) +
            E1(1, 90, 240, 170, 74, 'Acetil-CoA', '+2 NADH') +
            E1(2, 90, 350, 210, 78, 'Ciclo de Krebs', '+2 ATP, +6 NADH') +
            E1(3, 400, 350, 256, 78, 'Cadena respiratoria', 'casi todo el ATP') +
            (act === 3
              ? serie(8, i => circ(420 + i * 30, 338 - ((s.t + i * 0.2) % 1) * 60, 5, ROJO)) +
                texto('H⁺', 560, 240, 21, ROJO)
              : '')
          : flecha(296, 100, 380, 100, TINTA, 4) +
            E1(1, 390, 60, 260, 80, 'Fermentación', s.f === 'lac' ? '2 lactatos' : '2 etanol + 2 CO₂') +
            camino('M60 260Q30 430 200 440H560Q720 430 690 330Q670 240 500 244H180Q80 240 60 260Z', '#e2e8f0', {
              trazo: '#94a3b8',
              g: 5,
            }) +
            texto(s.c ? 'mitocondria bloqueada' : 'mitocondria parada: falta oxígeno', 380, 350, 23, GRIS)) +
        rect(720, 0, 240, 480, '#fff') +
        texto('ATP', 840, 60, 24, GRIS) +
        texto(numero(s.at, 0), 840, 130, 68, VERDE) +
        [
          ['NADH', s.na, AZUL],
          ['FADH₂', s.fa, MORADO],
          ['CO₂', s.co, GRIS],
        ]
          .map(([t, v, c], i) => texto(t, 790, 220 + i * 60, 24, c) + texto(numero(v, 0), 890, 222 + i * 60, 32, c))
          .join('') +
        texto('energía guardada', 840, 420, 19, GRIS) +
        texto(`${numero(s.ef, 0)} %`, 840, 454, 28)
      );
    },
    nota: 'Por cada glucosa. Se cuentan 2,5 ATP por NADH y 1,5 por FADH₂. El transporte del NADH del citosol puede restar uno o dos.',
    panel: s => ({
      lema: !s.pa ? 'Una glucosa entera' : s.aer ? F[s.pa - 1][0] : s.pa === 1 ? 'Glucólisis' : 'Fermentación',
      texto: !s.pa
        ? 'Pasa a la primera etapa.'
        : s.aer
          ? `${F[s.pa - 1][2]}. Ocurre ${F[s.pa - 1][1]}.`
          : s.pa === 1
            ? 'Es la única etapa que da ATP sin oxígeno.'
            : 'No da ATP, pero recupera el NAD⁺ que hace falta para seguir.',
    }),
    misiones: [
      [
        'Lleva una glucosa hasta el final con oxígeno.',
        'Son cuatro etapas.',
        '32 ATP, 6 CO₂ y agua. El 34 % de la energía; el resto es calor.',
        s => s.aer && s.pa === 4,
      ],
      [
        'Haz lo que ocurre en un músculo en un esprint: sin oxígeno suficiente, hasta el final.',
        'Fermentación láctica.',
        'Solo 2 ATP, pero muy deprisa.',
        s => !s.o && s.f === 'lac' && s.pa === 2,
      ],
      [
        'Fabrica el CO₂ que hincha el pan.',
        'Las levaduras fermentan de otra forma.',
        'El alcohol se evapora en el horno.',
        s => !s.aer && s.f === 'alc' && s.pa === 2 && s.co === 2,
      ],
      [
        'Averigua por qué el cianuro mata aunque haya oxígeno.',
        'Ponlo con oxígeno y avanza.',
        'Bloquea la cadena: la célula se queda con 2 ATP por glucosa y no le bastan.',
        s => s.o === 1 && s.c === 1 && s.pa === 2,
      ],
    ],
  },
};
