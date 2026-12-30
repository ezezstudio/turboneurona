import {
  TINTA,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  poli,
  linea,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const SOL = { inv: ['Invierno', 26, 4], ver: ['Verano', 73, 27] },
  AIS = [
    ['Sin aislar', 2.4],
    ['4 cm', 0.65],
    ['12 cm', 0.27],
    ['20 cm', 0.17],
  ],
  OR = { S: [1, 0.45], E: [0.35, 1], O: [0.35, 1.15], N: [0.12, 0.3] };

export default {
  titulo: 'La casa bioclimática',
  curso: '4.º',
  texto: 'Orienta ventanas, aleros y aislamiento para gastar menos.',
  simulador: true,
  cursos: {
    4: [
      'Una casa bioclimática aprovecha el Sol y el aire para gastar poca energía. En España, las ventanas grandes van al sur: en invierno el Sol está bajo y entra; en verano está alto y un alero lo tapa.',
      'El aislamiento frena el paso del calor en los dos sentidos: ayuda en invierno y en verano.',
    ],
    mas4: [
      [
        'Oeste, la peor orientación',
        'El sol de tarde entra casi horizontal cuando más calor hace. Ningún alero lo para: hacen falta persianas o árboles.',
      ],
      [
        'Árboles de hoja caduca',
        'Dan sombra en verano y dejan pasar el sol en invierno. Son un alero que se quita solo.',
      ],
      ['Inercia térmica', 'Los muros gruesos guardan el calor del día y lo sueltan de noche.'],
    ],
  },
  lab: {
    pestana: 'La casa',
    inicio: { e: 'inv', o: 'O', v: 8, al: 0, a: 0, n: 0 },
    muestra: { o: 'S', al: 1, a: 2, e: 'ver' },
    titular: {
      id: 'e',
      nombre: 'Estación',
      opciones: [
        ['inv', 'Invierno'],
        ['ver', 'Verano'],
      ],
    },
    mandos: [
      {
        id: 'o',
        nombre: 'Las ventanas miran al',
        opciones: [
          ['S', 'Sur'],
          ['E', 'Este'],
          ['O', 'Oeste'],
          ['N', 'Norte'],
        ],
      },
      ['v', 'Superficie de ventanas', 2, 24, 2, 'm²'],
      ['al', 'Alero', 0, 2, 0.25, 'm'],
      ['a', 'Aislamiento', 0, 3, 1, v => AIS[v][0]],
    ],
    calcula(E) {
      const U = AIS[E.a][1],
        cal = est => {
          const [, h] = SOL[est],
            q = est === 'inv' ? 0 : 1,
            som = E.o === 'S' ? Math.min(1, (E.al * Math.tan((h * Math.PI) / 180)) / 1.8) : E.al * 0.08,
            ent = 3.2 * OR[E.o][q] * E.v * (1 - som) * 0.6,
            dT = est === 'inv' ? 15 : 5,
            per = ((U * (220 - E.v) + 1.8 * E.v + 40) * dT * 24) / 1000;
          return est === 'inv'
            ? { som, ent, per, g: Math.max(0, per - ent - 8) }
            : { som, ent, per, g: (per + ent + 8) / 2.5 };
        };
      const i = cal('inv'),
        v = cal('ver'),
        y = i.g * 120 + v.g * 90;
      return {
        i,
        vr: v,
        c: E.e === 'inv' ? i : v,
        y,
        let: y < 1500 ? 'A' : y < 2600 ? 'B' : y < 4500 ? 'C' : y < 8000 ? 'D' : y < 14000 ? 'E' : 'F',
      };
    },
    etiqueta: s =>
      `Casa con ventanas al ${{ S: 'sur', E: 'este', O: 'oeste', N: 'norte' }[s.o]} que gasta ${numero(s.y, 0)} kilovatios hora al año`,
    dibuja(s) {
      const h = s.o === 'S' ? SOL[s.e][1] : 22,
        r = (h * Math.PI) / 180,
        x = 330,
        y = 180,
        H = 210,
        al = s.al * 60,
        hv = Math.min(170, 50 + s.v * 5),
        yv = y + 24,
        dir = [Math.cos(r), Math.sin(r)],
        rayos =
          s.o === 'N'
            ? ''
            : serie(5, i => {
                const ty = yv + ((i + 0.5) * hv) / 5,
                  dy = Math.tan(r) * al,
                  tapa = ty - dy < y;
                const fin = tapa
                    ? [x - al * 0.5, y - 6]
                    : [
                        x + 130 * Math.min(1, (1 / dir[1]) * 0.5),
                        ty + 130 * Math.min(1, (1 / dir[1]) * 0.5) * Math.tan(r),
                      ],
                  L = 250,
                  ini = [fin[0] - L * dir[0] * 1.2, fin[1] - L * dir[1] * 1.2];
                return tapa
                  ? segmento(
                      x - al * (0.2 + i * 0.15) - 150 * dir[0],
                      y - 8 - 150 * dir[1],
                      x - al * (0.2 + i * 0.15),
                      y - 8,
                      '#f59e0b',
                      4,
                    )
                  : linea([ini, [Math.min(fin[0], x + 260), Math.min(y + H - 4, fin[1])]], '#f59e0b', 4, { op: 0.75 });
              });
      return (
        rect(0, 0, 960, 480, s.e === 'inv' ? '#e0f2fe' : '#fef3c7') +
        rect(0, y + H, 960, 100, s.e === 'inv' ? '#e2e8f0' : '#a3e635') +
        rect(x, y, 330, H, '#fff7ed') +
        rect(x, y, 330, H, s.e === 'inv' ? '#fdba74' : '#fca5a5', { op: Math.min(0.55, s.c.ent / 60) }) +
        rayos +
        rect(x + 318, y, 14 + s.a * 9, H, '#92400e') +
        rect(x - 14 - s.a * 9 + 12, y, 14 + s.a * 9, H, '#92400e') +
        rect(x - 16 - s.a * 9 + 12, yv, 18 + s.a * 9, hv, '#bae6fd', { trazo: AZUL }) +
        rect(x - al, y - 14, 350 + al, 16, '#b45309') +
        poli(
          [
            [x - 4, y - 14],
            [x + 165, y - 100],
            [x + 350, y - 14],
          ],
          '#b91c1c',
          { trazo: TINTA },
        ) +
        circ(
          s.o === 'N' ? 890 : Math.max(50, x - 260 * dir[0]),
          s.o === 'N' ? 60 : Math.max(46, y + 40 - 330 * dir[1]),
          34,
          '#fde047',
          { trazo: '#f59e0b' },
        ) +
        texto({ S: 'sur', E: 'este', O: 'oeste', N: 'norte' }[s.o], 90, 440, 26) +
        texto(`Consumo: ${s.let}`, 830, 200, 34, s.let < 'C' ? VERDE : s.let < 'E' ? NARANJA : ROJO) +
        texto(`${numero(s.y, 0)} kWh al año`, 830, 236, 21) +
        texto(s.e === 'inv' ? 'fuera, 5 °C' : 'fuera, 30 °C', 830, 440, 22)
      );
    },
    nota: 'Casa de unos 90 m² en el centro de España. Las cuentas son aproximadas y las letras no son las del certificado oficial. Al este y al oeste, el Sol se dibuja bajo, como entra a primera o a última hora.',
    dice: s =>
      s.e === 'inv'
        ? s.i.g < 5
          ? 'El Sol calienta casi toda la casa.'
          : 'Se escapa más calor del que entra.'
        : s.vr.som > 0.8 && s.o === 'S'
          ? 'El alero tapa casi todo el sol de verano.'
          : 'Entra mucho sol: hará falta aire acondicionado.',
    panel: s => ({
      cifra: ['Energía al año', `${numero(s.y, 0)} kWh`],
      datos: [
        ['Sol que entra hoy', `${numero(s.c.ent, 1)} kWh`],
        [s.e === 'inv' ? 'Calor que se escapa' : 'Calor que entra por los muros', `${numero(s.c.per, 1)} kWh`],
        [s.e === 'inv' ? 'Calefacción' : 'Refrigeración', `${numero(s.c.g, 1)} kWh`],
      ],
    }),
    misiones: [
      [
        'En invierno, haz que entren más de 20 kWh de sol.',
        '¿Hacia dónde mira el Sol del mediodía en España?',
        'Al sur, con el Sol bajo, entra hasta el fondo.',
        s => s.e === 'inv' && s.i.ent > 20,
      ],
      [
        'En verano, con 10 m² o más de ventanas al sur, tapa más del 80 % del sol.',
        'Alarga el alero.',
        'Con el Sol alto basta un alero corto.',
        s => s.e === 'ver' && s.o === 'S' && s.v >= 10 && s.vr.som > 0.8,
      ],
      [
        'Consigue una casa que gaste menos de 4.500 kWh al año.',
        'Empieza por el aislamiento: es lo que más pesa.',
        'Primero, que no se escape. Después, aprovechar el Sol.',
        s => s.y < 4500,
      ],
      [
        'Consigue la letra A o la B.',
        'Sur, buen aislamiento, un alero que no tape demasiado y ventanas en su medida.',
        'Es el equilibrio que busca una arquitecta.',
        s => s.let < 'C',
      ],
    ],
  },
};
