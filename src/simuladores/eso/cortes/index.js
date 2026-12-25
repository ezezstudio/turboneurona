import { TINTA, ROJO, rect, circ, poli, texto, segmento } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const capas = (y0, dy, cs, f = () => 0, x0 = 0, x1 = 960) =>
  cs
    .map((c, i) => {
      const p = k =>
        Array.from({ length: 41 }, (_, j) => {
          const x = x0 + ((x1 - x0) * j) / 40;
          return [x, y0 + k * dy + f(x)];
        });
      return poli([...p(i), ...p(i + 1).reverse()], c, { trazo: '#78350f', g: 2 });
    })
    .join('');
const C = ['#fde68a', '#d6a06a', '#a8a29e', '#86efac'],
  L = (t, x, y) => circ(x, y, 19, '#fff', { trazo: TINTA }) + texto(t, x, y + 8, 22);
const A =
  rect(0, 0, 960, 480, '#e0f2fe') +
  capas(120, 85, ['#86efac', '#fde68a', '#d6a06a', '#a8a29e', '#a8a29e']) +
  poli(
    [
      [620, 480],
      [660, 480],
      [600, 205],
      [560, 205],
    ],
    '#dc2626',
    { trazo: '#7f1d1d' },
  ) +
  L('D', 120, 162) +
  L('C', 120, 247) +
  L('B', 120, 332) +
  L('A', 120, 420) +
  L('F', 612, 340);
const B =
  rect(0, 0, 960, 480, '#e0f2fe') +
  capas(180, 80, ['#fde68a', '#d6a06a', '#a8a29e', '#a8a29e', '#a8a29e'], x => 60 * Math.cos(x / 90)) +
  rect(0, 0, 960, 226, '#e0f2fe') +
  capas(120, 53, ['#86efac', '#5eead4']) +
  L('N', 120, 148) +
  L('M', 120, 200) +
  L('P', 280, 320) +
  segmento(0, 226, 960, 226, ROJO, 5, { guion: true }) +
  texto('discordancia', 830, 252, 20, ROJO);

