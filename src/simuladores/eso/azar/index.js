import { GRIS, AZUL, VERDE, ROJO, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const T = {
  moneda: ['Una moneda: sale cara', 2, v => v === 0, 1 / 2],
  dado: ['Un dado: sale un 6', 6, v => v === 5, 1 / 6],
  par: ['Un dado: sale par', 6, v => v % 2 === 1, 1 / 2],
  dos: ['Dos dados: suman 7', 36, v => Math.floor(v / 6) + (v % 6) === 5, 1 / 6],
};
const lanza = n => E => {
  const [, m, ok] = T[E.q];
  if (E.de !== E.q) {
    E.n = 0;
    E.k = 0;
    E.h = [];
    E.de = E.q;
  }
  const h = [...E.h];
  for (let i = 0; i < n && E.n < 10000; i++) {
    E.n++;
    if (ok(Math.floor(Math.random() * m))) E.k++;
    if (E.n < 60 || E.n % Math.ceil(E.n / 60) === 0 || i === n - 1) h.push([E.n, E.k / E.n]);
  }
  E.h = h.slice(-1200);
};

export default {
  titulo: 'La ley de los grandes números',
  curso: '1.º a 3.º',
  texto: 'Lanza dados miles de veces y compara con la regla de Laplace.',
  simulador: true,
  cursos: {
    1: [
      'La probabilidad va de 0, imposible, a 1, seguro. Si todos los resultados son igual de fáciles, se calcula con la regla de Laplace: casos favorables entre casos posibles.',
      'La frecuencia relativa es las veces que ha salido entre las veces que has probado.',
    ],
    2: [
      'Con pocas tiradas, la frecuencia da saltos. Con muchas, se acerca a la probabilidad. Es la ley de los grandes números.',
      'Con dos dados hay 36 resultados posibles, no 11: el 7 sale de seis formas y el 12, de una.',
    ],
    3: [
      'Si dos sucesos son independientes, la probabilidad de los dos juntos es el producto. Un diagrama de árbol ayuda a contar.',
      'Los dados no tienen memoria: después de cinco caras seguidas, la siguiente sigue siendo 1/2.',
    ],
    mas3: [
      [
        'La falacia del jugador',
        'Creer que «ya toca» es un error muy común, y los juegos de azar viven de él. Que la frecuencia se acerque a la probabilidad no obliga a compensar.',
      ],
    ],
  },
  lab: {
    pestana: 'El experimento',
    inicio: { q: 'moneda', n: 0, k: 0, h: [] },
    muestra: {
      n: 100,
      k: 47,
      de: 'moneda',
      h: [
        [1, 1],
        [2, 0.5],
        [3, 0.67],
        [5, 0.6],
        [8, 0.38],
        [12, 0.42],
        [20, 0.55],
        [30, 0.47],
        [50, 0.52],
        [70, 0.49],
        [100, 0.5],
      ],
    },
    mandos: [
      { id: 'q', nombre: 'Experimento', opciones: Object.entries(T).map(([k, v]) => [k, v[0]]) },
      { boton: 'Una vez', icono: 'pi pi-play', hace: lanza(1) },
      { boton: '10 veces', icono: 'pi pi-play', hace: lanza(10) },
      { boton: '1.000 veces', icono: 'pi pi-forward', principal: true, hace: lanza(1000) },
    ],
    calcula(E) {
      const v = E.de === E.q,
        n = v ? E.n : 0,
        k = v ? E.k : 0;
      return { p: T[E.q][3], N: n, K: k, f: n ? k / n : 0, dif: n ? Math.abs(k / n - T[E.q][3]) : 1, H: v ? E.h : [] };
    },
    etiqueta: s => `Después de ${s.N} pruebas, la frecuencia es ${numero(s.f, 3)}`,
    dibuja(s) {
      const L = n => Math.log10(Math.max(1, n));
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          x: 90,
          w: 820,
          h: 360,
          ejeX: [0, 4, 1, ''],
          ejeY: [0, 1, 0.1, 'frecuencia'],
          sinNumeros: true,
          curvas: [
            {
              pts: [
                [0, s.p],
                [4, s.p],
              ],
              color: VERDE,
              guion: true,
            },
            { pts: s.H.map(([n, f]) => [L(n), f]), color: AZUL, g: 4 },
          ],
          puntos: s.N ? [[L(s.N), s.f, ROJO]] : [],
        }) +
        [1, 10, 100, 1000, 10000].map((n, i) => texto(numero(n, 0), 90 + i * 205, 414, 20, GRIS)).join('') +
        [0, 0.5, 1].map(v => texto(numero(v, 1), 78, 397 - v * 360, 20, GRIS, 'end')).join('') +
        texto('número de pruebas', 910, 446, 20, GRIS, 'end') +
        texto(`probabilidad: ${numero(s.p, 3)}`, 900, 390 - s.p * 360 - 12, 20, VERDE, 'end')
      );
    },
    nota: 'El eje horizontal multiplica por diez en cada marca, para que quepan las 10.000 pruebas.',
    panel: s => ({
      cifra: ['Frecuencia', s.N ? numero(s.f, 3) : '—'],
      datos: [
        ['Probabilidad', numero(s.p, 3)],
        ['Pruebas', numero(s.N, 0)],
        ['Aciertos', numero(s.K, 0)],
        ['Diferencia', s.N ? numero(s.dif, 3) : '—'],
      ],
    }),
    misiones: [
      [
        'Con 10 pruebas o menos, consigue una frecuencia que esté a más de 0,15 de la probabilidad.',
        'Lanza pocas veces. Si no sale, cambia de experimento y vuelve.',
        'Con pocas pruebas, los saltos son lo normal.',
        s => s.N > 0 && s.N <= 10 && s.dif > 0.15,
      ],
      [
        'Acércate a menos de 0,01 con 1.000 pruebas o más.',
        'Lanza de mil en mil.',
        'Es la ley de los grandes números.',
        s => s.N >= 1000 && s.dif < 0.01,
      ],
      [
        'Comprueba con 3.000 pruebas o más que con dos dados el 7 sale una de cada seis veces.',
        'Cambia de experimento.',
        '6 casos de 36. Es la suma más fácil de sacar.',
        s => s.q === 'dos' && s.N >= 3000 && s.dif < 0.02,
      ],
      [
        'Compara: haz también 3.000 pruebas de sacar un 6 con un dado.',
        'Mira la línea verde: ¿está a la misma altura que con los dos dados?',
        'Tienen la misma probabilidad: 1/6 y 6/36.',
        s => s.q === 'dado' && s.N >= 3000 && s.dif < 0.02,
      ],
    ],
  },
};
