import { TINTA, AZUL, ROJO, rect, circ, texto, serie, gira, segmento } from '../../../motor/trazos.js';

const DOCE = [
  'las doce',
  'la una',
  'las dos',
  'las tres',
  'las cuatro',
  'las cinco',
  'las seis',
  'las siete',
  'las ocho',
  'las nueve',
  'las diez',
  'las once',
];
const MIN = {
  0: 'en punto',
  5: 'y cinco',
  10: 'y diez',
  15: 'y cuarto',
  20: 'y veinte',
  25: 'y veinticinco',
  30: 'y media',
  35: 'menos veinticinco',
  40: 'menos veinte',
  45: 'menos cuarto',
  50: 'menos diez',
  55: 'menos cinco',
};
const HACES = [
  [0, 420, 'Hora de dormir'],
  [420, 510, 'Te levantas y desayunas'],
  [510, 540, 'Vas al colegio'],
  [540, 840, 'Estás en clase'],
  [840, 930, 'Comes'],
  [930, 1140, 'Juegas y haces la tarea'],
  [1140, 1230, 'Te bañas y cenas'],
  [1230, 1290, 'Lees un cuento en la cama'],
  [1290, 1441, 'Hora de dormir'],
];

export default {
  titulo: '¿Qué hora es?',
  curso: '1.º a 3.º',
  texto: 'Mueve las agujas y mira qué se hace a esa hora.',
  cursos: {
    1: [
      'La aguja corta dice la hora. La aguja larga dice los minutos.',
      'Cuando la larga está arriba, en el 12, es la hora en punto. Cuando está abajo, en el 6, es y media.',
    ],
    2: [
      'La aguja larga tarda una hora en dar la vuelta. Un cuarto de vuelta son 15 minutos: y cuarto.',
      'Cuando está en el 9, falta un cuarto de hora: se dice menos cuarto.',
    ],
    3: [
      'Entre número y número hay 5 minutos. La aguja corta también se mueve, muy despacio, hacia la hora siguiente.',
      'Un día tiene 24 horas. Por la tarde, los relojes digitales siguen contando: las 5 de la tarde son las 17:00.',
    ],
    mas3: [
      ['De 12 a 24', 'Para pasar una hora de la tarde al reloj digital, súmale 12. Las 8 de la tarde son las 20:00.'],
    ],
  },
  lab: {
    pestana: 'La hora',
    inicio: { m: 480 },
    mandos: [
      ['m', 'Hora del día', 0, 1435, 5, v => (v < 720 ? 'antes de mediodía' : 'después de mediodía')],
      {
        boton: 'Añadir 5 minutos',
        icono: 'pi pi-plus',
        hace: E => {
          E.m = (E.m + 5) % 1440;
        },
      },
      {
        boton: 'Añadir 1 hora',
        icono: 'pi pi-plus',
        hace: E => {
          E.m = (E.m + 60) % 1440;
        },
      },
    ],
    calcula({ m }) {
      const h = Math.floor(m / 60),
        q = m % 60;
      return {
        h,
        q,
        dice12: `${DOCE[(h + (q > 30 ? 1 : 0)) % 12]} ${MIN[q]}`,
        digital: `${h}:${String(q).padStart(2, '0')}`,
        hace: HACES.find(([a, b]) => m >= a && m < b)[2],
        noche: m < 420 || m >= 1200,
      };
    },
    etiqueta: s => `Reloj en ${s.dice12}`,
    dibuja: s =>
      rect(0, 0, 960, 480, s.noche ? '#1e3a5f' : '#bae6fd') +
      (s.noche ? circ(770, 110, 48, '#fef9c3') + circ(792, 98, 44, '#1e3a5f') : circ(770, 110, 52, '#facc15')) +
      rect(0, 420, 960, 60, s.noche ? '#14532d' : '#86efac') +
      circ(330, 235, 205, '#fff', { trazo: TINTA, g: 8 }) +
      serie(60, i => gira(i * 6, 330, 235, segmento(330, 40, 330, i % 5 ? 48 : 58, TINTA, i % 5 ? 2 : 5))) +
      serie(12, i =>
        texto(i + 1, 330 + 150 * Math.sin(((i + 1) * Math.PI) / 6), 246 - 150 * Math.cos(((i + 1) * Math.PI) / 6), 30),
      ) +
      gira((s.m % 720) / 2, 330, 235, segmento(330, 235, 330, 140, AZUL, 14)) +
      gira(s.q * 6, 330, 235, segmento(330, 235, 330, 78, ROJO, 8)) +
      circ(330, 235, 12, TINTA) +
      rect(630, 210, 280, 100, TINTA, { r: 6 }) +
      texto(s.digital, 770, 281, 58, '#86efac') +
      texto(s.hace, 770, 360, 22, s.noche ? '#fff' : TINTA),
    nota: 'La aguja azul es la de las horas y la roja, la de los minutos.',
    panel: s => ({
      lema: `Son ${s.dice12.replace(/^la una/, 'la una')}`.replace('Son la una', 'Es la una'),
      texto: `${s.hace}.`,
      datos: [
        ['Reloj digital', s.digital],
        ['Minutos que han pasado', s.q],
      ],
    }),
    misiones: [
      [
        'Pon las tres en punto de la tarde.',
        'Mira que el Sol esté fuera y la aguja larga, en el 12.',
        'Las tres de la tarde son las 15:00.',
        s => s.m === 900,
      ],
      [
        'Pon las siete y media de la mañana.',
        'La aguja larga tiene que mirar abajo.',
        'A y media, la aguja corta está entre el 7 y el 8.',
        s => s.m === 450,
      ],
      [
        'Pon las nueve menos cuarto de la mañana.',
        'Todavía no han dado las nueve.',
        'Son las 8:45: falta un cuarto de hora para las nueve.',
        s => s.m === 525,
      ],
      [
        'Pon la hora en la que el reloj digital marca 21:10.',
        'Resta 12 a las horas para saber qué marca el reloj de agujas.',
        '21 menos 12 son 9: las nueve y diez de la noche.',
        s => s.m === 1270,
      ],
    ],
  },
};
