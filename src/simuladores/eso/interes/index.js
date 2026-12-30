import { AZUL, NARANJA, MORADO, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Interés simple y compuesto',
  curso: '3.º y 4.º',
  texto: 'Ahorra durante años y compara cuánto crece el dinero.',
  simulador: true,
  cursos: {
    3: [
      'Si metes dinero en el banco, te paga un interés: un porcentaje cada año. En el interés simple siempre se calcula sobre lo que pusiste al principio.',
      'En el compuesto, los intereses se suman al dinero y también dan intereses: C = C₀·(1 + r)ᵗ.',
    ],
    4: [
      'El interés simple crece como una recta y el compuesto, como una exponencial. Al principio casi no se nota la diferencia; con los años, mucho.',
      'Si los precios suben más que tu interés, tendrás más euros, pero podrás comprar menos. Es la inflación.',
    ],
    mas4: [
      [
        'La regla del 72',
        'Divide 72 entre el interés y sale, más o menos, cuántos años tarda el dinero en doblarse. Al 6 %, unos 12.',
      ],
      [
        'También al revés',
        'Las deudas de una tarjeta crecen igual. Con un 20 % anual, se doblan en menos de cuatro años si no pagas.',
      ],
    ],
  },
  lab: {
    pestana: 'El dinero',
    inicio: { c: 1000, r: 3, t: 10, i: 0 },
    muestra: { r: 8, t: 40 },
    mandos: [
      ['c', 'Dinero al empezar', 100, 10000, 100, '€'],
      ['r', 'Interés anual', 0, 20, 0.5, '%'],
      ['t', 'Años', 1, 50, 1, ''],
      ['i', 'Subida de los precios', 0, 10, 0.5, '% al año'],
    ],
    calcula(E) {
      const r = E.r / 100;
      return { S: E.c * (1 + r * E.t), C: E.c * (1 + r) ** E.t, real: E.c * ((1 + r) / (1 + E.i / 100)) ** E.t };
    },
    etiqueta: s =>
      `Después de ${s.t} años: ${numero(s.S, 0)} euros con interés simple y ${numero(s.C, 0)} con compuesto`,
    dibuja(s) {
      const M0 = Math.max(s.C, s.S) * 1.05,
        p = 10 ** Math.floor(Math.log10(M0)),
        paso = M0 / p > 5 ? p : M0 / p > 2 ? p / 2 : p / 5,
        M = Math.ceil(M0 / paso) * paso,
        px = s.t <= 10 ? 1 : s.t <= 20 ? 2 : 5,
        r = s.r / 100;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          x: 130,
          w: 780,
          ejeX: [0, Math.max(5, s.t), px, 'años'],
          ejeY: [0, M, paso, 'euros'],
          curvas: [
            { f: t => (t <= s.t + 0.001 ? s.c * (1 + r * t) : NaN), color: AZUL },
            { f: t => (t <= s.t + 0.001 ? s.c * (1 + r) ** t : NaN), color: NARANJA },
            ...(s.i
              ? [
                  {
                    f: t => (t <= s.t + 0.001 ? s.c * ((1 + r) / (1 + s.i / 100)) ** t : NaN),
                    color: MORADO,
                    guion: true,
                  },
                ]
              : []),
          ],
        }) +
        texto('compuesto', 150, 64, 22, NARANJA, 'start') +
        texto('simple', 150, 92, 22, AZUL, 'start') +
        (s.i ? texto('lo que se puede comprar', 150, 120, 22, MORADO, 'start') : '')
      );
    },
    panel: s => ({
      cifra: ['Con interés compuesto', `${numero(s.C, 0)} €`],
      datos: [
        ['Con interés simple', `${numero(s.S, 0)} €`],
        ['Diferencia', `${numero(s.C - s.S, 0)} €`],
        ...(s.i ? [['En precios de hoy', `${numero(s.real, 0)} €`]] : []),
      ],
    }),
    misiones: [
      [
        'Dobla 1.000 € con interés compuesto en 12 años o menos, con un 6 % como mucho.',
        'Usa la regla del 72.',
        '72 : 6 = 12 años.',
        s => s.c === 1000 && s.r <= 6 && s.t <= 12 && s.C >= 2000,
      ],
      [
        'Haz que el compuesto dé más del doble que el simple.',
        'El tiempo es lo que más cuenta.',
        'Los intereses de los intereses acaban siendo la mayor parte.',
        s => s.C > 2 * s.S,
      ],
      [
        'Gana euros y pierde poder de compra a la vez.',
        'Los precios tienen que subir más que tu interés.',
        'Al 2 % con precios al 3 %, cada año compras un poco menos.',
        s => s.r > 0 && s.i > s.r,
      ],
      [
        'Una deuda de 500 € al 20 %: déjala crecer hasta que pase de 2.000 €.',
        'Pon 500, el 20 % y sube los años.',
        'En 8 años se ha multiplicado por más de cuatro.',
        s => s.c === 500 && s.r === 20 && s.C > 2000,
      ],
    ],
  },
};
