import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import {
  AZUL,
  GRIS,
  ROJO,
  TINTA,
  VERDE,
  camino,
  circ,
  linea,
  rect,
  rotulo,
  segmento,
  serie,
  texto,
} from '../../../motor/trazos.js';

const DIAS = 14,
  PASO = 0.05,
  ENFERMO = 30000;
const DOSIS = { p: 200, m: 3000 };
/* Microbios y anticuerpos de cada día. Los fagocitos tienen un límite; los anticuerpos tardan en llegar */
function infeccion({ herida, dosis, vacuna, tipo, pastilla }) {
  let m = herida === 's' ? DOSIS[dosis] : 0,
    t = 0;
  const llegan = vacuna === 's' ? 2.2 : 8,
    dias = [];
  for (let i = 0; i <= DIAS / PASO; i++) {
    const anti = herida === 'n' ? 0 : 1 / (1 + Math.exp(-(t - llegan) * 2));
    if (i % 5 === 0) dias.push([t, m, anti]);
    const crece = 1.7 * m * (1 - m / 120000),
      comen = (2400 * m) / (m + 600),
      frena = anti * 4.5 * m + (pastilla === 's' && tipo === 'b' && t >= 3 ? 4 * m : 0);
    m = Math.max(0, m + (crece - comen - frena) * PASO);
    if (m < 1) m = 0;
    t += PASO;
  }
  return dias;
}
const azar = i => {
  const x = Math.sin(i * 91.7 + 13.1) * 9301.7;
  return x - Math.floor(x);
};
const microbio = (tipo, x, y) =>
  tipo === 'b'
    ? `<g transform="translate(${x} ${y}) rotate(${Math.round(x * 7) % 180})">${rect(-13, -7, 26, 14, '#65a30d', { r: 7, trazo: '#365314', g: 2 })}</g>`
    : serie(6, i => segmento(x, y, x + 13 * Math.cos(i * 1.047), y + 13 * Math.sin(i * 1.047), '#7e22ce', 3)) +
      circ(x, y, 8, '#c084fc', { trazo: '#7e22ce', g: 2 });
const anticuerpo = (x, y) =>
  camino(`M${x} ${y + 11}V${y}L${x - 8} ${y - 10}M${x} ${y}L${x + 8} ${y - 10}`, 'none', { trazo: AZUL, g: 4 });

