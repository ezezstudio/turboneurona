import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, linea, texto, flecha, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const LIQ = {
  agua: ['Agua', 1000, '#7dd3fc'],
  mar: ['Agua de mar', 1030, '#38bdf8'],
  aceite: ['Aceite', 920, '#fde047'],
  mercurio: ['Mercurio', 13600, '#94a3b8'],
};

export default {
  titulo: 'Presión y empuje',
  curso: '4.º',
  texto: 'Baja un cuerpo por un líquido y mide presión, peso y empuje.',
  simulador: true,
  cursos: {
    4: [
      'La presión es la fuerza repartida en una superficie: P = F/S. Se mide en pascales. En un líquido aumenta con la profundidad: P = d·g·h.',
      'Un cuerpo sumergido recibe un empuje hacia arriba igual al peso del líquido que desaloja. Es el principio de Arquímedes. Si el empuje supera al peso, flota.',
    ],
    mas4: [
      [
        'Al bucear',
        'Cada 10 metros de agua añaden cerca de 1 atmósfera. A 10 metros soportas el doble que en la superficie.',
      ],
      [
        'La prensa hidráulica',
        'La presión se transmite igual a todo el líquido, según el principio de Pascal. Así, el freno del coche multiplica la fuerza del pie.',
      ],
    ],
  },
  lab: {
    pestana: 'Las fuerzas',
    inicio: { q: 'agua', d: 2700, h: 0 },
    muestra: { h: 6 },
    titular: { id: 'q', nombre: 'Líquido', opciones: Object.entries(LIQ).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ['h', 'Profundidad', 0, 10, 0.5, 'm'],
      ['d', 'Densidad del cuerpo', 100, 12000, 50, 'kg/m³'],
    ],
    calcula(E) {
      const r = LIQ[E.q][1],
        P = E.d * 9.8 * 0.001,
        e = E.h ? r * 9.8 * 0.001 : 0;
      return { r, P, e, p: (r * 9.8 * E.h) / 1000, ap: P - e, flota: E.d < r };
    },
    etiqueta: s => `Cuerpo a ${numero(s.h, 1)} metros: presión de ${numero(s.p, 1)} kilopascales`,
    dibuja(s) {
      const y = 110 + s.h * 30,
        k = v => Math.min(130, 14 + 26 * Math.sqrt(v));
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(120, 140, 480, 320, LIQ[s.q][2], { op: 0.75 }) +
        serie(
          6,
          i =>
            segmento(600, 140 + i * 60, 616, 140 + i * 60, GRIS, 3) +
            texto(`${i * 2} m`, 624, 147 + i * 60, 19, GRIS, 'start'),
        ) +
        linea(
          [
            [120, 60],
            [120, 462],
            [600, 462],
            [600, 60],
          ],
          TINTA,
          6,
        ) +
        segmento(360, 0, 360, y - 26, GRIS, 3) +
        rect(330, y - 26, 60, 60, '#fca5a5', { trazo: TINTA }) +
        flecha(346, y + 4, 346, y + 4 + k(s.P), ROJO, 8) +
        texto('peso', 330, y + 56, 20, ROJO, 'end') +
        (s.e
          ? flecha(374, y + 4, 374, y + 4 - k(s.e), VERDE, 8) + texto('empuje', 400, y - 44, 20, VERDE, 'start')
          : '') +
        texto('Presión', 800, 90, 24) +
        texto(`${numero(s.p, 1)} kPa`, 800, 135, 38, AZUL) +
        texto('El hilo sujeta', 800, 230, 24) +
        texto(
          s.ap > 0 ? `${numero(s.ap, 1)} N` : 'nada: sube solo',
          800,
          272,
          s.ap > 0 ? 38 : 26,
          s.ap > 0 ? TINTA : VERDE,
        ) +
        texto(s.flota ? 'Si lo sueltas, flota' : 'Si lo sueltas, se hunde', 800, 370, 22)
      );
    },
    nota: 'El cuerpo es un cubo de 1 litro. La presión es la del líquido, sin contar la del aire.',
    panel: s => ({
      datos: [
        ['Presión', `${numero(s.p, 1)} kPa`],
        ['Peso', `${numero(s.P, 1)} N`],
        ['Empuje', `${numero(s.e, 1)} N`],
        ['Peso aparente', `${numero(Math.max(0, s.ap), 1)} N`],
      ],
      texto: 'El empuje no cambia con la profundidad. La presión, sí.',
    }),
    misiones: [
      [
        'Llega a una presión de 49 kPa en agua.',
        'P = d·g·h, con d = 1000 y g = 9,8.',
        '5 metros: media atmósfera, más o menos.',
        s => s.q === 'agua' && s.h === 5,
      ],
      [
        'Mete el cuerpo en agua, a 1 metro o más, y consigue que el hilo no sujete nada.',
        'Su densidad no puede pasar de la del agua.',
        'Con el mismo peso que empuje, un submarino se queda quieto a media agua.',
        s => s.q === 'agua' && s.h >= 1 && s.ap <= 0,
      ],
      [
        'Haz flotar un cuerpo de hierro, de unos 7.900 kg/m³.',
        'Hace falta un líquido muy denso.',
        'El hierro flota en mercurio, como el corcho en agua.',
        s => s.d === 7900 && s.flota,
      ],
      [
        'Encuentra un cuerpo que flote en agua, pero se hunda en aceite. Déjalo dentro del aceite.',
        'Su densidad está entre las dos.',
        'Entre 920 y 1.000 kg/m³. Así se separan los plásticos para reciclarlos: por si flotan o no.',
        s => s.q === 'aceite' && s.d > 920 && s.d < 1000 && s.h > 0,
      ],
    ],
  },
};
