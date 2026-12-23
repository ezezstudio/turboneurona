import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El camino hasta nosotros',
  curso: '1.º',
  texto: 'Ordena especies y grandes cambios de la Prehistoria.',
  cursos: {
    1: [
      'La Prehistoria empieza con los primeros seres humanos y termina con la escritura. Se divide en Paleolítico, Neolítico y Edad de los Metales.',
      'La evolución humana no es una fila, sino un arbusto: varias especies vivieron a la vez. Nuestra especie, Homo sapiens, apareció en África hace unos 300.000 años.',
    ],
    mas1: [
      [
        'Atapuerca',
        'En esta sierra de Burgos se han encontrado restos de varias especies humanas. Los de Homo antecessor tienen unos 850.000 años.',
      ],
      ['Una fecha aproximada', 'Cada hallazgo puede cambiar las fechas. La Prehistoria es una ciencia en marcha.'],
    ],
  },
  dibujo: lamina('#fed7aa', d => {
    d.caja(0, 0, 160, 90, '#b45309');
    d.traza('M34 58c6-26 34-28 56-22c18-8 34 0 34 10l-8 6l-6 20h-6l-2-16l-40 2l-4 14h-6l-2-18z', '#450a0a');
    d.traza('M116 40c8-10 14-8 16-14', null, '#450a0a', 3);
    for (const [x, y] of [
      [20, 24],
      [140, 70],
    ]) {
      d.circulo(x, y, 7, '#fdba74');
      for (let i = 0; i < 4; i++)
        d.linea(
          [
            [x - 4 + i * 3, y - 4],
            [x - 6 + i * 4, y - 13],
          ],
          '#fdba74',
          2.5,
        );
    }
  }),
  taller: {
    pestana: 'Las etapas',
    retos: [
      {
        nombre: 'Las especies',
        tipo: 'ordena',
        pide: 'De la más antigua a la más reciente.',
        mision: [
          'Ordena seis especies por el momento en que aparecen.',
          'Andar de pie fue anterior a tener un cerebro grande.',
          'Entre la primera y la última hay casi cuatro millones de años.',
        ],
        cosas: [
          ['Australopithecus afarensis', 'Hace casi 4 millones de años. Lucy andaba sobre dos piernas.'],
          ['Homo habilis', 'Unos 2,4 millones. Tallaba piedras.'],
          ['Homo erectus', 'Casi 2 millones. Salió de África y usó el fuego.'],
          ['Homo antecessor', 'Unos 850.000 años. Está en Atapuerca.'],
          ['Homo neanderthalensis', 'Unos 400.000 años. Enterraba a sus muertos.'],
          ['Homo sapiens', 'Unos 300.000 años. Es nuestra especie.'],
        ],
      },
      {
        nombre: 'Tres etapas',
        tipo: 'clasifica',
        cajas: [
          ['p', 'Paleolítico', 'caza y recolección'],
          ['n', 'Neolítico', 'agricultura y ganadería'],
          ['m', 'Metales', 'cobre, bronce, hierro'],
        ],
        mision: [
          'Pon cada avance en su etapa.',
          'Pregúntate si ya vivían en un sitio fijo y si sabían fundir metal.',
          'La agricultura cambió la vida más que ningún otro invento.',
        ],
        cosas: [
          ['Pinturas de Altamira', 'p', 'las más famosas tienen unos 15.000 años.'],
          ['Primeras aldeas', 'n', 'había que quedarse cerca de los campos.'],
          ['Fuego', 'p', 'se domina hace cientos de miles de años.'],
          ['Cerámica para guardar grano', 'n', 'se extiende al haber cosechas.'],
          ['Espadas', 'm', 'aparecen con el bronce.'],
          ['Piedra tallada a golpes', 'p', 'paleolítico quiere decir «piedra antigua».'],
          ['Piedra pulida', 'n', 'neolítico quiere decir «piedra nueva».'],
          ['Murallas en Los Millares, Almería', 'm', 'es un poblado de la Edad del Cobre.'],
          ['Vida nómada', 'p', 'se movían detrás de los animales.'],
        ],
      },
      {
        nombre: '¿Cómo lo sabemos?',
        tipo: 'responde',
        mision: [
          'Saca conclusiones a partir de restos.',
          'Di solo lo que la prueba permite decir.',
          'Sin textos, cada objeto es una pista.',
        ],
        preguntas: [
          {
            cita: 'En una cueva hay huesos de ciervo con cortes finos y rectos.',
            p: '¿Qué indica?',
            ops: ['Que cortaron la carne con herramientas', 'Que el ciervo vivía en la cueva', 'Que había ganado'],
            explica: 'Los dientes de un animal dejan otra marca.',
          },
          {
            cita: 'Un esqueleto está encogido, con conchas y pigmento rojo.',
            p: '¿Qué indica?',
            ops: ['Un entierro con ritual', 'Un accidente de caza', 'Una casa'],
            explica: 'Nadie cae así por casualidad: lo colocaron.',
          },
          {
            cita: 'Aparece una hoz de piedra con brillo de cortar cereal.',
            p: '¿Qué indica?',
            ops: ['Que segaban cereales', 'Que cazaban aves', 'Que fundían metal'],
            explica: 'El brillo lo deja el roce con los tallos.',
          },
          {
            cita: 'Una concha del mar aparece a 300 kilómetros de la costa.',
            p: '¿Qué indica?',
            ops: ['Que había viajes o intercambios', 'Que el mar llegaba allí', 'Que comían pescado'],
            explica: 'En la Prehistoria ya se comerciaba a larga distancia.',
          },
        ],
      },
    ],
  },
};
