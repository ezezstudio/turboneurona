import { TINTA, GRIS, VERDE, ROJO, NARANJA, rect, circ, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'El teorema de Bayes',
  curso: '1.º y 2.º',
  texto: 'Averigua qué significa de verdad un test positivo.',
  cursos: {
    1: [
      'La probabilidad condicionada, P(A|B), es la de A sabiendo que ha pasado B: P(A∩B) : P(B). No es lo mismo que P(B|A).',
      'Un test puede acertar el 95 % de las veces y, aun así, si la enfermedad es rara, la mayoría de los positivos pueden ser falsos.',
    ],
    2: [
      'El teorema de la probabilidad total suma los caminos: P(+) = P(E)·P(+|E) + P(S)·P(+|S). El de Bayes da la vuelta a la condición: P(E|+) = P(E)·P(+|E) : P(+).',
      'La sensibilidad es P(+|enfermo) y la especificidad, P(−|sano). La prevalencia, P(E), es la probabilidad a priori; P(E|+), la probabilidad a posteriori.',
    ],
    mas2: [
      [
        'La falacia de la tasa base',
        'Olvidar la prevalencia es uno de los errores más comunes, también entre profesionales. En un juicio puede llevar a condenar a un inocente.',
      ],
      [
        'Repetir la prueba',
        'Con un segundo test positivo independiente, la prevalencia de partida ya es la probabilidad del primero, y el resultado cambia mucho.',
      ],
    ],
  },
  lab: {
    pestana: 'El test',
    inicio: { p: 5, s: 95, e: 90 },
    muestra: { p: 8 },
    mandos: [
      ['p', 'Prevalencia: están enfermos', 1, 60, 1, '%'],
      ['s', 'Sensibilidad: enfermos que dan positivo', 50, 100, 1, '%'],
      ['e', 'Especificidad: sanos que dan negativo', 50, 100, 1, '%'],
    ],
    calcula(E) {
      const vp = (E.p * E.s) / 100,
        fn = E.p - vp,
        fp = (100 - E.p) * (1 - E.e / 100),
        vn = 100 - E.p - fp;
      return { vp, fn, fp, vn, pos: vp + fp, ppv: (vp / (vp + fp)) * 100, npv: (vn / (vn + fn)) * 100 };
    },
    etiqueta: s => `De los positivos, el ${numero(s.ppv, 1)} % está enfermo`,
    dibuja(s) {
      const n = [s.vp, s.fn, s.fp].map(v => Math.round(v * 4)),
        C = [ROJO, '#fca5a5', NARANJA, '#cbd5e1'],
        T = ['enfermo y positivo', 'enfermo y negativo', 'sano y positivo', 'sano y negativo'];
      let k = 0;
      const col = i => (i < n[0] ? 0 : i < n[0] + n[1] ? 1 : i < n[0] + n[1] + n[2] ? 2 : 3);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        serie(400, i => {
          k++;
          const x = 40 + Math.floor(i / 16) * 21,
            y = 34 + (i % 16) * 25;
          return circ(x, y, 8.5, C[col(i)]);
        }) +
        T.map((t, i) => circ(610, 60 + i * 34, 9, C[i]) + texto(t, 630, 67 + i * 34, 21, TINTA, 'start')).join('') +
        texto('Si das positivo, estás enfermo', 765, 250, 22, GRIS) +
        texto('con una probabilidad del', 765, 278, 22, GRIS) +
        texto(`${numero(s.ppv, 1)} %`, 765, 350, 62, s.ppv > 50 ? ROJO : NARANJA) +
        texto('Si das negativo, estás sano: ' + numero(s.npv, 1) + ' %', 765, 420, 21, VERDE) +
        texto('400 personas', 290, 462, 20, GRIS)
      );
    },
    panel: s => ({
      cifra: ['P(enfermo | positivo)', `${numero(s.ppv, 1)} %`],
      datos: [
        ['P(positivo)', `${numero(s.pos, 2)} %`],
        ['Enfermos y positivos', `${numero(s.vp, 2)} %`],
        ['Sanos y positivos', `${numero(s.fp, 2)} %`],
      ],
      texto: 'Divide los rojos entre todos los que han dado positivo: rojos y naranjas.',
    }),
    misiones: [
      [
        'Con sensibilidad y especificidad del 95 %, haz que menos de la mitad de los positivos esté enferma.',
        'Baja la prevalencia.',
        'Hay tan pocos enfermos que los falsos positivos los superan.',
        s => s.s === 95 && s.e === 95 && s.ppv < 50,
      ],
      [
        'Con una prevalencia del 2 %, consigue que un positivo sea fiable en más del 90 %.',
        '¿Qué hay que mejorar, la sensibilidad o la especificidad?',
        'La especificidad: hay que evitar falsos positivos entre los muchos sanos.',
        s => s.p === 2 && s.ppv > 90,
      ],
      [
        'Haz un test que no deje escapar a ningún enfermo, aunque se equivoque con el 30 % de los sanos o más.',
        'Sensibilidad del 100 %.',
        'Sirve para descartar: si sale negativo, seguro que estás sano.',
        s => s.s === 100 && s.e <= 70,
      ],
      [
        'Repite la prueba: con un test del 95 % y del 90 %, el primer positivo al 5 % da un 33 %. Pon esa prevalencia y mira el segundo.',
        'La nueva prevalencia es la probabilidad que ya tenías.',
        'Con dos positivos seguidos, sube a más del 80 %.',
        s => s.p === 33 && s.s === 95 && s.e === 90,
      ],
    ],
  },
};
