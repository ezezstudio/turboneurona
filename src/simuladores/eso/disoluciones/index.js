import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  rect,
  circ,
  elipse,
  linea,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Concentración de una disolución',
  curso: '3.º y 4.º',
  texto: 'Echa soluto y disolvente hasta la concentración que se pide.',
  simulador: true,
  cursos: {
    3: [
      'En una disolución, el soluto es lo que se disuelve y el disolvente, donde se disuelve. La concentración dice cuánto soluto hay: en gramos por litro o en tanto por ciento.',
      'Si añades agua, la concentración baja, aunque el soluto sea el mismo. Si pones más soluto del que cabe, queda en el fondo: está saturada.',
    ],
    4: [
      'La molaridad es el número de moles de soluto en cada litro de disolución: M = n/V. Para la sal común, un mol son 58,4 gramos.',
      'Al diluir, los moles no cambian: M₁·V₁ = M₂·V₂.',
    ],
    mas3: [
      [
        'La solubilidad',
        'A 20 °C caben unos 36 gramos de sal en 100 de agua. En general, los sólidos se disuelven mejor en caliente y los gases, en frío.',
      ],
    ],
    mas4: [
      [
        'Suero fisiológico',
        'Lleva 9 gramos de sal por litro, unos 0,15 moles por litro. Es la misma concentración de sales que la sangre, más o menos.',
      ],
    ],
  },
  lab: {
    pestana: 'La disolución',
    inicio: { g: 0, v: 500 },
    muestra: { g: 100, v: 600 },
    mandos: [
      ['g', 'Sal', 0, 400, 1, 'g'],
      ['v', 'Volumen de la disolución', 100, 1000, 50, 'mL'],
      {
        boton: 'Añadir 100 mL de agua',
        icono: 'pi pi-plus',
        no: s => s.v >= 1000,
        hace: E => {
          E.v = Math.min(1000, E.v + 100);
          E.dil = (E.dil ?? 0) + 1;
        },
      },
    ],
    calcula(E) {
      const max = 0.318 * E.v,
        dis = Math.min(E.g, max);
      return { dis, resto: E.g - dis, c: (dis / E.v) * 1000, M: (dis / 58.44 / E.v) * 1000, sat: E.g > max };
    },
    etiqueta: s => `Disolución de ${numero(s.c, 0)} gramos por litro${s.sat ? ', saturada' : ''}`,
    dibuja(s) {
      const y = 420 - s.v * 0.32,
        op = 0.15 + Math.min(0.6, s.c / 420);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(200, y, 260, 420 - y, AZUL, { op }) +
        serie(Math.min(120, s.dis / 2.5), i =>
          circ(212 + ((i * 97) % 236), y + 10 + ((i * 61) % Math.max(10, 420 - y - 30)), 4, '#fff', {
            trazo: AZUL,
            g: 1.5,
          }),
        ) +
        (s.resto
          ? elipse(330, 418, 40 + Math.min(80, s.resto / 2), 6 + Math.min(34, s.resto / 7), '#fff', {
              trazo: GRIS,
              g: 2,
            })
          : '') +
        linea(
          [
            [190, 60],
            [200, 76],
            [200, 422],
            [460, 422],
            [460, 76],
            [470, 60],
          ],
          TINTA,
          6,
        ) +
        serie(
          10,
          i =>
            segmento(200, 420 - (i + 1) * 32, i % 5 === 4 ? 240 : 222, 420 - (i + 1) * 32, TINTA, 3) +
            (i % 5 === 4 ? texto(`${(i + 1) * 100}`, 190, 427 - (i + 1) * 32, 18, GRIS, 'end') : ''),
        ) +
        texto(`${numero(s.c, 1)} g/L`, 720, 150, 44, AZUL) +
        texto(`${numero(s.M, 2)} mol/L`, 720, 215, 34) +
        texto(
          s.sat ? `Quedan ${numero(s.resto, 0)} g sin disolver` : 'Todo se ha disuelto',
          720,
          280,
          24,
          s.sat ? ROJO : VERDE,
        )
      );
    },
    nota: 'Agua con sal común, a 20 °C. El límite está redondeado a 318 gramos por litro de disolución.',
    dice: s =>
      !s.g
        ? 'De momento solo hay agua.'
        : s.sat
          ? 'Está saturada: ya no cabe más sal.'
          : s.c < 15
            ? 'Muy diluida.'
            : s.c < 150
              ? 'Concentración media.'
              : 'Muy concentrada.',
    panel: (s, c) => ({
      cifra: c === 4 ? ['Molaridad', `${numero(s.M, 2)} mol/L`] : ['Concentración', `${numero(s.c, 1)} g/L`],
      datos: [
        ['Sal disuelta', `${numero(s.dis, 0)} g`],
        ['Volumen', `${s.v} mL`],
        ['Moles de sal', numero(s.dis / 58.44, 2)],
        ['Gramos por litro', numero(s.c, 1)],
      ],
    }),
    misiones: [
      [
        'Prepara 1 litro de suero fisiológico: 9 gramos por litro.',
        'En un litro, los gramos son los que dice.',
        'Se usa para lavar heridas y ojos.',
        s => s.v === 1000 && s.g === 9,
      ],
      [
        'Prepara 300 mL de disolución con 50 gramos por litro.',
        'No necesitas 50 gramos: 300 mL es menos de un litro.',
        '50 × 0,3 = 15 gramos.',
        s => s.v === 300 && s.g === 15,
      ],
      [
        'Prepara agua como la del mar, a unos 35 gramos por litro, con 400 mL o menos.',
        'Multiplica 35 por el volumen en litros.',
        'La del mar Muerto tiene unas diez veces más sales.',
        s => s.v <= 400 && Math.abs(s.c - 35) < 1.5,
      ],
      [
        'Prepara medio litro de una disolución 1 molar, con un error de menos del 1 %.',
        'Un mol de sal son 58,4 gramos. ¿Y en medio litro?',
        'Hace falta medio mol: 29 gramos.',
        s => s.v === 500 && Math.abs(s.M - 1) < 0.01,
      ],
      [
        'Satura 200 mL.',
        'Echa sal hasta que quede algo en el fondo.',
        'Si dejas que se evapore el agua, la sal cristaliza: así trabajan las salinas.',
        s => s.v === 200 && s.sat,
      ],
    ],
  },
};