export default {
  titulo: 'Las defensas del cuerpo',
  curso: '3.º',
  texto: 'Sigue una infección día a día y mira qué hacen la piel, los fagocitos y los anticuerpos.',
  simulador: true,
  cursos: {
    3: [
      'La primera barrera impide entrar: la piel, el moco, las lágrimas y el ácido del estómago.',
      'Si algo entra, actúa la segunda: la inflamación atrae a los fagocitos, glóbulos blancos que se comen a cualquier intruso. Es rápida y no distingue.',
      'La tercera es específica. Los linfocitos fabrican anticuerpos, que se pegan a un solo tipo de microbio. La primera vez tardan unos días. Después queda memoria, y la siguiente vez llegan mucho antes.',
      'Una vacuna enseña a las defensas cómo es el microbio, sin pasar la enfermedad. Los antibióticos matan bacterias; a los virus no les hacen nada.',
    ],
    mas3: [
      [
        'La fiebre',
        'Es una defensa, no la enfermedad: con más temperatura, muchos microbios crecen peor. Si es muy alta o dura días, hay que consultar.',
      ],
      [
        'Resistencia',
        'Tomar antibióticos sin receta, o dejarlos a medias, favorece a las bacterias que resisten. Es un problema de salud mundial.',
      ],
      [
        'Cuando fallan',
        'En una alergia, las defensas atacan algo inofensivo, como el polen. En una enfermedad autoinmune, atacan al propio cuerpo.',
      ],
      [
        'El modelo',
        'Los números son inventados. Sirven para comparar situaciones, no para saber cuánto dura una enfermedad real.',
      ],
    ],
  },
  dibujo: lamina('#fee2e2', d => {
    d.traza('M80 8L122 22V46Q120 72 80 84Q40 72 38 46V22Z', '#0369a1');
    d.linea(
      [
        [80, 66],
        [80, 46],
        [62, 28],
      ],
      '#fff',
      7,
    );
    d.linea(
      [
        [80, 46],
        [98, 28],
      ],
      '#fff',
      7,
    );
    for (const [x, y] of [
      [18, 26],
      [142, 40],
      [20, 66],
    ])
      d.circulo(x, y, 8, '#c084fc', { trazo: '#7e22ce', g: 3 });
  }),
  lab: {
    pestana: 'La infección',
    inicio: { d: 0, tipo: 'v', herida: 'n', dosis: 'm', vacuna: 'n', pastilla: 'n' },
    muestra: { herida: 's', d: 8 },
    mandos: [
      ['d', 'Día', 0, DIAS, 1],
      {
        id: 'tipo',
        nombre: 'Microbio',
        opciones: [
          ['v', 'Virus'],
          ['b', 'Bacteria'],
        ],
      },
      {
        id: 'herida',
        nombre: 'Piel',
        opciones: [
          ['n', 'Entera'],
          ['s', 'Con una herida'],
        ],
      },
      {
        id: 'dosis',
        nombre: 'Entran',
        opciones: [
          ['p', 'Pocos'],
          ['m', 'Muchos'],
        ],
        si: s => s.herida === 's',
      },
      {
        id: 'vacuna',
        nombre: 'Vacuna',
        opciones: [
          ['n', 'Sin vacuna'],
          ['s', 'Con vacuna'],
        ],
      },
      {
        id: 'pastilla',
        nombre: 'Antibiótico desde el día 3',
        opciones: [
          ['n', 'No'],
          ['s', 'Sí'],
        ],
      },
    ],
    calcula(E) {
      const dias = infeccion(E),
        [, m, anti] = dias[Math.min(dias.length - 1, E.d * 4)],
        pico = Math.max(...dias.map(q => q[1])),
        cura = dias.find((q, i) => i && q[1] === 0)?.[0];
      return {
        dias,
        m,
        anti,
        pico,
        cura: cura === undefined ? null : Math.ceil(cura),
        enferma: pico >= ENFERMO,
        limpio: m === 0,
      };
    },
    etiqueta: s => `Día ${s.d}. ${s.m ? `Hay ${numero(s.m)} microbios` : 'No hay microbios dentro del cuerpo'}`,
    dibuja(s) {
      const n = s.m ? Math.min(44, Math.round(4 + Math.log10(s.m) ** 2.3)) : 0,
        fagos = s.m || (s.herida === 's' && s.d < 2) ? 5 : 1,
        X = t => 70 + t * 60,
        Y = m => 462 - (Math.min(m, 120000) / 120000) * 104;
      return (
        rect(0, 0, 960, 330, '#fecaca') +
        rect(0, 0, 960, 70, '#f8fafc') +
        (s.herida === 's'
          ? rect(0, 70, 410, 38, '#fcd9b6') +
            rect(530, 70, 430, 38, '#fcd9b6') +
            segmento(0, 108, 410, 108, '#c2875c', 4) +
            segmento(530, 108, 960, 108, '#c2875c', 4)
          : rect(0, 70, 960, 38, '#fcd9b6') + segmento(0, 108, 960, 108, '#c2875c', 4)) +
        rotulo('Fuera', 60, 44, 20, GRIS) +
        rotulo('Piel', 60, 97, 20, '#92400e') +
        serie(9, i => microbio(s.tipo, 190 + i * 82, 26 + azar(i) * 24)) +
        serie(n, i => microbio(s.tipo, 60 + azar(i + 40) * 840, 140 + azar(i + 200) * 160)) +
        serie(fagos, i => {
          const x = 130 + i * 175,
            y = 180 + azar(i + 9) * 90;
          return (
            camino(
              `M${x - 34} ${y}Q${x - 38} ${y - 30} ${x - 8} ${y - 32}Q${x + 14} ${y - 46} ${x + 30} ${y - 20}Q${x + 48} ${y} ${x + 28} ${y + 20}Q${x} ${y + 42} ${x - 20} ${y + 26}Q${x - 40} ${y + 20} ${x - 34} ${y}Z`,
              '#fff',
              { trazo: '#475569', g: 3, op: 0.94 },
            ) + circ(x, y - 4, 12, '#a5b4fc')
          );
        }) +
        serie(Math.round(s.anti * 26), i => anticuerpo(50 + azar(i + 700) * 860, 135 + azar(i + 900) * 170)) +
        rect(0, 330, 960, 150, '#fff') +
        segmento(70, Y(ENFERMO), 910, Y(ENFERMO), ROJO, 2, { guion: '8 7' }) +
        texto('síntomas', 918, Y(ENFERMO) - 6, 17, ROJO, 'end') +
        linea(
          s.dias.map(q => [X(q[0]), Y(q[1])]),
          VERDE,
          4,
        ) +
        linea(
          s.dias.map(q => [X(q[0]), 462 - q[2] * 104]),
          AZUL,
          3,
          { guion: '7 6' },
        ) +
        segmento(70, 462, 910, 462, GRIS, 3) +
        segmento(X(s.d), 346, X(s.d), 462, TINTA, 3) +
        rotulo(`día ${s.d}`, Math.max(100, Math.min(880, X(s.d))), 346, 19)
      );
    },
    nota: 'La línea verde son los microbios. La azul, los anticuerpos. Blancos y grandes, los fagocitos.',
    dice: s =>
      s.herida === 'n'
        ? 'La piel no deja entrar nada. Es la primera barrera.'
        : s.limpio
          ? s.d
            ? 'El cuerpo ha ganado: ya no quedan microbios.'
            : 'Todavía no ha entrado nada.'
          : s.m >= ENFERMO
            ? 'Hay tantos microbios que aparecen síntomas: fiebre, dolor, cansancio.'
            : s.anti > 0.5
              ? 'Los anticuerpos ya marcan a los microbios.'
              : 'Los fagocitos trabajan. Los anticuerpos aún no han llegado.',
    panel: s => ({
      lema: s.herida === 'n' ? 'Primera barrera' : s.anti > 0.5 ? 'Tercera barrera' : 'Segunda barrera',
      texto:
        s.pastilla === 's' && s.tipo === 'v'
          ? 'El antibiótico no cambia nada: esto es un virus.'
          : s.herida === 'n'
            ? 'La piel, el moco y las lágrimas cierran el paso.'
            : s.vacuna === 's'
              ? 'Las defensas ya conocían a este microbio.'
              : 'Las defensas no lo han visto nunca.',
      datos: [
        ['Microbios', numero(s.m)],
        ['Anticuerpos', `${numero(s.anti * 100)} %`],
        ['¿Hay síntomas alguna vez?', s.enferma ? 'sí' : 'no'],
        [
          'Sin microbios',
          s.herida === 'n' ? 'desde el principio' : s.cura === null ? 'más de 14 días' : `día ${s.cura}`,
        ],
      ],
    }),
    misiones: [
      [
        'Haz una herida y busca un día con síntomas.',
        'Deja que entren muchos y avanza los días.',
        'Los fagocitos no daban abasto.',
        s => s.m >= ENFERMO,
      ],
      [
        'Consigue que los fagocitos ganen solos, sin que lleguen los anticuerpos.',
        'Tienen un límite: que entren pocos.',
        'Pasa muchas veces y ni te enteras. Por eso hay que lavar las heridas.',
        s => s.herida === 's' && s.limpio && s.d > 0 && s.anti < 0.1,
      ],
      [
        'Con una herida y muchos microbios, evita los síntomas sin usar antibiótico.',
        'Las defensas tienen que conocer ya al microbio.',
        'La vacuna dejó memoria: los anticuerpos llegan días antes.',
        s => s.herida === 's' && s.dosis === 'm' && !s.enferma && s.pastilla === 'n' && s.d >= 7,
      ],
      [
        'Cura con antibiótico antes del día 7 una infección con síntomas o sin ellos, sin vacuna y con muchos microbios.',
        'No sirve con cualquier microbio.',
        'Era una bacteria. Los antibióticos, solo con receta y hasta el final.',
        s =>
          s.herida === 's' &&
          s.dosis === 'm' &&
          s.pastilla === 's' &&
          s.tipo === 'b' &&
          s.vacuna === 'n' &&
          s.limpio &&
          s.d > 3 &&
          s.d < 7,
      ],
      [
        'Comprueba que el antibiótico no sirve contra un virus.',
        'Sin vacuna y con muchos microbios. Mira el día 7.',
        'Contra la gripe o un resfriado, un antibiótico no ayuda y favorece las resistencias.',
        s =>
          s.herida === 's' && s.dosis === 'm' && s.tipo === 'v' && s.pastilla === 's' && s.vacuna === 'n' && s.d === 7,
      ],
    ],
  },
};
