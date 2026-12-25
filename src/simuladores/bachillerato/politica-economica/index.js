import { VERDE, ROJO, NARANJA, MORADO, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Política económica',
  curso: '1.º',
  texto: 'Sube y baja tipos, gasto e impuestos ante una crisis.',
  cursos: {
    1: [
      'El Estado puede influir en la economía. La política fiscal usa el gasto público y los impuestos, y la decide el Gobierno. La monetaria usa los tipos de interés y la cantidad de dinero: en la zona euro, la decide el Banco Central Europeo.',
      'Son expansivas si animan la economía: más gasto, menos impuestos, tipos bajos. Bajan el desempleo, pero pueden subir los precios. Las contractivas hacen lo contrario.',
      'Si se gasta más de lo que se ingresa hay déficit, y se cubre con deuda. Los intereses de esa deuda son un gasto más el año siguiente.',
    ],
    mas1: [
      ['El objetivo del BCE', 'Mantener la inflación en el 2 % a medio plazo.'],
      [
        'Keynes y los monetaristas',
        'Keynes defendía el gasto público en las crisis. Friedman, que lo importante es controlar el dinero. El debate sigue abierto.',
      ],
      [
        'La estanflación',
        'En los años setenta, el petróleo se encareció y hubo a la vez desempleo e inflación. Las recetas de siempre no servían.',
      ],
    ],
  },
  lab: {
    pestana: 'El país',
    inicio: { g: 0, i: 0, r: 3, y: 0, D: 90, u: 16, p: 1, pi: -2.5, h: [] },
    muestra: {
      g: 3,
      r: 1,
      h: [
        [16, 1, 90],
        [14.2, 1.4, 95],
        [12.5, 2, 98],
      ],
    },
    mandos: [
      ['g', 'Gasto público', -5, 5, 0.5, '% del PIB'],
      ['i', 'Impuestos', -5, 5, 0.5, '% del PIB'],
      ['r', 'Tipo de interés', 0, 8, 0.25, '%'],
      {
        boton: 'Pasar un año',
        icono: 'pi pi-forward',
        principal: true,
        no: s => s.y >= 8,
        hace(E) {
          const c = E.y < 2 ? -2 + E.y : 0,
            cr = c + 1.6 + 0.8 * E.g - 0.5 * E.i - 0.7 * (E.r - 2.5),
            u = Math.max(4, Math.min(35, E.u - 0.7 * (cr - 1.2))),
            p = Math.max(
              -3,
              Math.min(20, E.p + 0.35 * (cr - 1.6) + (u < 8 ? (8 - u) * 0.5 : 0) - Math.max(0, u - 14) * 0.05),
            );
          const def = 3 + E.g - E.i - 0.5 * cr + E.D * 0.0002 * E.r * 10;
          E.h = [...(E.h.length ? E.h : [[E.u, E.p, E.D]]), [u, p, Math.max(0, E.D + def - (E.D * (cr + p)) / 100)]];
          [E.u, E.p, E.D] = E.h.at(-1);
          E.pi = cr;
          E.y++;
        },
      },
    ],
    calcula(E) {
      return {
        n: E.h.length ? E.h : [[E.u, E.p, E.D]],
        bien: E.u < 10 && E.p > 1 && E.p < 3.5,
        ex: 0.8 * E.g - 0.5 * E.i - 0.7 * (E.r - 2.5),
      };
    },
    etiqueta: s =>
      `Año ${s.y}: desempleo del ${numero(s.u, 1)} %, inflación del ${numero(s.p, 1)} % y deuda del ${numero(s.D, 0)} %`,
    dibuja(s) {
      const G = (x, k, M, m, t, c, z) => {
        const g = grafica({
          x,
          y: 90,
          w: 240,
          h: 240,
          ejeX: [0, 8, 2, 'años'],
          ejeY: [m, M, (M - m) / 4, ''],
          curvas: [{ pts: s.n.map((v, i) => [i, Math.max(m, Math.min(M, v[k]))]), color: c, g: 5 }],
          puntos: [[s.n.length - 1, Math.max(m, Math.min(M, s.n.at(-1)[k])), c]],
        });
        return (
          (z ? rect(x, g.Y(z[1]), 240, g.Y(z[0]) - g.Y(z[1]), VERDE, { op: 0.18 }) : '') +
          g +
          texto(t, x + 120, 66, 26, c) +
          texto(`${numero(s.n.at(-1)[k], 1)} %`, x + 120, 424, 34, c)
        );
      };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        G(60, 0, 32, 0, 'Desempleo', ROJO, [0, 10]) +
        G(375, 1, 12, -4, 'Inflación', NARANJA, [1, 3]) +
        G(690, 2, 160, 0, 'Deuda (% del PIB)', MORADO, [0, 90])
      );
    },
    nota: 'País inventado que empieza en plena crisis. El modelo es muy simple: en la realidad hay retrasos, expectativas y mucha incertidumbre, y los economistas no se ponen de acuerdo.',
    dice: s =>
      s.y >= 8
        ? 'Fin de la legislatura larga. Pulsa «Empezar de nuevo» para probar otra receta.'
        : s.ex > 0.5
          ? 'Política expansiva.'
          : s.ex < -0.5
            ? 'Política contractiva.'
            : 'Política neutra.',
    panel: s => ({
      datos: [
        ['Año', s.y],
        ['Crecimiento del último año', s.y ? `${s.pi < 0 ? '−' : ''}${numero(Math.abs(s.pi), 1)} %` : 'crisis'],
        ['Desempleo', `${numero(s.u, 1)} %`],
        ['Inflación', `${numero(s.p, 1)} %`],
        ['Deuda', `${numero(s.D, 0)} % del PIB`],
      ],
    }),
    misiones: [
      [
        'Baja el desempleo del 10 %.',
        'Anima la economía durante varios años.',
        'Más gasto o tipos bajos dan empleo. Mira a cambio de qué.',
        s => s.y > 0 && s.u < 10,
      ],
      [
        'Recalienta la economía hasta pasar del 8 % de inflación.',
        'Todo al máximo y durante años.',
        'Cuando casi no queda desempleo, animar más solo sube los precios.',
        s => s.p > 8,
      ],
      [
        'Prueba la austeridad: recorta 3 puntos o más de gasto en plena crisis, durante dos años.',
        'Hazlo desde el principio.',
        'El desempleo sube, y la deuda, en porcentaje, casi no mejora porque el PIB se encoge.',
        s => s.y >= 2 && s.g <= -3 && s.u > 18,
      ],
      [
        'Consigue el equilibrio: desempleo por debajo del 10 %, inflación entre 1 y 3,5 % y deuda por debajo de 100, después de cuatro años o más.',
        'Anima al principio con los tipos y ve frenando a tiempo.',
        'Es lo que intenta cualquier Gobierno, y casi nunca sale a la vez.',
        s => s.y >= 4 && s.bien && s.D < 100,
      ],
    ],
  },
};
