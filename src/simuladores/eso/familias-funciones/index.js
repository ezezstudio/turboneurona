import { AZUL, VERDE, ROJO, MORADO, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const FN = {
  lin: ['Lineal', k => x => k * x, 'k·x'],
  cua: ['Cuadrática', k => x => k * x * x, 'k·x²'],
  exp: ['Exponencial', k => x => k * 2 ** x, 'k·2ˣ'],
  inv: ['Inversa', k => x => (x > 0 ? k / x : NaN), 'k/x'],
};

export default {
  titulo: 'Familias de funciones',
  curso: '4.º',
  texto: 'Compara cómo crecen una recta, una parábola y una exponencial.',
  cursos: {
    4: [
      'Cada familia de funciones crece a su manera. La lineal suma siempre lo mismo. La cuadrática, cada vez un poco más. La exponencial multiplica siempre por lo mismo y acaba ganando a todas.',
      'La de proporcionalidad inversa, k/x, baja y se acerca a cero sin llegar.',
    ],
    mas4: [
      [
        'Tasa de variación media',
        'Es lo que cambia la función dividido entre lo que cambia x. En la recta es constante; en las demás, no.',
      ],
      [
        'Escalera de crecimiento',
        'Para valores grandes: constante, lineal, cuadrática y exponencial. Da igual que la lineal empiece con ventaja.',
      ],
    ],
  },
  lab: {
    pestana: 'Las funciones',
    inicio: { k: 1, m: 1, x: 2, z: 10 },
    muestra: { k: 4, z: 6 },
    mandos: [
      ['k', 'Ventaja de la lineal y la cuadrática', 1, 20, 1, 'veces'],
      ['x', 'Valor de x', 1, 10, 0.5, ''],
      ['z', 'Hasta dónde ves', 4, 10, 1, ''],
    ],
    calcula(E) {
      const l = FN.lin[1](E.k)(E.x),
        c = FN.cua[1](E.k)(E.x),
        e = FN.exp[1](1)(E.x),
        i = FN.inv[1](E.k)(E.x),
        o = [
          ['lineal', l],
          ['cuadrática', c],
          ['exponencial', e],
          ['inversa', i],
        ].sort((a, b) => b[1] - a[1]);
      return { l, c, e, i, gana: o[0][0], o };
    },
    etiqueta: s => `En x igual a ${numero(s.x, 1)} gana la ${s.gana}`,
    dibuja(s) {
      const M0 = Math.max(2 ** s.z, s.k * s.z * s.z) * 1.02,
        p = 10 ** Math.floor(Math.log10(M0)),
        paso = M0 / p > 5 ? p : M0 / p > 2 ? p / 2 : p / 5,
        M = Math.ceil(M0 / paso) * paso;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          x: 90,
          w: 560,
          ejeX: [0, s.z, 1, 'x'],
          ejeY: [0, M, paso, ''],
          curvas: [
            { f: FN.lin[1](s.k), color: AZUL },
            { f: FN.cua[1](s.k), color: VERDE },
            { f: FN.exp[1](1), color: ROJO },
            { f: FN.inv[1](s.k), color: MORADO },
          ],
          puntos:
            s.x <= s.z
              ? [
                  [s.x, s.l, AZUL],
                  [s.x, s.c, VERDE],
                  [s.x, s.e, ROJO],
                  [s.x, s.i, MORADO],
                ]
              : [],
        }) +
        texto(`En x = ${numero(s.x, 1)}`, 800, 80, 26) +
        [
          [`${s.k === 1 ? '' : s.k}x`, s.l, AZUL],
          [`${s.k === 1 ? '' : s.k}x²`, s.c, VERDE],
          ['2ˣ', s.e, ROJO],
          [`${s.k}/x`, s.i, MORADO],
        ]
          .map(
            ([n, v, c], i) =>
              texto(n, 700, 150 + i * 58, 30, c, 'start') + texto(numero(v, 1), 920, 150 + i * 58, 30, c, 'end'),
          )
          .join('')
      );
    },
    panel: s => ({
      lema: `Va ganando la ${s.gana}`,
      datos: s.o.map(([n, v]) => [n[0].toUpperCase() + n.slice(1), numero(v, 1)]),
    }),
    misiones: [
      [
        'Sin ventaja, busca un punto, de x mayor que 2, en el que la cuadrática supere a la exponencial.',
        'Mira entre 2 y 4.',
        'En x = 3: 9 contra 8. Dura poco.',
        s => s.k === 1 && s.x > 2 && s.c > s.e,
      ],
      [
        'Encuentra dónde se igualan x² y 2ˣ, con x mayor que 2.',
        'Los dos dan un número redondo.',
        'En x = 4: 16 y 16.',
        s => s.k === 1 && s.x === 4,
      ],
      [
        'Da 10 de ventaja o más a la cuadrática y espera a que la exponencial la adelante igualmente.',
        'Hay que irse a una x grande.',
        'Ninguna ventaja fija la salva: al final, la exponencial gana.',
        s => s.k >= 10 && s.e > s.c,
      ],
      [
        'Busca un punto donde la inversa sea la mayor de las cuatro.',
        'Funciona cerca del cero. Dale ventaja.',
        'Con x = 1 empatan varias; hace falta que k sea grande y la x, pequeña.',
        s => s.k > 2 && s.i >= s.l && s.i >= s.c && s.i >= s.e,
      ],
    ],
  },
};
