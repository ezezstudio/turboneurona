import { TINTA, AZUL, VERDE, ROJO, rect, circ, poli, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const INI = [4, 5, 5, 6, 6, 6, 7, 7, 8];

export default {
  titulo: 'Media y dispersión',
  curso: '2.º a 4.º',
  texto: 'Mueve los datos y mira cuánto se apartan de la media.',
  cursos: {
    2: [
      'La media es el reparto a partes iguales: suma todos los datos y divide entre cuántos hay. La mediana es el dato que queda en el centro al ordenarlos. La moda es el que más se repite.',
    ],
    3: [
      'La media sola no basta: 5, 5 y 5 tienen la misma que 0, 5 y 10. La desviación típica mide cuánto se apartan los datos de la media.',
      'Los cuartiles parten los datos ordenados en cuatro grupos iguales. Con ellos se dibuja el diagrama de caja.',
    ],
    4: [
      'La varianza es la media de los cuadrados de las distancias a la media. La desviación típica es su raíz y tiene las mismas unidades que los datos.',
      'El coeficiente de variación, desviación entre media, permite comparar datos de distinto tamaño.',
    ],
    mas3: [
      [
        'Un dato raro',
        'Un valor muy alejado mueve mucho la media y casi nada la mediana. Por eso, de los sueldos se suele dar la mediana.',
      ],
    ],
    mas4: [
      [
        'La regla del 68',
        'En muchas medidas naturales, como la estatura, cerca del 68 % de la gente está a menos de una desviación típica de la media.',
      ],
    ],
  },
  lab: {
    pestana: 'Los datos',
    inicio: { d: INI, i: 8 },
    muestra: { d: [2, 3, 5, 5, 6, 7, 9, 9, 10] },
    mandos: [
      ['i', 'Dato que mueves', 0, 8, 1, v => `el ${v + 1}.º`],
      {
        boton: 'Bajarlo uno',
        icono: 'pi pi-minus',
        no: s => s.d[s.i] <= 0,
        hace: E => {
          E.d = E.d.map((v, k) => (k === E.i ? Math.max(0, v - 1) : v));
        },
      },
      {
        boton: 'Subirlo uno',
        icono: 'pi pi-plus',
        no: s => s.d[s.i] >= 10,
        hace: E => {
          E.d = E.d.map((v, k) => (k === E.i ? Math.min(10, v + 1) : v));
        },
      },
    ],
    calcula(E) {
      const o = [...E.d].sort((a, b) => a - b),
        m = o.reduce((a, b) => a + b, 0) / 9,
        v = o.reduce((a, b) => a + (b - m) ** 2, 0) / 9;
      return { o, m, v, s: Math.sqrt(v), me: o[4], q1: (o[1] + o[2]) / 2, q3: (o[6] + o[7]) / 2 };
    },
    toca: (E, x, y) => {
      const c = {};
      let r;
      E.d.forEach((v, i) => {
        const h = (c[v] = (c[v] ?? 0) + 1);
        if (Math.hypot(80 + v * 80 - x, 266 - (h - 1) * 38 - y) < 30) r = i;
      });
      return r;
    },
    mueve(E, i, x) {
      E.i = i;
      const v = Math.max(0, Math.min(10, Math.round((x - 80) / 80)));
      if (E.d[i] !== v) E.d = E.d.map((w, k) => (k === i ? v : w));
    },
    etiqueta: s => `Nueve datos con media ${numero(s.m, 2)} y desviación típica ${numero(s.s, 2)}`,
    dibuja(s) {
      const X = v => 80 + v * 80,
        c = {};
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(
          X(Math.max(-0.5, s.m - s.s)),
          40,
          X(Math.min(10.5, s.m + s.s)) - X(Math.max(-0.5, s.m - s.s)),
          250,
          '#fde047',
          { op: 0.35 },
        ) +
        segmento(40, 290, 920, 290, TINTA, 4) +
        serie(11, i => texto(i, X(i), 318, 22)) +
        s.d
          .map((v, i) => {
            const h = (c[v] = (c[v] ?? 0) + 1);
            return circ(X(v), 266 - (h - 1) * 38, 17, AZUL, { trazo: i === s.i ? ROJO : '#fff', g: i === s.i ? 5 : 2 });
          })
          .join('') +
        poli(
          [
            [X(s.m), 292],
            [X(s.m) - 15, 332],
            [X(s.m) + 15, 332],
          ],
          ROJO,
        ) +
        texto('media', X(s.m), 30, 20, ROJO) +
        segmento(X(s.o[0]), 400, X(s.q1), 400, TINTA, 4) +
        segmento(X(s.q3), 400, X(s.o[8]), 400, TINTA, 4) +
        rect(X(s.q1), 372, Math.max(2, X(s.q3) - X(s.q1)), 56, '#bae6fd', { trazo: TINTA, g: 4 }) +
        segmento(X(s.me), 372, X(s.me), 428, VERDE, 8) +
        texto('mediana', X(s.me), 456, 20, VERDE)
      );
    },
    nota: 'Arrastra los puntos. La franja amarilla llega una desviación típica a cada lado de la media. Abajo, el diagrama de caja.',
    panel: s => ({
      cifra: ['Desviación típica', numero(s.s, 2)],
      datos: [
        ['Media', numero(s.m, 2)],
        ['Mediana', s.me],
        ['Varianza', numero(s.v, 2)],
        ['Rango', s.o[8] - s.o[0]],
        ['Cuartiles', `${numero(s.q1, 1)} y ${numero(s.q3, 1)}`],
      ],
    }),
    misiones: [
      [
        'Haz que la media baje de 5,5 sin cambiar la mediana, que es 6.',
        'Mueve solo los datos pequeños.',
        'La mediana solo mira quién está en el centro.',
        s => s.me === 6 && s.m < 5.5,
      ],
      [
        'Consigue una desviación típica de cero.',
        '¿Cuándo no se aparta nadie de la media?',
        'Todos los datos iguales: no hay dispersión.',
        s => s.s === 0,
      ],
      [
        'Consigue la mayor desviación típica que puedas: más de 4,8.',
        'Lleva los datos a los extremos.',
        'La mitad en 0 y la mitad en 10: la media está donde no hay nadie.',
        s => s.s > 4.8,
      ],
      [
        'Con una media de 6, haz que la desviación típica sea menor de 0,7, pero no cero.',
        'Junta casi todos en el 6 y compensa los que se salgan.',
        'La misma media que al principio y mucho menos dispersos.',
        s => Math.abs(s.m - 6) < 0.001 && s.s > 0 && s.s < 0.7,
      ],
    ],
  },
};
