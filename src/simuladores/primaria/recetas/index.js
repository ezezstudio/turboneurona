import { GRIS, ROJO, rect, elipse, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';
import { plural } from '../../../motor/usos.js';

const I = [
  ['Harina', 60, 'g', '#fde68a', 800],
  ['Leche', 125, 'ml', '#e0f2fe', 1600],
  ['Huevos', 0.5, '', '#fdba74', 8],
  ['Azúcar', 10, 'g', '#fbcfe8', 160],
];

export default {
  titulo: 'Recetas a medida',
  curso: '5.º y 6.º',
  texto: 'Cambia el número de invitados y ajusta los ingredientes.',
  cursos: {
    5: [
      'Una receta para 4 se puede hacer para 8: el doble de personas, el doble de todo.',
      'Para otros números, calcula primero lo que toca a una persona y luego multiplica.',
    ],
    6: [
      'Las cantidades de la receta son directamente proporcionales a las personas: si divides cada ingrediente entre las personas, siempre sale lo mismo.',
      'Ese número se llama razón. En las tortitas, la harina tiene una razón de 60 gramos por persona.',
    ],
    mas6: [
      ['Regla de tres', 'Si 4 personas necesitan 240 g, para 7 haces 240 × 7 : 4 = 420 g.'],
      ['No todo es proporcional', 'El tiempo en la sartén no se dobla aunque haya el doble de gente.'],
    ],
  },
  lab: {
    pestana: 'La receta',
    inicio: { p: 4, base: 4 },
    mandos: [['p', 'Personas', 1, 12, 1, v => plural(v, 'persona', 'personas')]],
    calcula: ({ p }) => ({ harina: 60 * p, leche: 125 * p, huevos: p / 2, azucar: 10 * p }),
    etiqueta: s => `Ingredientes para ${s.p} personas`,
    dibuja: ({ p }) =>
      rect(0, 0, 960, 480, '#fff7ed') +
      serie(
        p,
        i =>
          elipse(70 + i * 70, 66, 26, 11, '#e2e8f0', { trazo: GRIS, g: 2 }) + elipse(70 + i * 70, 58, 17, 7, '#d97706'),
      ) +
      I.map(([n, k, u, c, M], i) => {
        const x = 60 + i * 225,
          h = (300 * k * p) / M;
        return (
          rect(x, 120, 150, 300, '#fff', { trazo: GRIS, g: 4 }) +
          rect(x + 2, 420 - h, 146, h - 2, c) +
          segmento(x - 12, 420 - (1200 * k) / M, x + 162, 420 - (1200 * k) / M, ROJO, 3, { guion: true }) +
          texto(`${numero(k * p, 1)} ${u}`, x + 75, 410 - h < 150 ? 160 : 408 - h, 24) +
          texto(n, x + 75, 456, 24)
        );
      }).join(''),
    nota: 'La raya roja marca la receta original, para 4 personas.',
    panel: s => ({
      cifra: ['Frente a la receta original', `× ${numero(s.p / 4, 2)}`],
      datos: I.map(([n, k, u]) => [n, `${numero(k * s.p, 1)} ${u}`]),
      texto: 'A cada persona le tocan 60 g de harina, 125 ml de leche, medio huevo y 10 g de azúcar.',
    }),
    misiones: [
      [
        'Prepara el doble de la receta original.',
        'La original es para 4.',
        'Para 8 personas se dobla cada ingrediente.',
        s => s.p === 8,
      ],
      [
        'Haz la receta justa para gastar 180 g de harina.',
        'Cada persona gasta 60 g.',
        '180 : 60 = 3 personas.',
        s => s.harina === 180,
      ],
      [
        'Tienes una docena de huevos y quieres usar la mitad. ¿Para cuántas personas?',
        'La mitad de 12 son 6. Cada huevo da para dos personas.',
        'Seis huevos son para 12 personas.',
        s => s.huevos === 6,
      ],
      [
        'Con un litro y cuarto de leche, prepara todo lo que puedas.',
        'Un litro y cuarto son 1.250 ml.',
        '1.250 : 125 = 10 personas, y gastas 600 g de harina.',
        s => s.leche === 1250,
      ],
    ],
  },
};
