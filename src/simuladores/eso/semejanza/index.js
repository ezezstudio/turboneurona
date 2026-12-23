import {
  TINTA,
  GRIS,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  elipse,
  poli,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Semejanza y teorema de Tales',
  curso: '2.º y 3.º',
  texto: 'Mide un edificio con su sombra y un palo.',
  cursos: {
    2: [
      'Dos figuras son semejantes si tienen la misma forma y distinto tamaño. Los ángulos son iguales y los lados son proporcionales. El número por el que se multiplica es la razón.',
      'A la misma hora, el Sol da con el mismo ángulo a todo. Por eso tu sombra y la de un edificio forman triángulos semejantes.',
    ],
    3: [
      'El teorema de Tales dice que, si unas paralelas cortan a dos rectas, los trozos son proporcionales.',
      'Si la razón de semejanza es k, las áreas se multiplican por k² y los volúmenes, por k³.',
    ],
    mas3: [
      ['Tales y la pirámide', 'Cuentan que midió la gran pirámide con la sombra de su bastón, hace unos 2.600 años.'],
      ['Escalas', 'En un mapa a escala 1:50.000, 1 cm son 500 metros.'],
    ],
  },
  lab: {
    pestana: 'La medida',
    inicio: { e: 0, s: 45, p: 1, r: 10 },
    muestra: { p: 2, s: 40 },
    titular: {
      id: 'e',
      nombre: 'Qué mides',
      opciones: [
        [0, 'Casa'],
        [1, 'Árbol'],
        [2, 'Torre'],
      ],
    },
    mandos: [
      ['s', 'Altura del Sol', 20, 70, 5, '°'],
      ['p', 'Altura del palo', 1, 3, 0.5, 'm'],
      ['r', 'Tu cálculo', 1, 60, 1, 'm'],
    ],
    calcula(E) {
      const H = [9, 14, 36][E.e],
        t = Math.tan((E.s * Math.PI) / 180);
      return { H, S: H / t, sp: E.p / t, bien: Math.abs(E.r - H) < 0.5 };
    },
    etiqueta: s =>
      `Un palo de ${numero(s.p, 1)} metros con una sombra de ${numero(s.sp, 2)} y un edificio con una sombra de ${numero(s.S, 1)}`,
    dibuja(s) {
      const k = Math.min(330 / s.H, 480 / s.S),
        h = s.H * k,
        w = s.S * k,
        x = 130,
        y = 410,
        kp = Math.min(100 / s.p, 200 / s.sp),
        X = 700;
      return (
        rect(0, 0, 960, 480, '#e0f2fe') +
        rect(0, y, 960, 70, '#a3e635') +
        poli(
          [
            [x, y - h],
            [x, y],
            [x + w, y],
          ],
          '#fde047',
          { op: 0.45 },
        ) +
        (s.e === 1
          ? rect(x - 12, y - h * 0.5, 24, h * 0.5, '#78350f') + elipse(x, y - h * 0.62, 58, h * 0.38, VERDE)
          : rect(x - (s.e ? 34 : 70), y - h, s.e ? 68 : 140, h, '#fca5a5', { trazo: TINTA }) +
            serie(s.e ? 6 : 2, i =>
              rect(x - 12, y - h + 20 + (i * h) / (s.e ? 6.5 : 2.4), 24, h / (s.e ? 13 : 5), '#bae6fd'),
            )) +
        segmento(x, y - h, x + w, y, NARANJA, 3, { guion: true }) +
        segmento(x, y + 14, x + w, y + 14, TINTA, 6) +
        texto(`sombra: ${numero(s.S, 2)} m`, x + w / 2 + 20, y + 46, 22) +
        texto('¿?', x - 92, y - h / 2, 32, ROJO) +
        rect(660, 180, 290, 220, '#fff', { trazo: GRIS }) +
        segmento(X, 370, X, 370 - s.p * kp, '#78350f', 8) +
        segmento(X, 370 - s.p * kp, X + s.sp * kp, 370, NARANJA, 3, { guion: true }) +
        segmento(X, 372, X + s.sp * kp, 372, TINTA, 6) +
        texto(`palo: ${numero(s.p, 1)} m`, 805, 212, 21) +
        texto(`sombra: ${numero(s.sp, 2)} m`, 805, 240, 21) +
        (s.bien ? texto(`Mide ${s.H} m`, 805, 120, 32, VERDE) : '')
      );
    },
    nota: 'El recuadro es el palo visto de cerca. Los dos triángulos tienen los mismos ángulos.',
    dice: s => (s.bien ? 'Tu cálculo es correcto.' : 'altura : sombra = palo : sombra del palo'),
    panel: s => ({
      datos: [
        ['Sombra grande', `${numero(s.S, 2)} m`],
        ['Palo', `${numero(s.p, 1)} m`],
        ['Sombra del palo', `${numero(s.sp, 2)} m`],
        ['Razón', numero(s.S / s.sp, 2)],
      ],
      texto: 'La razón entre las sombras es la misma que entre las alturas.',
    }),
    misiones: [
      [
        'Calcula la altura de la casa.',
        'Con el Sol a 45 grados, cada sombra mide lo mismo que su objeto.',
        '9 metros.',
        s => s.e === 0 && s.bien,
      ],
      [
        'Calcula la altura del árbol con el Sol a otra altura, que no sea 45 grados.',
        'Multiplica la altura del palo por la razón entre las sombras.',
        '14 metros. El ángulo da igual: es el mismo para los dos.',
        s => s.e === 1 && s.s !== 45 && s.bien,
      ],
      [
        'Calcula la altura de la torre con un palo de 2 metros o más.',
        'La misma cuenta. Con el palo doble, su sombra también es doble.',
        '36 metros.',
        s => s.e === 2 && s.p >= 2 && s.bien,
      ],
      [
        'Haz que la sombra de la torre mida menos de 15 metros.',
        'Busca un Sol alto.',
        'Cerca del mediodía de verano, las sombras son muy cortas.',
        s => s.e === 2 && s.S < 15,
      ],
    ],
  },
};
