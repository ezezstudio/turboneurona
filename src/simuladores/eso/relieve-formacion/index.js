import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { AZUL, GRIS, ROJO, TINTA, flecha, poli, rect, rotulo, segmento, texto } from '../../../motor/trazos.js';

const SUELO = 400,
  TOPE = 8000,
  ALTO = 330;
const FORMA = { a: 'Río', h: 'Glaciar' };
/* Relieve irregular, siempre el mismo */
const arruga = x => 0.55 * Math.sin(x / 31 + 1) + 0.3 * Math.sin(x / 13) + 0.15 * Math.sin(x / 6.5 + 2);

/* Un millón de años: lo que sube menos lo que se desgasta, que es más cuanto más alta es la montaña */
function pasa(E) {
  const sube = E.u * 1000,
    baja = E.e * E.h * 0.12;
  const nueva = Math.max(0, Math.min(TOPE, E.h + sube - baja));
  Object.assign(E, {
    antes: E.h,
    h: nueva,
    t: E.t + 1,
    gasto: Math.min(1, Math.max(0, E.gasto + baja / 4000 - sube / 9000)),
    arena: Math.min(1, E.arena + baja / 9000),
    max: Math.max(E.max, nueva),
  });
}

export default {
  titulo: 'Cómo se forma el relieve',
  curso: '1.º',
  texto: 'Levanta una cordillera desde dentro y desgástala desde fuera, millón a millón de años.',
  simulador: true,
  cursos: {
    1: [
      'El relieve es el resultado de una lucha. Las fuerzas internas levantan el terreno: las placas chocan, pliegan las rocas y forman volcanes. Las fuerzas externas lo desgastan: agua, hielo, viento y cambios de temperatura.',
      'El desgaste tiene tres pasos: erosión (arrancar), transporte (llevar) y sedimentación (dejar). Lo que se arranca de la montaña acaba rellenando los valles y el fondo del mar.',
      'Una cordillera joven es alta y puntiaguda, como los Andes o el Himalaya. Una vieja es baja y redondeada, como los Urales.',
    ],
    mas1: [
      [
        'Valles en V y en U',
        'Un río corta hacia abajo y deja un valle en forma de V. Un glaciar llena todo el valle y lo raspa por el fondo y por los lados: queda en forma de U.',
      ],
      [
        'Muy despacio',
        'El Himalaya sube unos milímetros al año. Parece nada, pero en un millón de años son kilómetros. La erosión se lleva gran parte de ellos a la vez.',
      ],
      [
        'Las formas del relieve',
        'Montaña, meseta (llanura elevada), llanura y depresión (zona hundida, como el mar Muerto). En la costa: cabo, golfo, península e isla.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.figura(
      [
        [0, 90],
        [30, 44],
        [44, 56],
        [74, 12],
        [96, 46],
        [112, 36],
        [160, 90],
      ],
      '#78716c',
    );
    d.figura(
      [
        [74, 12],
        [62, 29],
        [73, 26],
        [84, 28],
      ],
      '#fff',
    );
    d.segmento(74, 86, 74, 62, ROJO, 6);
    d.figura(
      [
        [74, 48],
        [64, 64],
        [84, 64],
      ],
      ROJO,
    );
    d.linea(
      [
        [112, 40],
        [122, 58],
        [116, 70],
        [130, 88],
      ],
      '#0ea5e9',
      5,
    );
  }),
  lab: {
    pestana: 'La cordillera',
    inicio: { u: 0, e: 3, q: 'a', h: 600, t: 0, gasto: 0.2, arena: 0, max: 600, antes: 600 },
    muestra: { h: 5200, gasto: 0.4 },
    titular: { id: 'q', nombre: 'Quién desgasta', opciones: Object.entries(FORMA) },
    mandos: [
      ['u', 'Fuerza interna: levanta', 0, 2, 0.25, 'mm al año'],
      ['e', 'Fuerza externa: desgasta', 0, 5, 1, v => ['Nada', 'Muy poco', 'Poco', 'Normal', 'Mucho', 'Muchísimo'][v]],
      { boton: 'Pasa un millón de años', icono: 'pi pi-play', principal: true, hace: pasa },
      {
        boton: 'Pasan diez millones',
        icono: 'pi pi-forward',
        hace: E => {
          for (let i = 0; i < 10; i++) pasa(E);
        },
      },
    ],
    calcula: ({ h, antes, t, max }) => ({
      cambio: t ? h - antes : 0,
      quieta: t > 0 && Math.abs(h - antes) < 25,
      vieja: max > 3000 && h < 1000,
    }),
    etiqueta: s => `Una cordillera de ${numero(s.h)} metros después de ${s.t} millones de años`,
    dibuja(s) {
      const aspera = Math.min(1, s.h / 3000) * 0.36,
        puntos = [];
      for (let x = 0; x <= 960; x += 6) {
        const lejos = (x - 480) / 300;
        let y = Math.exp(-lejos * lejos * 1.6) * (1 + aspera * arruga(x)) * 0.8;
        /* El valle del centro, en V o en U */
        const v = Math.abs(x - 500) / 95;
        if (v < 1) y *= 1 - s.gasto * 0.72 * (s.q === 'a' ? 1 - v : 1 - v ** 5);
        puntos.push([x, Math.min(SUELO, SUELO - (y * s.h * ALTO) / TOPE / 0.8)]);
      }
      const altura = x => puntos[Math.round(x / 6)][1],
        fondo = altura(500),
        nieve = SUELO - (4200 * ALTO) / TOPE;
      return (
        rect(0, 0, 960, 480, '#e0f2fe') +
        [2000, 4000, 6000, 8000]
          .map(
            m =>
              segmento(70, SUELO - (m * ALTO) / TOPE, 960, SUELO - (m * ALTO) / TOPE, '#bcd4e6', 1.5, {
                guion: '6 8',
              }) + texto(`${numero(m)} m`, 8, SUELO - (m * ALTO) / TOPE + 6, 17, GRIS, 'start'),
          )
          .join('') +
        poli([...puntos, [960, 480], [0, 480]], '#8a7f74') +
        `<clipPath id="nieve-relieve"><rect width="960" height="${Math.max(0, nieve)}"/></clipPath><g clip-path="url(#nieve-relieve)">${poli([...puntos, [960, 480], [0, 480]], '#fff')}</g>` +
        (s.q === 'a'
          ? poli(
              [
                [493, fondo - 2],
                [507, fondo - 2],
                [530, 480],
                [470, 480],
              ],
              '#38bdf8',
            )
          : poli(
              [
                [430, Math.min(altura(438), fondo + 4) + 4],
                [570, Math.min(altura(564), fondo + 4) + 4],
                [590, 480],
                [410, 480],
              ],
              '#dff3fb',
              { trazo: '#7dd3fc', g: 2 },
            )) +
        poli(
          [
            [0, 480],
            [0, SUELO - 6 - s.arena * 44],
            [150, SUELO + 2 - s.arena * 22],
            [270, SUELO + 34],
            [290, 480],
          ],
          '#e3c58d',
        ) +
        poli(
          [
            [960, 480],
            [960, SUELO - 6 - s.arena * 44],
            [810, SUELO + 2 - s.arena * 22],
            [690, SUELO + 34],
            [670, 480],
          ],
          '#e3c58d',
        ) +
        (s.u
          ? flecha(300, 474, 300, 474 - 20 - s.u * 22, ROJO, 11) + flecha(660, 474, 660, 474 - 20 - s.u * 22, ROJO, 11)
          : '') +
        rotulo('Sedimentos', 88, 462, 19, '#854d0e') +
        rotulo(`${numero(s.h)} m`, 480, 44, 30, TINTA) +
        rotulo(s.t === 1 ? '1 millón de años' : `${s.t} millones de años`, 480, 78, 20, AZUL)
      );
    },
    nota: 'Es un modelo sencillo: la altura está exagerada y solo cuenta lo que sube y lo que se desgasta.',
    dice: s =>
      !s.t
        ? 'Elige las dos fuerzas y deja pasar el tiempo.'
        : s.quieta
          ? 'Lo que sube y lo que se desgasta están igualados: la altura casi no cambia.'
          : s.cambio > 0
            ? `Gana la fuerza interna: sube ${numero(s.cambio)} m en el último millón de años.`
            : `Gana la erosión: baja ${numero(-s.cambio)} m en el último millón de años.`,
    panel: s => ({
      cifra: ['Altura', `${numero(s.h)} m`],
      texto: s.vieja
        ? 'Es una cordillera vieja: baja y redondeada.'
        : s.h > 3000
          ? 'Es una cordillera joven: alta y puntiaguda.'
          : 'De momento, son colinas.',
      datos: [
        ['Tiempo', `${s.t} millones de años`],
        ['Último cambio', `${s.cambio > 0 ? '+' : ''}${numero(s.cambio)} m`],
        ['Valle', s.q === 'a' ? 'en V, de río' : 'en U, de glaciar'],
      ],
    }),
    misiones: [
      [
        'Levanta una cordillera de más de 4.000 m.',
        'Sube la fuerza interna y deja pasar el tiempo.',
        'Así crecen las cordilleras jóvenes, donde chocan dos placas.',
        s => s.h > 4000,
      ],
      [
        'Consigue que la altura no cambie, con las dos fuerzas en marcha.',
        'Deja las dos fijas y espera decenas de millones de años.',
        'Cuanto más alta es, más se desgasta. Al final las dos fuerzas se igualan.',
        s => s.quieta && s.u > 0 && s.e > 0,
      ],
      [
        'Convierte una cordillera de más de 3.000 m en colinas de menos de 1.000.',
        'Primero levántala. Después quita la fuerza interna.',
        'Así han acabado las cordilleras viejas.',
        s => s.vieja && s.u === 0,
      ],
      [
        'Esculpe un valle en U en una montaña de más de 2.500 m.',
        'Cambia quién desgasta.',
        'Muchos valles en U ya no tienen hielo: son la huella de la última glaciación.',
        s => s.q === 'h' && s.h > 2500 && s.gasto > 0.35,
      ],
    ],
  },
};
