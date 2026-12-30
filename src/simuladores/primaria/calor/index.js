import { GRIS, ROJO, rect, texto, flecha } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const color = t =>
  `rgb(${Math.round(60 + (190 * t) / 90)},${Math.round(130 - (40 * t) / 90)},${Math.round(240 - (190 * t) / 90)})`;
const vaso = (x, l, t, n) => {
  const h = l * 26;
  return (
    rect(x, 120, 190, 300, '#fff', { trazo: GRIS, g: 5 }) +
    rect(x + 3, 417 - h, 184, h, color(t), { op: 0.75 }) +
    texto(`${numero(t, 0)} °C`, x + 95, 400, 30, '#fff') +
    texto(n, x + 95, 455, 22) +
    rect(x + 150, 90, 14, 300, '#fff', { trazo: GRIS, g: 2, r: 7 }) +
    rect(x + 153, 385 - 2.9 * t, 8, 2.9 * t, ROJO)
  );
};

export default {
  titulo: 'Calor y temperatura',
  curso: '5.º y 6.º',
  texto: 'Junta agua fría y caliente, y sigue al calor hasta que se iguala.',
  simulador: true,
  cursos: {
    5: [
      'El calor pasa siempre de lo caliente a lo frío, hasta que los dos están a la misma temperatura.',
      'La temperatura se mide con un termómetro, en grados. El calor es la energía que pasa de un sitio a otro.',
    ],
    6: [
      'La temperatura final depende de la cantidad de cada cosa. Si mezclas la misma cantidad de agua, queda justo en medio. Si hay más agua fría, queda más cerca de la fría.',
      'Una bañera de agua templada guarda más calor que una taza hirviendo, porque tiene mucha más agua.',
    ],
    mas6: [
      [
        'Tres caminos',
        'El calor viaja por conducción, como en una cuchara de metal; por convección, como en el agua que sube al calentarse; y por radiación, como la luz del Sol.',
      ],
      ['Abrigos', 'Un abrigo no da calor. Evita que se escape el tuyo.'],
    ],
  },
  lab: {
    pestana: 'Temperaturas',
    inicio: { a: 80, m: 5, b: 10, n: 5, t: 0, junta: false, A: 80, B: 10 },
    mandos: [
      ['a', 'Agua del vaso 1', 0, 90, 5, '°C', s => !s.junta],
      ['m', 'Cantidad en el vaso 1', 1, 10, 1, 'vasitos', s => !s.junta],
      ['b', 'Agua del vaso 2', 0, 90, 5, '°C', s => !s.junta],
      ['n', 'Cantidad en el vaso 2', 1, 10, 1, 'vasitos', s => !s.junta],
      {
        boton: 'Juntar los vasos',
        icono: 'pi pi-play',
        principal: true,
        si: s => !s.junta,
        hace: E => {
          E.junta = true;
          E.t = 0;
        },
      },
      {
        boton: 'Separarlos',
        icono: 'pi pi-arrow-left',
        si: s => s.junta,
        hace: E => {
          E.junta = false;
        },
      },
    ],
    calcula(E) {
      const f = (E.a * E.m + E.b * E.n) / (E.m + E.n),
        k = E.junta ? Math.exp(-E.t / 1.6) : 1;
      return { f, x: f + (E.a - f) * k, y: f + (E.b - f) * k, igual: E.junta && E.t > 7 };
    },
    anima(E, dt) {
      if (E.junta && E.t <= 7.2) E.t += dt;
    },
    etiqueta: s => `Dos vasos de agua a ${numero(s.x)} y ${numero(s.y)} grados`,
    dibuja(s) {
      const x1 = s.junta ? 290 : 150,
        x2 = s.junta ? 480 : 620;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        vaso(x1, s.m, s.x, 'Vaso 1') +
        vaso(x2, s.n, s.y, 'Vaso 2') +
        (s.junta && Math.abs(s.x - s.y) > 1
          ? s.x > s.y
            ? flecha(430, 60, 530, 60, ROJO, 8) + texto('calor', 480, 38, 22, ROJO)
            : flecha(530, 60, 430, 60, ROJO, 8) + texto('calor', 480, 38, 22, ROJO)
          : '')
      );
    },
    nota: 'Los vasos se tocan por una pared fina de metal. En la realidad, un poco de calor se escaparía al aire.',
    dice: s =>
      !s.junta
        ? 'Elige las temperaturas y junta los vasos.'
        : s.igual
          ? `Ya están iguales, a ${numero(s.f, 1)} °C. El calor deja de pasar.`
          : Math.abs(s.a - s.b) < 1
            ? 'Están a la misma temperatura: no pasa calor.'
            : 'El calor pasa del más caliente al más frío.',
    panel: s => ({
      cifra: ['Diferencia', `${numero(Math.abs(s.x - s.y), 0)} °C`],
      datos: [
        ['Vaso 1', `${numero(s.x, 1)} °C`],
        ['Vaso 2', `${numero(s.y, 1)} °C`],
      ],
    }),
    misiones: [
      [
        'Junta los vasos y espera a que se igualen.',
        'Pulsa «Juntar los vasos».',
        'El calor ha pasado hasta que no ha quedado diferencia.',
        s => s.igual && Math.abs(s.a - s.b) >= 10,
      ],
      [
        'Consigue agua a unos 40 °C para una ducha, juntando agua a más de 60 y a menos de 20.',
        'Con la misma cantidad, la final queda en medio.',
        'Así funciona el grifo: mezcla agua fría y caliente.',
        s => s.igual && Math.abs(s.f - 40) <= 2 && Math.max(s.a, s.b) > 60 && Math.min(s.a, s.b) < 20,
      ],
      [
        'Haz que el agua caliente, a 80 °C o más, baje a menos de 25 °C.',
        'Pon muy poca caliente y mucha fría.',
        'La cantidad también cuenta, no solo la temperatura.',
        s => s.igual && Math.max(s.a, s.b) >= 80 && s.f < 25,
      ],
      [
        'Junta dos cantidades distintas de agua sin que pase nada de calor.',
        '¿Cuándo no hay camino de lo caliente a lo frío?',
        'A la misma temperatura no pasa calor, haya la cantidad que haya.',
        s => s.junta && s.a === s.b && s.m !== s.n,
      ],
    ],
  },
};
