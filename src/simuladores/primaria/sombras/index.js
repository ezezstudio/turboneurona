import { rect, circ, elipse, poli, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const G = Math.PI / 180;

export default {
  titulo: 'Luces y sombras',
  curso: '1.º a 3.º',
  texto: 'Mueve el Sol y mira cómo crece y encoge la sombra.',
  simulador: true,
  cursos: {
    1: ['Cuando algo tapa la luz, detrás sale una sombra. La sombra siempre está en el lado contrario al Sol.'],
    2: ['Por la mañana y por la tarde, el Sol está bajo y las sombras son largas. A mediodía está alto y son cortas.'],
    3: [
      'La luz va en línea recta. Por eso, si algo la para, detrás queda una zona sin luz.',
      'El Sol parece moverse por el cielo, pero es la Tierra la que gira. Un reloj de sol usa la sombra para dar la hora.',
    ],
    mas3: [
      [
        'Opaco, translúcido y transparente',
        'Una pared es opaca: no deja pasar la luz. El papel vegetal es translúcido: deja pasar un poco. Un vidrio limpio es transparente.',
      ],
    ],
  },
  lab: {
    pestana: 'La sombra',
    inicio: { h: 9, cosa: 'arbol' },
    titular: {
      id: 'cosa',
      nombre: 'Qué hay en el campo',
      opciones: [
        ['arbol', 'Árbol'],
        ['nina', 'Niña'],
      ],
    },
    mandos: [['h', 'Hora', 7, 19, 0.5, v => `las ${Math.floor(v)}${v % 1 ? ':30' : ':00'}`]],
    calcula(E) {
      const a = 12 + (1 - Math.abs(E.h - 13) / 6) * 58,
        alto = E.cosa === 'arbol' ? 6 : 1.4;
      return { a, alto, largo: alto / Math.tan(a * G), lado: E.h < 13 ? 'derecha' : E.h > 13 ? 'izquierda' : '' };
    },
    etiqueta: s =>
      `Una ${s.cosa === 'arbol' ? 'planta grande' : 'niña'} con el Sol a la ${s.h <= 13 ? 'izquierda' : 'derecha'} y una sombra de ${numero(s.largo, 1)} metros`,
    dibuja({ h, a, alto, largo, cosa }) {
      const t = (h - 7) / 12,
        sx = 90 + 780 * t,
        sy = 300 - 250 * Math.sin(Math.PI * (0.08 + 0.84 * t)),
        k = cosa === 'arbol' ? 25 : 90,
        H = alto * k,
        d = h <= 13 ? 1 : -1,
        L = Math.min(440, largo * k),
        cielo = a < 25 ? '#fed7aa' : '#bae6fd';
      const base = 390,
        s = h === 13 ? 0 : d;
      return (
        rect(0, 0, 960, 480, cielo) +
        rect(0, 350, 960, 130, '#a3e635') +
        segmento(sx, sy, 480 + d * L, base + 4, '#fde047', 3, { guion: true }) +
        circ(sx, sy, 38, '#facc15') +
        poli(
          [
            [480 - 12, base - 6],
            [480 + d * L * 0.9, base - (cosa === 'arbol' ? 24 : 12)],
            [480 + d * L, base + 4],
            [480 + d * L * 0.9, base + (cosa === 'arbol' ? 34 : 18)],
            [480 - 12, base + 8],
          ],
          '#3f6212',
          { op: 0.75 },
        ) +
        (s ? '' : elipse(480, base + 6, 70, 14, '#3f6212', { op: 0.6 })) +
        (cosa === 'arbol'
          ? rect(470, base - H + 60, 20, H - 60, '#78350f') +
            circ(480, base - H + 50, 50, '#15803d') +
            circ(446, base - H + 74, 34, '#15803d') +
            circ(514, base - H + 74, 34, '#15803d')
          : circ(480, base - H + 16, 16, '#fcd9bd') +
            rect(464, base - H + 32, 32, 52, '#dc2626', { r: 6 }) +
            segmento(472, base - H + 84, 472, base, '#1e3a8a', 9) +
            segmento(488, base - H + 84, 488, base, '#1e3a8a', 9)) +
        texto(`Sombra: ${numero(largo, 1)} m`, 480, 456, 24)
      );
    },
    nota: 'La sombra larga se corta para que quepa en el dibujo. El recorrido del Sol es el de un día de primavera, simplificado.',
    panel: s => ({
      cifra: ['La sombra mide', `${numero(s.largo, 1)} m`],
      texto: s.lado
        ? `El Sol está en un lado y la sombra, en el otro: a la ${s.lado}.`
        : 'El Sol está en lo más alto. Es la sombra más corta del día.',
      datos: [
        ['Hora', `${Math.floor(s.h)}${s.h % 1 ? ':30' : ':00'}`],
        ['Altura real', `${numero(s.alto, 1)} m`],
      ],
    }),
    misiones: [
      [
        'Haz que la sombra sea lo más corta posible.',
        'Busca la hora en que el Sol está más alto.',
        'A mediodía el Sol cae casi desde arriba.',
        s => s.h === 13,
      ],
      [
        'Pon la sombra a la izquierda del árbol.',
        'La sombra va al lado contrario del Sol.',
        'Por la tarde, el Sol y la sombra cambian de lado.',
        s => s.cosa === 'arbol' && s.h > 13,
      ],
      [
        'Haz que la sombra de la niña mida más de 5 metros.',
        'Busca un Sol muy bajo.',
        'Al salir y al ponerse el Sol, hasta una niña hace una sombra de gigante.',
        s => s.cosa === 'nina' && s.largo > 5,
      ],
      [
        'Consigue que la sombra del árbol mida casi lo mismo que el árbol, 6 metros.',
        'Prueba a media mañana o a media tarde.',
        'Pasa cuando los rayos llegan justo a media altura entre el suelo y lo más alto.',
        s => s.cosa === 'arbol' && Math.abs(s.largo - 6) < 0.8,
      ],
    ],
  },
};
