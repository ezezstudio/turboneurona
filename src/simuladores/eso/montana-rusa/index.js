import {
  TINTA,
  GRIS,
  CLARO,
  AZUL,
  ROJO,
  NARANJA,
  rect,
  circ,
  linea,
  texto,
  gira,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const perfil = (H, B, L) => x =>
  x < 150
    ? H
    : x < 370
      ? 2 + ((H - 2) * (1 + Math.cos(((x - 150) / 220) * Math.PI))) / 2
      : x < 590
        ? 2 + ((B - 2) * (1 - Math.cos(((x - 370) / 220) * 2 * Math.PI))) / 2
        : x < 640
          ? 2
          : 2 + ((L - 2) * (1 - Math.cos(Math.min(1, (x - 640) / 220) * Math.PI))) / 2;

export default {
  titulo: 'La montaña rusa',
  curso: '2.º a 4.º',
  texto: 'Suelta el vagón y sigue cómo cambia su energía.',
  simulador: true,
  cursos: {
    2: [
      'La energía cambia de forma. Arriba, el vagón tiene energía potencial, por su altura. Al bajar, pasa a ser energía cinética, por su velocidad.',
      'El rozamiento convierte una parte en calor. Por eso la segunda cuesta es siempre más baja que la primera.',
    ],
    3: [
      'La energía potencial es Ep = m·g·h y la cinética, Ec = ½·m·v². Se miden en julios.',
      'Sin rozamiento, la suma de las dos no cambia: es el principio de conservación.',
    ],
    4: [
      'Si Ep pasa a Ec, m·g·h = ½·m·v² y la velocidad es v = √(2·g·h). La masa se va de la cuenta.',
      'El trabajo del rozamiento es la energía mecánica que se pierde: se transforma en calor.',
    ],
    mas4: [
      [
        'Potencia',
        'Es el trabajo hecho en cada segundo. Subir el vagón al doble de velocidad pide el doble de potencia, pero el mismo trabajo.',
      ],
    ],
  },
  lab: {
    pestana: 'La energía',
    inicio: { H: 20, B: 28, L: 10, m: 500, r: 0, x: 60, v: 0, va: false, max: 0, calor: 0 },
    muestra: { H: 40, B: 24, L: 30, x: 330 },
    mandos: [
      ['H', 'Altura de salida', 5, 50, 1, 'm'],
      ['B', 'Altura de la cuesta', 5, 50, 1, 'm'],
      ['m', 'Masa del vagón', 200, 1000, 100, 'kg'],
      ['r', 'Rozamiento', 0, 40, 5, '%'],
      {
        boton: 'Soltar el vagón',
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          E.x = 145;
          E.va = true;
          E.max = 0;
          E.dir = 1;
          E.pasa = false;
        },
      },
    ],
    calcula(E) {
      const f = perfil(E.H, E.B, E.L),
        y = f(E.x),
        tot = E.m * 9.8 * E.H,
        u = Math.max(0, (E.x - 210) / 640),
        q = ((tot * E.r) / 100) * Math.min(1, u),
        ep = E.m * 9.8 * y,
        ec = Math.max(0, tot - q - ep);
      return { f, y, tot, q, ep, ec, w: E.x > 150 ? Math.sqrt((2 * ec) / E.m) : 0 };
    },
    anima(E, dt) {
      if (!E.va) return;
      const f = perfil(E.H, E.B, E.L),
        en = x => 9.8 * (E.H * (1 - (E.r / 100) * Math.max(0, (x - 210) / 640)) - f(x));
      for (let i = 0; i < 6; i++) {
        const e = en(E.x),
          v = Math.sqrt(2 * Math.max(0, e));
        E.max = Math.max(E.max, v);
        const n = E.x + (Math.max(3, v * 9) * dt) / 6;
        if (n > 152 && en(n) <= 0) {
          E.va = false;
          return;
        }
        E.x = n;
        if (E.x > 600) E.pasa = true;
        if (E.x > 900) {
          E.x = 900;
          E.va = false;
          return;
        }
      }
    },
    etiqueta: s => `Vagón a ${numero(s.y, 0)} metros de altura y ${numero(s.w * 3.6, 0)} kilómetros por hora`,
    dibuja(s) {
      const Y = h => 440 - h * 7,
        pts = Array.from({ length: 121 }, (_, i) => [i * 8, Y(s.f(i * 8))]),
        a = (Math.atan2(Y(s.f(s.x + 6)) - Y(s.f(s.x - 6)), 12) * 180) / Math.PI,
        y = Y(s.y),
        b = v => (300 * v) / s.tot;
      return (
        rect(0, 0, 960, 480, '#e0f2fe') +
        rect(0, 440, 960, 40, '#65a30d') +
        pts
          .filter((_, i) => i % 5 === 0)
          .map(([x, q]) => segmento(x, q, x, 440, CLARO, 4))
          .join('') +
        linea(pts, TINTA, 7) +
        gira(
          a,
          s.x,
          y,
          rect(s.x - 30, y - 34, 60, 24, ROJO, { r: 7 }) +
            circ(s.x - 17, y - 8, 8, TINTA) +
            circ(s.x + 17, y - 8, 8, TINTA),
        ) +
        segmento(150, Y(s.H), 960, Y(s.H), NARANJA, 2.5, { guion: true }) +
        rect(630, 24, 300, 34, '#fff', { trazo: GRIS, g: 2 }) +
        rect(630, 24, b(s.ep), 34, AZUL) +
        rect(630 + b(s.ep), 24, b(s.ec), 34, NARANJA) +
        rect(630 + b(s.ep + s.ec), 24, b(s.tot - s.ep - s.ec), 34, ROJO) +
        texto('potencial', 630, 84, 19, AZUL, 'start') +
        texto('cinética', 805, 84, 19, NARANJA) +
        texto('calor', 930, 84, 19, ROJO, 'end')
      );
    },
    nota: 'La línea de puntos marca la altura de salida. El porcentaje de rozamiento es la energía perdida al final del recorrido.',
    dice: s =>
      s.pasa
        ? '¡Ha pasado la cuesta!'
        : !s.va && s.x > 160 && s.x < 600
          ? 'No tiene energía para pasar la cuesta.'
          : s.va
            ? 'En marcha…'
            : 'Elige las alturas y suelta el vagón.',
    panel: s => ({
      cifra: ['Velocidad', `${numero(s.w * 3.6, 0)} km/h`],
      datos: [
        ['Altura', `${numero(s.y, 1)} m`],
        ['Energía potencial', `${numero(s.ep / 1000, 1)} kJ`],
        ['Energía cinética', `${numero(s.ec / 1000, 1)} kJ`],
        ['Velocidad máxima', `${numero(s.max * 3.6, 0)} km/h`],
      ],
    }),
    misiones: [
      [
        'Consigue que el vagón pase la cuesta.',
        'Tiene que salir de más arriba.',
        'La energía de la salida alcanza para subir otra vez.',
        s => s.pasa,
      ],
      [
        'Pásala con un 20 % de rozamiento o más.',
        'Hace falta margen de altura.',
        'Una parte de la energía se va en calor por el camino.',
        s => s.pasa && s.r >= 20,
      ],
      [
        'Llega a 100 km/h.',
        '100 km/h son 27,8 m/s. h = v² : 2g.',
        'Hacen falta unos 41 metros, contando que el valle está a 2.',
        s => s.max * 3.6 >= 100,
      ],
      [
        'Con un vagón de 1.000 kg, sin rozamiento y saliendo de 20 metros, mira su velocidad máxima.',
        'Suéltalo y compara con uno de 200 kg.',
        'La misma: 68 km/h. La masa no influye.',
        s => s.m === 1000 && s.H === 20 && s.r === 0 && s.max > 18,
      ],
    ],
  },
};
