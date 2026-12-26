import { lamina } from '../../../motor/dibujo.js';
import { AZUL, GRIS, ROJO, TINTA, circ, gira, rect, segmento, serie, texto } from '../../../motor/trazos.js';

const NUMEROS = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
const MINUTOS = { 5: 'five', 10: 'ten', 15: 'quarter', 20: 'twenty', 25: 'twenty-five', 30: 'half' };
/* De qué hora a qué hora, qué se hace y en español */
const DIA = [
  [0, 7, "I'm asleep.", 'Duermo.'],
  [7, 8, 'I get up and have breakfast.', 'Me levanto y desayuno.'],
  [8, 9, 'I go to school.', 'Voy al colegio.'],
  [9, 14, "I'm at school.", 'Estoy en el colegio.'],
  [14, 16, 'I have lunch.', 'Como.'],
  [16, 18, 'I do my homework.', 'Hago los deberes.'],
  [18, 20, 'I play with my friends.', 'Juego con mis amigos.'],
  [20, 22, 'I have dinner and read.', 'Ceno y leo.'],
  [22, 24, "I'm in bed.", 'Estoy en la cama.'],
];
function frase(h, m) {
  if (!m) return `It's ${NUMEROS[h % 12]} o'clock.`;
  return m <= 30
    ? `It's ${MINUTOS[m]} past ${NUMEROS[h % 12]}.`
    : `It's ${MINUTOS[60 - m]} to ${NUMEROS[(h + 1) % 12]}.`;
}

export default {
  titulo: 'What time is it?',
  curso: '3.º y 4.º',
  texto: 'Mueve las agujas y aprende a decir la hora en inglés.',
  cursos: {
    3: [
      "Para preguntar la hora: What time is it? Se contesta con «It's» y la hora. En punto se dice «o'clock»: It's three o'clock.",
      'En inglés se dicen antes los minutos y después la hora: «ten past three» son las tres y diez.',
    ],
    4: [
      'Media vuelta es «half past» y un cuarto es «quarter»: half past three, las tres y media; quarter past three, las tres y cuarto.',
      'Cuando la aguja larga pasa del 6 se cuenta lo que falta para la hora siguiente, con «to»: twenty to four, las cuatro menos veinte.',
    ],
    mas3: [['Past y to', '«Past» es que ya ha pasado la hora. «To» es que falta para llegar a la siguiente.']],
    mas4: [
      [
        'a.m. y p.m.',
        'Desde medianoche hasta mediodía se escribe a.m.; desde mediodía hasta medianoche, p.m. Las 7 p.m. son las 19:00.',
      ],
      ['At', "Para decir a qué hora se hace algo se usa «at»: I get up at seven o'clock."],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.circulo(80, 45, 36, '#fff', { trazo: AZUL, g: 5 });
    for (let i = 0; i < 12; i++)
      d.circulo(80 + 29 * Math.sin((i * Math.PI) / 6), 45 - 29 * Math.cos((i * Math.PI) / 6), 1.8, GRIS);
    d.segmento(80, 45, 80, 70, TINTA, 3.5);
    d.segmento(80, 45, 94, 55, ROJO, 5);
  }),
  lab: {
    pestana: 'The time',
    inicio: { h: 10, m: 0 },
    mandos: [
      ['h', 'Hour', 0, 23, 1, v => `${v}:00`],
      ['m', 'Minutes', 0, 55, 5, v => `${v} min`],
    ],
    calcula: ({ h, m }) => ({
      frase: frase(h, m),
      digital: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
      hace: DIA.find(d => h >= d[0] && h < d[1]),
    }),
    etiqueta: s => `Un reloj que marca las ${s.digital}`,
    dibuja({ h, m, digital, hace }) {
      const noche = h < 7 || h >= 21;
      return (
        rect(0, 0, 960, 480, noche ? '#c7d2fe' : '#e0f2fe') +
        circ(300, 240, 214, '#fff', { trazo: AZUL, g: 14 }) +
        serie(12, i => {
          const a = (i * Math.PI) / 6;
          return texto(i || 12, 300 + 172 * Math.sin(a), 252 - 172 * Math.cos(a), 34);
        }) +
        gira(((h % 12) + m / 60) * 30, 300, 240, segmento(300, 262, 300, 142, ROJO, 14)) +
        gira(m * 6, 300, 240, segmento(300, 262, 300, 88, TINTA, 8)) +
        circ(300, 240, 14, TINTA) +
        rect(610, 70, 260, 110, TINTA, { r: 10 }) +
        texto(digital, 740, 148, 64, '#bbf7d0') +
        texto(h < 12 ? 'a.m.' : 'p.m.', 740, 222, 26, GRIS) +
        rect(570, 262, 340, 140, '#fff', { r: 10, trazo: '#94a3b8' }) +
        texto(
          h < 12 ? 'In the morning' : h < 18 ? 'In the afternoon' : h < 21 ? 'In the evening' : 'At night',
          740,
          312,
          24,
          AZUL,
        ) +
        texto(hace[2], 740, 360, 21)
      );
    },
    nota: 'La aguja roja es la hora. La negra, los minutos.',
    dice: s => s.frase,
    oye: s => s.frase,
    panel: s => ({
      lema: s.frase,
      texto: s.hace[3],
      datos: [
        ['Hasta y media', 'minutos + past + hora'],
        ['Después de y media', 'minutos + to + hora siguiente'],
        ['Un cuarto', 'quarter'],
        ['Media', 'half'],
      ],
    }),
    misiones: [
      [
        "Pon el reloj a las «three o'clock» de la tarde.",
        '«Three» es tres. Por la tarde, el reloj digital dice 15.',
        "It's three o'clock.",
        s => s.h === 15 && !s.m,
      ],
      [
        'School starts at «quarter past nine». Ponlo en hora.',
        '«Past» quiere decir que ya ha pasado.',
        'Quarter past nine: las nueve y cuarto.',
        s => s.h === 9 && s.m === 15,
      ],
      [
        'Dinner is at «half past eight» in the evening.',
        'Es por la tarde: la hora pasa de 12.',
        'Half past eight: las ocho y media.',
        s => s.h === 20 && s.m === 30,
      ],
      [
        'Pon «ten to seven» in the morning.',
        'Faltan diez minutos para las siete: todavía no son las siete.',
        'Con «to» se dice la hora que viene.',
        s => s.h === 6 && s.m === 50,
      ],
      [
        'Pon «twenty-five to six» de la tarde.',
        'Cuenta 25 minutos hacia atrás desde las seis.',
        "It's twenty-five to six: las seis menos veinticinco.",
        s => s.h === 17 && s.m === 35,
      ],
    ],
  },
};
