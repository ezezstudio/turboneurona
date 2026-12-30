import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  rect,
  circ,
  elipse,
  camino,
  texto,
  flecha,
  serie,
  gira,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const PESO = 60;

export default {
  titulo: '¿Por qué vuela un avión?',
  curso: '6.º',
  texto: 'Inclina el ala y dale velocidad hasta despegar.',
  simulador: true,
  cursos: {
    6: [
      'Un avión se sostiene en el aire porque sus alas empujan el aire hacia abajo, y el aire las empuja hacia arriba. Esa fuerza se llama sustentación.',
      'Crece con la velocidad y con la inclinación del ala. Si el ala se inclina demasiado, el aire deja de seguirla y la sustentación cae de golpe: el avión entra en pérdida.',
    ],
    mas6: [
      [
        'Cuatro fuerzas',
        'La sustentación tira hacia arriba y el peso, hacia abajo. El motor empuja hacia delante y el aire frena.',
      ],
      [
        'El doble de velocidad',
        'Con el doble de velocidad, la sustentación es cuatro veces mayor. Por eso los aviones necesitan una pista larga.',
      ],
    ],
  },
  lab: {
    pestana: 'Las fuerzas',
    inicio: { v: 100, a: 3 },
    muestra: { v: 260, a: 8 },
    mandos: [
      ['v', 'Velocidad', 0, 300, 10, 'km/h'],
      ['a', 'Inclinación del ala', 0, 24, 1, '°'],
    ],
    calcula({ v, a }) {
      const c = a <= 15 ? 0.25 + a * 0.095 : Math.max(0.45, 1.675 - (a - 15) * 0.3),
        l = c * (v / 100) ** 2 * 11;
      return { l, pierde: a > 15, vuela: l >= PESO };
    },
    etiqueta: s => `Avión a ${s.v} kilómetros por hora que ${s.vuela ? 'vuela' : 'no se levanta'}`,
    dibuja({ v, a, l, pierde, vuela }) {
      const y = vuela ? 210 : 320,
        x = 480,
        u = 1.4;
      return (
        rect(0, 0, 960, 480, '#bae6fd') +
        rect(0, 380, 960, 100, '#94a3b8') +
        serie(8, i => rect(i * 130 + 20, 424, 70, 10, '#fff')) +
        serie(5, i => {
          const q = y - 60 + i * 30,
            w = pierde ? `q40 ${i * 6 - 30} 80 0t80 ${i * 14 - 30}` : `q90 -10 180 ${a * 2}`;
          return v ? camino(`M${x - 330} ${q}H${x - 150}M${x + 170} ${q}${w}`, 'none', { trazo: '#fff', g: 4 }) : '';
        }) +
        gira(
          vuela ? -a / 2 : 0,
          x,
          y,
          camino(
            `M${x - 150} ${y}Q${x - 140} ${y - 34} ${x - 80} ${y - 34}H${x + 110}L${x + 160} ${y - 90}H${x + 180}L${x + 170} ${y - 14}Q${x + 60} ${y + 26} ${x - 100} ${y + 22}Q${x - 146} ${y + 20} ${x - 150} ${y}Z`,
            '#fff',
            { trazo: GRIS, g: 3 },
          ) +
            serie(6, i => circ(x - 80 + i * 32, y - 12, 7, AZUL)) +
            gira(a, x, y + 8, elipse(x + 10, y + 10, 78, 9, '#64748b', { trazo: TINTA, g: 2 })),
        ) +
        (vuela ? '' : circ(x - 90, 358, 16, TINTA) + circ(x + 70, 358, 16, TINTA)) +
        flecha(x + 10, y - 20, x + 10, y - 20 - Math.min(150, l * u), VERDE, 9) +
        flecha(x + 10, y + 36, x + 10, y + 36 + PESO * u, ROJO, 9) +
        texto('sustentación', x + 30, y - 24 - Math.min(150, l * u) / 2, 22, VERDE, 'start') +
        texto('peso', x + 30, y + 90, 22, ROJO, 'start')
      );
    },
    nota: 'Los números son aproximados, para un avión pequeño. Las flechas comparan las dos fuerzas.',
    dice: s =>
      s.pierde
        ? 'El aire se separa del ala: el avión entra en pérdida.'
        : s.vuela
          ? 'La sustentación gana al peso. ¡Vuela!'
          : 'El peso gana. El avión sigue en la pista.',
    panel: s => ({
      lema: s.vuela ? 'En el aire' : 'En tierra',
      datos: [
        ['Sustentación', numero(s.l)],
        ['Peso', String(PESO)],
        ['Velocidad', `${s.v} km/h`],
        ['Ala', `${s.a}°`],
      ],
      texto: s.vuela ? 'La flecha verde es más larga que la roja.' : 'La flecha verde es más corta que la roja.',
    }),
    misiones: [
      [
        'Haz despegar el avión.',
        'Sube la velocidad y mira la flecha verde.',
        'Cuando la sustentación supera al peso, el avión sube.',
        s => s.vuela && !s.pierde,
      ],
      [
        'Despega a 200 km/h o menos.',
        'Inclina más el ala, sin pasarte.',
        'Más inclinación da más sustentación, hasta un límite.',
        s => s.vuela && s.v <= 200,
      ],
      [
        'Vuela con el ala a 5° o menos.',
        'Entonces hace falta más velocidad.',
        'En vuelo de crucero, los aviones van rápido y con el ala casi plana.',
        s => s.vuela && s.a <= 5,
      ],
      [
        'Haz que el avión entre en pérdida a más de 200 km/h y deje de sostenerse.',
        'Inclina el ala más y más.',
        'Por eso los pilotos vigilan el ángulo del ala, sobre todo cuando van despacio.',
        s => s.pierde && s.v > 200 && !s.vuela,
      ],
    ],
  },
};
