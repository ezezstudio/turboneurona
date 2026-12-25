import { TINTA, GRIS, AZUL, rect, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = (x, y) => {
  const d = Math.hypot(x - 0.72, y - 0.28);
  if (d < 0.13) return [253, 224 - d * 200, 71];
  if (y > 0.62 + 0.06 * Math.sin(x * 9)) return [60 + 50 * y, 150 - 40 * y, 60];
  const m = 0.62 - 0.42 * Math.max(0, 1 - Math.abs(x - 0.34) / 0.3);
  if (y > m) return y < m + 0.08 ? [240, 244, 250] : [100 + 60 * x, 100 + 40 * x, 130 + 30 * y];
  return [90 + 130 * y, 160 + 70 * y, 235];
};
const RES = [8, 16, 32, 48, 64],
  q = (v, b) => {
    const n = 2 ** b - 1;
    return Math.round((Math.round((Math.max(0, Math.min(255, v)) / 255) * n) / n) * 255);
  };

export default {
  titulo: 'Una imagen hecha de números',
  curso: '1.º a 4.º',
  texto: 'Cambia la resolución y los colores, y calcula cuánto ocupa.',
  cursos: {
    1: [
      'Una imagen digital es una cuadrícula de píxeles. Cada píxel guarda un color con números.',
      'Con pocos píxeles se ve a cuadros. Con muchos, no se notan.',
    ],
    2: [
      'El color se forma con rojo, verde y azul: RGB. Con 8 bits para cada uno hay 256 niveles y más de 16 millones de colores.',
    ],
    3: [
      'El tamaño de una imagen sin comprimir es ancho × alto × bits por píxel. Dividido entre 8 da bytes.',
      'La profundidad de color es cuántos bits tiene cada píxel.',
    ],
    4: [
      'Los archivos JPG pesan mucho menos porque quitan detalles que el ojo casi no nota. PNG comprime sin perder nada.',
      'Una imagen vectorial no guarda píxeles, sino formas: se puede agrandar sin límite.',
    ],
    mas3: [
      ['Una foto del teléfono', 'Con 12 millones de píxeles de 24 bits ocuparía 36 MB. En JPG se queda en unos 3 o 4.'],
    ],
  },
  lab: {
    pestana: 'La imagen',
    inicio: { r: 1, b: 4, c: 'color' },
    muestra: { r: 2, b: 8 },
    mandos: [
      ['r', 'Resolución', 0, 4, 1, v => `${RES[v]} × ${(RES[v] * 3) / 4} píxeles`],
      ['b', 'Bits por canal', 1, 8, 1, ''],
      {
        id: 'c',
        nombre: 'Colores',
        opciones: [
          ['color', 'Rojo, verde y azul'],
          ['gris', 'Grises'],
        ],
      },
    ],
    calcula(E) {
      const w = RES[E.r],
        h = (w * 3) / 4,
        bp = E.b * (E.c === 'color' ? 3 : 1);
      return { w, h, bp, col: 2 ** bp, bytes: (w * h * bp) / 8 };
    },
    etiqueta: s => `Imagen de ${s.w} por ${s.h} píxeles que ocupa ${numero(s.bytes, 0)} bytes`,
    dibuja(s) {
      const t = 560 / s.w,
        p = (i, j) => {
          let c = F((i + 0.5) / s.w, (j + 0.5) / s.h);
          if (s.c === 'gris') {
            const g = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
            c = [g, g, g];
          }
          return c.map(v => q(v, s.b));
        };
      let d = '';
      for (let j = 0; j < s.h; j++)
        for (let i = 0; i < s.w; i++)
          d += rect(
            +(20 + i * t).toFixed(2),
            +(30 + j * t).toFixed(2),
            +(t + 0.4).toFixed(2),
            +(t + 0.4).toFixed(2),
            `rgb(${p(i, j)})`,
          );
      const m = p(Math.floor(s.w * 0.72), Math.floor(s.h * 0.28));
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        d +
        texto('El píxel del centro del sol', 770, 80, 21, GRIS) +
        rect(700, 100, 140, 90, `rgb(${m})`, { trazo: TINTA }) +
        (s.c === 'gris'
          ? texto(m[0], 770, 228, 26)
          : ['#dc2626', '#15803d', '#1d4ed8'].map((c, i) => texto(m[i], 700 + i * 70, 228, 26, c)).join('')) +
        texto(numero(s.bytes, 0), 770, 330, 52, AZUL) +
        texto('bytes', 770, 366, 24) +
        texto(`${numero(s.w * s.h, 0)} píxeles × ${s.bp} bits : 8`, 770, 420, 20, GRIS)
      );
    },
    panel: s => ({
      cifra: ['Tamaño', `${numero(s.bytes, 0)} bytes`],
      datos: [
        ['Píxeles', numero(s.w * s.h, 0)],
        ['Bits por píxel', s.bp],
        ['Colores posibles', numero(s.col, 0)],
      ],
    }),
    misiones: [
      [
        'Haz una imagen de solo dos colores.',
        'Un único bit por píxel, en grises.',
        'Blanco o negro: así eran los primeros faxes.',
        s => s.col === 2,
      ],
      [
        'Consigue que ocupe justo 576 bytes sin quitar el color.',
        'Prueba con pocos píxeles y todos los bits.',
        '16 × 12 × 24 : 8 = 576.',
        s => s.c === 'color' && s.bytes === 576 && s.b === 8,
      ],
      [
        'Sube la resolución al máximo y que ocupe menos de 1.200 bytes, en color.',
        'Quita bits de cada canal.',
        'Muchos píxeles y pocos colores: así hacían los primeros videojuegos.',
        s => s.r === 4 && s.c === 'color' && s.bytes <= 1200,
      ],
      [
        'Ahora, con los mismos 8 bits, haz que ocupe exactamente cuatro veces más: 2.304 bytes.',
        'La anterior tenía 16 píxeles de ancho.',
        'El doble de ancho y de alto son cuatro veces más píxeles.',
        s => s.bytes === 2304 && s.b === 8 && s.r === 2,
      ],
    ],
  },
};
