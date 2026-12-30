import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Costes, beneficios y umbral',
  curso: '1.º y 2.º',
  texto: 'Decide cuánto producir y si conviene fabricar o comprar.',
  simulador: true,
  cursos: {
    1: [
      'Los costes fijos no dependen de lo que se produce: alquiler, máquinas, seguros. Los variables, sí: materiales, energía. El coste total es CT = CF + Cv·Q.',
      'El umbral de rentabilidad, o punto muerto, es la cantidad con la que no se gana ni se pierde: Q* = CF : (P − Cv). Cada unidad que se vende por encima da beneficio.',
    ],
    2: [
      'P − Cv es el margen de contribución: lo que aporta cada unidad a pagar los costes fijos.',
      'La decisión de fabricar o comprar compara dos costes: CF + Cv·Q si se fabrica, y Pc·Q si se compra fuera. Conviene fabricar a partir de Q = CF : (Pc − Cv).',
      'Con costes fijos altos, el negocio es más arriesgado: gana mucho si vende mucho y pierde mucho si vende poco. Es el apalancamiento operativo.',
    ],
    mas1: [
      [
        'Costes medios',
        'El coste medio baja al producir más, porque los fijos se reparten. Son las economías de escala.',
      ],
    ],
    mas2: [
      [
        'Productividad',
        'Es la producción dividida entre los recursos usados. Si con las mismas horas se hace más, ha subido.',
      ],
    ],
  },
  lab: {
    pestana: 'La fábrica',
    inicio: { q: 'um', F: 6000, v: 8, p: 20, n: 300, c: 14 },
    muestra: { n: 800 },
    titular: {
      id: 'q',
      nombre: 'Decisión',
      opciones: [
        ['um', 'Cuánto vender'],
        ['fa', 'Fabricar o comprar'],
      ],
    },
    mandos: [
      ['F', 'Costes fijos', 0, 20000, 500, '€'],
      ['v', 'Coste variable por unidad', 1, 30, 0.5, '€'],
      ['p', 'Precio de venta', 1, 50, 0.5, '€', s => s.q === 'um'],
      ['c', 'Comprarla fuera cuesta', 1, 30, 0.5, '€', s => s.q === 'fa'],
      ['n', 'Unidades', 0, 2000, 50, ''],
    ],
    calcula(E) {
      const P = E.q === 'um' ? E.p : E.c,
        m = P - E.v,
        Q = m > 0 ? E.F / m : null,
        ct = E.F + E.v * E.n;
      return { Pq: P, mg: m, Q, ct, it: P * E.n, be: P * E.n - ct };
    },
    etiqueta: s =>
      s.q === 'um' ? `Beneficio de ${numero(s.be, 0)} euros` : s.be > 0 ? 'Conviene fabricar' : 'Conviene comprar',
    dibuja(s) {
      const M = Math.max(s.ct, s.it, s.F * 2.2, 1000) * 1.1,
        p = 10 ** Math.floor(Math.log10(M)),
        st = M / p > 5 ? 2 * p : M / p > 2 ? p : p / 2,
        T = Math.ceil(M / st) * st,
        um = s.q === 'um',
        g = grafica({
          x: 90,
          y: 20,
          w: 560,
          h: 390,
          ejeX: [0, 2000, 500, 'unidades'],
          ejeY: [0, T, st, '€'],
          curvas: [
            {
              pts: [
                [0, s.F],
                [Math.min(2000, (T - s.F) / s.v), Math.min(T, s.F + s.v * 2000)],
              ],
              color: ROJO,
              g: 5,
            },
            {
              pts: [
                [0, 0],
                [Math.min(2000, T / s.Pq), Math.min(T, s.Pq * 2000)],
              ],
              color: um ? VERDE : AZUL,
              g: 5,
            },
            {
              pts: [
                [0, s.F],
                [2000, s.F],
              ],
              color: GRIS,
              guion: true,
              g: 2.5,
            },
          ],
          puntos: s.Q !== null && s.Q <= 2000 && s.Q * s.Pq <= T ? [[s.Q, s.Q * s.Pq, NARANJA]] : [],
        });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        segmento(g.X(s.n), g.Y(s.ct), g.X(s.n), g.Y(s.it), s.be >= 0 ? VERDE : ROJO, 10, { op: 0.5 }) +
        texto(um ? 'umbral' : 'da igual con', 805, 70, 22, NARANJA) +
        texto(s.Q === null ? 'no existe' : `${numero(Math.ceil(s.Q - 1e-9), 0)} uds.`, 805, 114, 36, NARANJA) +
        texto(
          um
            ? s.be >= 0
              ? 'beneficio'
              : 'pérdida'
            : s.be > 0
              ? 'fabricar ahorra'
              : s.be < 0
                ? 'comprar ahorra'
                : 'da igual',
          805,
          210,
          22,
          GRIS,
        ) +
        texto(
          `${numero(Math.abs(s.be), 0)} €`,
          805,
          258,
          42,
          um ? (s.be >= 0 ? VERDE : ROJO) : s.be > 0 ? ROJO : AZUL,
        ) +
        texto(um ? 'ingresos' : 'comprar', 805, 350, 24, um ? VERDE : AZUL) +
        texto(um ? 'costes' : 'fabricar', 805, 384, 24, ROJO) +
        texto('costes fijos', 805, 418, 22, GRIS)
      );
    },
    panel: s => ({
      datos: [
        ['Coste total', `${numero(s.ct, 0)} €`],
        [s.q === 'um' ? 'Ingresos' : 'Coste de comprar', `${numero(s.it, 0)} €`],
        ['Margen por unidad', `${s.mg < 0 ? '−' : ''}${numero(Math.abs(s.mg), 2)} €`],
        ['Coste medio', s.n ? `${numero(s.ct / s.n, 2)} €` : '—'],
      ],
      texto: s.mg <= 0 ? 'Con ese margen, cada unidad empeora la cuenta: no hay umbral.' : '',
    }),
    misiones: [
      [
        'Con los datos del principio, vende justo lo necesario para no perder.',
        '6.000 : (20 − 8).',
        '500 unidades.',
        s => s.q === 'um' && s.F === 6000 && s.v === 8 && s.p === 20 && s.n === 500,
      ],
      [
        'Baja el umbral a 300 unidades o menos sin tocar los costes fijos.',
        'Sube el margen.',
        'Precio más alto o coste variable más bajo. Pero con más precio quizá vendas menos.',
        s => s.q === 'um' && s.F === 6000 && s.Q !== null && s.Q <= 300,
      ],
      [
        'Necesitas 600 piezas. Averigua si conviene fabricarlas o comprarlas, con los costes del principio.',
        'Cambia de decisión y pon 600.',
        'Comprar: 8.400 € frente a 10.800.',
        s => s.q === 'fa' && s.F === 6000 && s.v === 8 && s.c === 14 && s.n === 600,
      ],
      [
        'Con los mismos costes, encuentra una cantidad con la que convenga fabricar.',
        'Más de 1.000 unidades.',
        'Los costes fijos se reparten entre más.',
        s => s.q === 'fa' && s.F === 6000 && s.v === 8 && s.c === 14 && s.be > 0,
      ],
    ],
  },
};
