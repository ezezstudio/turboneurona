import {
  TINTA,
  GRIS,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  linea,
  texto,
  flecha,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Una luz que se enciende sola',
  curso: '3.º y 4.º',
  texto: 'Ajusta un sensor de luz y un transistor.',
  simulador: true,
  cursos: {
    3: [
      'Una LDR es una resistencia que cambia con la luz: a oscuras tiene mucha y con luz, poca. Con otra resistencia forma un divisor de tensión.',
      'Un transistor funciona como un interruptor sin partes móviles: si llegan unos 0,7 voltios a su base, deja pasar la corriente y la bombilla se enciende.',
    ],
    4: [
      'En el divisor, la tensión de la base es V = 9 · R(LDR) : (R + R(LDR)). Al girar el potenciómetro cambias a qué nivel de luz se enciende.',
      'El transistor también amplifica: una corriente pequeña en la base controla otra mucho mayor entre colector y emisor.',
    ],
    mas3: [
      [
        'Farolas',
        'Muchas farolas llevan un sensor de luz como este. Así no se encienden un día claro ni tarde un día nublado.',
      ],
    ],
    mas4: [
      [
        'Miles de millones',
        'El chip de un móvil tiene más de 10.000 millones de transistores. Cada uno es un interruptor de unos pocos nanómetros.',
      ],
    ],
  },
  lab: {
    pestana: 'El circuito',
    inicio: { l: 80, r: 10 },
    muestra: { l: 5, r: 20 },
    mandos: [
      ['l', 'Luz del ambiente', 0, 100, 5, '%'],
      ['r', 'Potenciómetro', 1, 200, 1, 'kΩ'],
    ],
    calcula(E) {
      const ldr = 200 * Math.exp((-E.l / 100) * Math.log(400)),
        v = (9 * ldr) / (ldr + E.r);
      return { ldr, v: v, on: v >= 0.7 };
    },
    etiqueta: s => `Con un ${s.l} % de luz, la bombilla está ${s.on ? 'encendida' : 'apagada'}`,
    dibuja(s) {
      const c = s.on ? '#d97706' : GRIS,
        z = (x, y, t, v) =>
          rect(x - 18, y, 36, 80, '#fff', { trazo: TINTA, g: 4 }) +
          texto(t, x - 30, y + 36, 21, TINTA, 'end') +
          texto(v, x - 30, y + 62, 19, GRIS, 'end');
      return (
        rect(0, 0, 960, 480, `hsl(215 50% ${20 + s.l * 0.74}%)`) +
        circ(110, 90, 44, s.l > 45 ? '#fde047' : '#f1f5f9') +
        rect(205, 20, 735, 440, '#fff', { r: 10, op: 0.95 }) +
        segmento(400, 50, 800, 50, TINTA, 5) +
        segmento(400, 50, 400, 100, TINTA, 5) +
        z(400, 100, 'Potenciómetro', `${s.r} kΩ`) +
        segmento(400, 180, 400, 280, TINTA, 5) +
        z(400, 280, 'LDR', `${numero(s.ldr, s.ldr < 10 ? 1 : 0)} kΩ`) +
        [0, 26].map(d => flecha(452, 290 + d, 422, 308 + d, NARANJA, 3)).join('') +
        linea(
          [
            [400, 360],
            [400, 430],
            [800, 430],
          ],
          TINTA,
          5,
        ) +
        circ(400, 230, 8, TINTA) +
        segmento(400, 230, 620, 230, s.on ? VERDE : GRIS, 5) +
        circ(660, 230, 54, '#f8fafc', { trazo: TINTA, g: 4 }) +
        segmento(634, 195, 634, 265, TINTA, 7) +
        segmento(614, 230, 634, 230, TINTA, 5) +
        linea(
          [
            [634, 214],
            [700, 180],
            [700, 170],
          ],
          c,
          6,
        ) +
        flecha(634, 246, 698, 280, c, 6) +
        segmento(700, 282, 700, 430, c, 6) +
        segmento(700, 170, 700, 140, c, 6) +
        circ(700, 105, 36, s.on ? '#fde047' : '#e2e8f0', { trazo: TINTA, g: 4 }) +
        segmento(676, 81, 724, 129, TINTA, 3) +
        segmento(724, 81, 676, 129, TINTA, 3) +
        segmento(700, 69, 700, 50, c, 6) +
        (s.on ? circ(700, 105, 62, '#fde047', { op: 0.3 }) : '') +
        texto(`${numero(s.v, 2)} V`, 510, 216, 26, s.on ? VERDE : ROJO) +
        texto('en la base', 510, 258, 19, GRIS) +
        texto('9 V', 836, 58, 26) +
        texto('0 V', 836, 438, 26)
      );
    },
    nota: 'El transistor se abre a 0,7 V. En un circuito real, la tensión de la base casi no pasaría de ahí; aquí enseñamos la que daría el divisor solo.',
    dice: s => (s.on ? 'Llegan 0,7 V o más: el transistor conduce.' : 'No llegan 0,7 V: el transistor está cerrado.'),
    panel: s => ({
      cifra: ['Tensión en la base', `${numero(s.v, 2)} V`],
      datos: [
        ['Resistencia de la LDR', `${numero(s.ldr, 1)} kΩ`],
        ['Bombilla', s.on ? 'encendida' : 'apagada'],
      ],
    }),
    misiones: [
      [
        'Consigue que con la luz al 80 % la bombilla esté apagada.',
        'Cambia el potenciómetro.',
        'Con más resistencia arriba, llega menos tensión a la base.',
        s => s.l === 80 && !s.on,
      ],
      [
        'Ajusta el circuito para que con el 50 % de luz esté encendida, pero por muy poco: menos de 0,8 V.',
        'Sube el potenciómetro hasta casi apagarla.',
        'Has elegido a qué luz se enciende.',
        s => s.l === 50 && s.on && s.v < 0.8,
      ],
      [
        'Haz que solo se encienda casi de noche: con el potenciómetro al máximo, busca la luz más alta que la enciende.',
        'Pon 200 kΩ y baja la luz de cinco en cinco.',
        'Cuanto mayor es la resistencia de arriba, más oscuro tiene que estar.',
        s =>
          s.r === 200 &&
          s.on &&
          (9 * s.ldr * Math.exp(-0.05 * Math.log(400))) / (s.ldr * Math.exp(-0.05 * Math.log(400)) + 200) < 0.7,
      ],
      [
        'A plena luz, al 100 %, consigue que esté encendida.',
        'Hace falta muy poca resistencia arriba.',
        'La LDR tiene solo medio kilohmio y aun así bastan 0,7 V.',
        s => s.l === 100 && s.on,
      ],
    ],
  },
};
