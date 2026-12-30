import { AZUL, VERDE, ROJO, NARANJA, rect, circ, camino, poli, texto, serie, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Enzimas en acción',
  curso: '2.º',
  texto: 'Cambia sustrato, temperatura y pH y mide la velocidad.',
  simulador: true,
  cursos: {
    2: [
      'Una enzima es un catalizador biológico, casi siempre una proteína. Su centro activo encaja con el sustrato y baja la energía de activación. Es específica: cada una hace su trabajo.',
      'Al aumentar el sustrato, la velocidad sube hasta un máximo, Vmax, cuando todas las enzimas están ocupadas. La ecuación de Michaelis-Menten es v = Vmax·[S] : (Km + [S]). Km es la concentración con la que se llega a la mitad de Vmax: cuanto más baja, más afinidad.',
      'Un inhibidor competitivo ocupa el centro activo: sube la Km aparente, pero no cambia Vmax. Uno no competitivo se une a otro sitio y baja Vmax.',
      'Cada enzima tiene una temperatura y un pH óptimos. Con demasiado calor se desnaturaliza: pierde su forma y no la recupera.',
    ],
    mas2: [
      [
        'Medicamentos',
        'El ibuprofeno compite con el sustrato de una enzima que provoca la inflamación. La aspirina la bloquea para siempre.',
      ],
      ['La fiebre', 'A partir de 41 o 42 grados, algunas proteínas empiezan a fallar.'],
      [
        'En la cocina',
        'La leche sin lactosa lleva lactasa añadida. La piña fresca no deja cuajar la gelatina porque sus enzimas rompen las proteínas.',
      ],
    ],
  },
  lab: {
    pestana: 'La enzima',
    inicio: { S: 2, T: 25, p: 7, i: 0, I: 5, t: 0 },
    muestra: { S: 8, T: 37, i: 1, t: 0.4 },
    mandos: [
      ['S', 'Sustrato', 0, 40, 0.5, 'mM'],
      ['T', 'Temperatura', 0, 70, 1, '°C'],
      ['p', 'pH', 2, 12, 0.5, ''],
      {
        id: 'i',
        nombre: 'Inhibidor',
        opciones: [
          [0, 'Ninguno'],
          [1, 'Competitivo'],
          [2, 'No competitivo'],
        ],
      },
      ['I', 'Cantidad de inhibidor', 1, 20, 1, 'mM', s => s.i > 0],
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * 0.4) % 1;
    },
    calcula(E) {
      const fT = 2 ** ((E.T - 37) / 10) / (1 + Math.exp((E.T - 47) / 1.6)),
        fp = Math.exp(-(((E.p - 7.5) / 1.6) ** 2)),
        k = 1 + E.I / 5,
        Vm = (100 * fT * fp) / (E.i === 2 ? k : 1),
        Km = 4 * (E.i === 1 ? k : 1),
        v = s => (Vm * s) / (Km + s);
      return { fT, fp, Vm, Km, v, ve: v(E.S), des: E.T > 50 };
    },
    etiqueta: s => `Velocidad del ${numero(s.ve, 0)} %`,
    dibuja(s) {
      const ab = s.des ? 60 : 0,
        n = Math.round(Math.min(14, s.S * 0.7)),
        oc = s.S > 0 && !s.des,
        E1 = (x, y, k) => {
          const comp = s.i === 1 && k % 3 === 0;
          return s.des
            ? camino(`M${x - 40} ${y}q20 -50 40 -10t30 20q-10 40 -40 20t-30 -30Z`, '#d6d3d1', { trazo: '#78716c' })
            : camino(
                `M${x - 48} ${y - 30}a56 56 0 1 0 96 0l-26 6l-22 26l-22 -26Z`,
                s.i === 2 && k % 2 === 0 ? '#94a3b8' : '#a78bfa',
                { trazo: '#5b21b6', g: 3 },
              ) +
                (comp
                  ? poli(
                      [
                        [x - 20, y - 26],
                        [x + 20, y - 26],
                        [x, y],
                      ],
                      ROJO,
                    )
                  : oc && (k + s.t * 3) % 1.6 < 1
                    ? poli(
                        [
                          [x - 20, y - 26],
                          [x + 20, y - 26],
                          [x, y],
                        ],
                        NARANJA,
                      )
                    : '') +
                (s.i === 2 && k % 2 === 0 ? circ(x + 46, y + 34, 13, ROJO) : '');
        };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(14, 14, 420, 452, '#eff6ff', { r: 12 }) +
        serie(n, i => {
          const x = 34 + ((i * 83 + s.t * 60) % 380),
            y = 40 + ((i * 131) % 400);
          return poli(
            [
              [x - 12, y - 8],
              [x + 12, y - 8],
              [x, y + 9],
            ],
            NARANJA,
          );
        }) +
        [
          [110, 120],
          [310, 140],
          [130, 280],
          [320, 310],
          [200, 410],
        ]
          .map(([x, y], k) => E1(x, y, k))
          .join('') +
        grafica({
          x: 520,
          y: 30,
          w: 400,
          h: 330,
          ejeX: [0, 40, 10, 'sustrato (mM)'],
          ejeY: [0, 120, 20, 'velocidad (%)'],
          curvas: [
            { f: x => (100 * x) / (4 + x), color: '#94a3b8', guion: true, g: 3 },
            { f: s.v, color: AZUL, g: 5 },
          ],
          puntos: [[s.S, s.ve, ROJO], ...(s.Km <= 40 ? [[s.Km, s.Vm / 2, VERDE]] : [])],
        }) +
        texto(`${numero(s.ve, 0)} %`, 720, 452, 40, AZUL) +
        (s.des ? texto('desnaturalizada', 224, 452, 26, ROJO) : '')
      );
    },
    nota: 'Punto verde: la Km, donde se llega a la mitad de Vmax. La línea de puntos es la enzima a 37 °C y pH 7,5, sin inhibidor. Enzima inventada, parecida a una humana.',
    panel: s => ({
      cifra: ['Velocidad', `${numero(s.ve, 1)} %`],
      datos: [
        ['Vmax', `${numero(s.Vm, 0)} %`],
        ['Km aparente', `${numero(s.Km, 1)} mM`],
        ['Efecto de la temperatura', `${numero(s.fT * 100, 0)} %`],
        ['Efecto del pH', `${numero(s.fp * 100, 0)} %`],
      ],
    }),
    misiones: [
      [
        'Consigue más del 80 % de la velocidad.',
        'Temperatura del cuerpo, pH algo por encima de 7 y sustrato de sobra.',
        'Estaba lejos de su óptimo.',
        s => !s.i && s.ve > 80,
      ],
      [
        'Desnaturaliza la enzima.',
        'Caliéntala mucho.',
        'Como la clara de un huevo al freírlo: no hay vuelta atrás.',
        s => s.des,
      ],
      [
        'Con un inhibidor competitivo de 5 mM o más, vuelve a pasar del 80 %.',
        'Haz que el sustrato gane la competición.',
        'Con mucho sustrato, el inhibidor casi nunca encuentra sitio.',
        s => s.i === 1 && s.I >= 5 && s.ve > 80,
      ],
      [
        'Inténtalo con el no competitivo: pon 5 mM y todo el sustrato posible.',
        'Llega a 40 mM.',
        'No hay manera: ha dejado enzimas fuera de juego. Vmax baja.',
        s => s.i === 2 && s.I >= 5 && s.S === 40,
      ],
    ],
  },
};
