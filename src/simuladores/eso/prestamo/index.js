import { GRIS, AZUL, NARANJA, rect, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Pedir un préstamo',
  curso: '4.º',
  texto: 'Cambia el plazo y el interés, y mira cuánto acabas pagando.',
  simulador: true,
  cursos: {
    4: [
      'Cuando pides un préstamo, devuelves el dinero y además los intereses. Con el sistema francés, la cuota es siempre igual: al principio casi todo son intereses; al final, casi todo es deuda.',
      'A más plazo, cuota más baja, pero pagas mucho más en total. La TAE incluye también las comisiones: sirve para comparar ofertas.',
    ],
    mas4: [
      ['La fórmula', 'Cuota = C·i : (1 − (1 + i)⁻ⁿ), donde i es el interés de cada mes y n, el número de meses.'],
      ['Fijo o variable', 'En una hipoteca variable, el interés cambia con el euríbor. Si sube, sube la cuota.'],
      ['Créditos rápidos', 'Algunos cobran más del 1.000 % TAE. Lo que parece una ayuda puede ser una trampa.'],
    ],
  },
  lab: {
    pestana: 'El préstamo',
    inicio: { c: 10000, a: 5, i: 8 },
    muestra: { a: 8, i: 10 },
    mandos: [
      ['c', 'Dinero que pides', 1000, 200000, 1000, '€'],
      ['a', 'Años', 1, 30, 1, ''],
      ['i', 'Interés anual', 0, 25, 0.5, '%'],
    ],
    calcula(E) {
      const n = E.a * 12,
        r = E.i / 1200,
        q = r ? (E.c * r) / (1 - (1 + r) ** -n) : E.c / n,
        an = [];
      let d = E.c;
      for (let y = 0; y < E.a; y++) {
        let int = 0,
          cap = 0;
        for (let m = 0; m < 12; m++) {
          const x = d * r;
          int += x;
          cap += q - x;
          d -= q - x;
        }
        an.push([int, cap]);
      }
      return { q, tot: q * n, int: q * n - E.c, an, pr: ((E.c * r) / q) * 100 };
    },
    etiqueta: s => `Cuota de ${numero(s.q, 2)} euros al mes; en total, ${numero(s.int, 0)} de intereses`,
    dibuja(s) {
      const M = s.q * 12,
        w = 560 / s.a,
        H = 340;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        s.an
          .map(
            ([i, c], k) =>
              rect(60 + k * w, 400 - (c / M) * H, w * 0.86, (c / M) * H, AZUL) +
              rect(60 + k * w, 400 - H, w * 0.86, (i / M) * H, NARANJA) +
              (s.a <= 12 || (k + 1) % 5 === 0 ? texto(k + 1, 60 + (k + 0.43) * w, 426, 18, GRIS) : ''),
          )
          .join('') +
        texto('años', 340, 456, 19, GRIS) +
        texto('intereses', 60, 44, 22, NARANJA, 'start') +
        texto('deuda que devuelves', 190, 44, 22, AZUL, 'start') +
        texto('Cuota al mes', 790, 90, 22, GRIS) +
        texto(`${numero(s.q, 2)} €`, 790, 134, 40) +
        texto('Pagas en total', 790, 210, 22, GRIS) +
        texto(`${numero(s.tot, 0)} €`, 790, 252, 34) +
        texto('De intereses', 790, 330, 22, GRIS) +
        texto(`${numero(s.int, 0)} €`, 790, 374, 38, NARANJA)
      );
    },
    nota: 'Sin comisiones ni seguros. Cada barra es lo que pagas en un año.',
    panel: s => ({
      cifra: ['Cuota', `${numero(s.q, 2)} €`],
      datos: [
        ['Pides', `${numero(s.c, 0)} €`],
        ['Devuelves', `${numero(s.tot, 0)} €`],
        ['Intereses', `${numero(s.int, 0)} €`],
        ['De la primera cuota son intereses', `${numero(s.pr, 0)} %`],
      ],
    }),
    misiones: [
      [
        'Pide 10.000 € al 8 % y consigue una cuota de menos de 130 €. Fíjate en los intereses.',
        'Alarga el plazo.',
        'Cuota más cómoda y muchos más intereses.',
        s => s.c === 10000 && s.i === 8 && s.q < 130,
      ],
      [
        'Con el mismo préstamo, paga menos de 1.000 € de intereses.',
        'Acorta el plazo.',
        'La cuota sube, pero acabas antes y pagas menos.',
        s => s.c === 10000 && s.i === 8 && s.int < 1000,
      ],
      [
        'Encuentra un préstamo en el que los intereses sean más que el dinero pedido.',
        'Muchos años e interés alto.',
        'Pagas dos veces lo que compraste.',
        s => s.int > s.c,
      ],
      [
        'Una hipoteca de 150.000 € a 30 años: haz que la cuota pase de 800 €.',
        'Sube el interés poco a poco.',
        'Del 3 al 5 %, la cuota sube cerca de 170 € al mes.',
        s => s.c === 150000 && s.a === 30 && s.q > 800,
      ],
    ],
  },
};