export default {
  titulo: 'Cortes geológicos',
  curso: '4.º',
  texto: 'Reconstruye la historia de un terreno a partir de sus capas.',
  cursos: {
    4: [
      'Un corte geológico es como la rebanada de una tarta: enseña las capas por dentro. Las capas de abajo son más antiguas que las de arriba, si nada las ha dado la vuelta. Es el principio de superposición.',
      'Lo que corta es más joven que lo que ha sido cortado. Una falla o un dique de magma son posteriores a las capas que atraviesan.',
    ],
    mas4: [
      [
        'Discordancia',
        'Es una superficie de erosión entre dos conjuntos de capas. Indica que falta tiempo: allí hubo un periodo sin depósito.',
      ],
      [
        'Fósiles guía',
        'Son especies que vivieron poco tiempo y en muchos sitios. Los trilobites señalan el Paleozoico, y los ammonites, sobre todo el Mesozoico.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    [
      ['#86efac', 26],
      ['#fde68a', 42],
      ['#d6a06a', 58],
      ['#a8a29e', 74],
    ].forEach(([c, y]) => d.caja(0, y, 160, 17, c, { trazo: '#78350f', g: 0.8 }));
    d.figura(
      [
        [104, 90],
        [116, 90],
        [98, 42],
        [86, 42],
      ],
      '#dc2626',
    );
  }),
  taller: {
    pestana: 'Principios',
    retos: [
      {
        nombre: 'Primer corte',
        tipo: 'responde',
        alto: 480,
        ayuda: [
          ['Superposición', 'abajo, lo más antiguo'],
          ['Corte', 'lo que corta es posterior'],
        ],
        mision: [
          'Lee el primer corte geológico.',
          'El dique rojo, F, atraviesa unas capas y otras no.',
          'Con dos principios ya puedes contar la historia del terreno.',
        ],
        preguntas: [
          { dibujo: A, p: '¿Cuál es la capa más antigua?', ops: ['A', 'D', 'F'], explica: 'Es la que está más abajo.' },
          {
            dibujo: A,
            p: 'El dique F, ¿es anterior o posterior a la capa B?',
            ops: ['Posterior', 'Anterior', 'De la misma época'],
            explica: 'La atraviesa: B ya estaba allí.',
          },
          {
            dibujo: A,
            p: '¿Y respecto a la capa D?',
            ops: ['F es anterior a D', 'F es posterior a D', 'No hay ninguna pista'],
            explica: 'El dique acaba justo bajo D, que se depositó encima.',
          },
        ],
      },
      {
        nombre: 'Ordena el corte',
        tipo: 'ordena',
        pide: 'Del suceso más antiguo al más reciente.',
        mision: [
          'Ordena la historia de un terreno con pliegues.',
          'Para plegarse, las capas tienen que existir.',
          'Depósito, pliegue, erosión y vuelta a empezar.',
        ],
        cosas: [
          ['Se depositan capas horizontales en un mar', 'Son las más antiguas.'],
          ['Dos placas chocan y las capas se pliegan', 'Se forma una montaña.'],
          ['El terreno queda al aire y se desgasta', 'La erosión corta la parte alta de los pliegues.'],
          ['Vuelve el mar y se depositan capas nuevas', 'Quedan horizontales sobre las plegadas: hay discordancia.'],
          ['Una falla rompe todas las capas', 'Es lo último, porque las corta a todas.'],
        ],
      },
      {
        nombre: 'La discordancia',
        tipo: 'responde',
        alto: 480,
        mision: [
          'Lee un corte con discordancia.',
          'Compara las capas de arriba con las de abajo.',
          'Una discordancia es una página arrancada del libro.',
        ],
        preguntas: [
          {
            dibujo: B,
            p: '¿Qué capas se plegaron?',
            ops: ['Solo las de abajo', 'Todas', 'Solo las de arriba'],
            explica: 'M y N siguen horizontales.',
          },
          {
            dibujo: B,
            p: '¿Cuándo se depositó M?',
            ops: ['Después del pliegue y de la erosión', 'Antes del pliegue', 'A la vez que P'],
            explica: 'Si no, también estaría doblada.',
          },
          {
            dibujo: B,
            p: 'En P hay trilobites y en M, ammonites. ¿Es posible?',
            ops: ['Sí: los trilobites son más antiguos', 'No: deberían estar al revés'],
            explica: 'Los trilobites se extinguieron al final del Paleozoico.',
          },
        ],
      },
      {
        nombre: 'Las eras',
        tipo: 'clasifica',
        cajas: [
          ['p', 'Precámbrico', 'hasta hace 539 Ma'],
          ['pa', 'Paleozoico', '539 a 252 Ma'],
          ['me', 'Mesozoico', '252 a 66 Ma'],
          ['ce', 'Cenozoico', 'desde hace 66 Ma'],
        ],
        mision: [
          'Pon cada suceso en su era.',
          'Ma quiere decir millones de años.',
          'El Precámbrico ocupa casi nueve décimas partes de la historia de la Tierra.',
        ],
        cosas: [
          ['Aparecen las bacterias', 'p', 'hay fósiles de hace unos 3.500 millones de años.'],
          ['Trilobites', 'pa', 'vivieron en los mares de toda la era.'],
          ['Los primeros animales salen a tierra', 'pa', 'primero artrópodos y luego vertebrados.'],
          ['Dinosaurios', 'me', 'dominaron la tierra firme.'],
          ['Se abre el océano Atlántico', 'me', 'al romperse Pangea.'],
          ['Se forman los Alpes y el Himalaya', 'ce', 'es la orogenia alpina.'],
          ['Aparece el género humano', 'ce', 'hace unos 2,8 millones de años.'],
        ],
      },
    ],
  },
};
