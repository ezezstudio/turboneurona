import { lamina } from '../../../motor/dibujo.js';

const NUBE =
  'Nube era una oveja que no quería que le cortaran la lana. Se escondió en el bosque. Llegó el verano y pasó mucho calor. Entonces volvió ella sola y dijo: «¡Ya podéis cortar!».';
const LLAVE =
  'Marta perdió la llave de su diario. Miró debajo de la cama, en la mochila y en el jardín. Por la noche, al quitarse el zapato, algo hizo clin. ¡Era la llave!';
const FARO =
  'En una isla vivía un farero muy serio. Cada noche encendía la luz para los barcos, pero nadie iba a verlo. Una noche de tormenta, un barco pequeño se salvó gracias al faro. A la mañana siguiente, los marineros llamaron a su puerta con una tarta.';

export default {
  titulo: '¿Qué cuenta el cuento?',
  curso: '1.º a 3.º',
  texto: 'Lee cuentos muy cortos y descubre quién, dónde, qué pasa y cómo acaba.',
  cursos: {
    1: [
      'Para entender un cuento, hazte preguntas: ¿quién sale?, ¿dónde está?, ¿qué le pasa?',
      'Si no te acuerdas de algo, vuelve a leerlo. ¡Eso también es leer bien!',
    ],
    2: [
      'Un cuento tiene un personaje principal, que es a quien le pasan las cosas, y a veces otros personajes.',
      'El título dice de qué trata. Un buen título sirve para todo el cuento, no solo para un trozo.',
    ],
    3: [
      'Casi todos los cuentos tienen tres partes: cómo empieza, qué problema aparece y cómo se resuelve.',
      'Resumir es contar lo importante con pocas palabras. Los detalles se dejan fuera.',
    ],
    mas3: [
      [
        'Preguntas de pensar',
        'Algunas respuestas no están escritas. Si alguien tiembla y se pone el abrigo, tiene frío, aunque el cuento no lo diga.',
      ],
    ],
  },
  dibujo: lamina('#dcfce7', d => {
    d.traza('M80 26Q58 14 28 20V76Q58 70 80 82Q102 70 132 76V20Q102 14 80 26Z', '#fff', '#15803d', 3);
    d.segmento(80, 26, 80, 82, '#15803d', 2.5);
    d.circulo(54, 42, 10, '#fff', { trazo: '#64748b', g: 2 });
    d.circulo(46, 48, 8, '#fff', { trazo: '#64748b', g: 2 });
    d.circulo(62, 49, 8, '#fff', { trazo: '#64748b', g: 2 });
    d.circulo(70, 44, 5, '#475569');
    for (let i = 0; i < 4; i++) d.segmento(91, 34 + i * 10, i === 3 ? 108 : 122, 32 + i * 10, '#94a3b8', 2.5);
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'La oveja Nube',
        tipo: 'responde',
        pide: 'Lee el cuento y contesta. Puedes volver a leerlo.',
        ayuda: [
          ['¿Quién?', 'el personaje'],
          ['¿Dónde?', 'el lugar'],
          ['¿Qué pasa?', 'el problema'],
        ],
        preguntas: [
          {
            cita: NUBE,
            p: '¿Quién es Nube?',
            ops: ['Una oveja', 'Una pastora', 'Una nube del cielo'],
            explica: 'Lo dice la primera frase.',
          },
          {
            cita: NUBE,
            p: '¿Dónde se escondió?',
            ops: ['En el bosque', 'En la escuela', 'Debajo de la cama'],
            explica: 'Se escondió en el bosque.',
          },
          {
            cita: NUBE,
            p: '¿Por qué volvió?',
            ops: ['Porque tenía calor', 'Porque tenía miedo', 'Porque tenía hambre'],
            explica: 'Era verano y llevaba toda su lana puesta.',
          },
        ],
        mision: [
          'Contesta tres preguntas sobre la oveja Nube.',
          'La respuesta está en el cuento: vuelve a leerlo.',
          'Quién, dónde y por qué: ya has entendido el cuento.',
        ],
      },
      {
        nombre: 'La llave de Marta',
        tipo: 'ordena',
        pide: 'Lee la historia en «Pistas» y toca lo que pasó, en orden.',
        texto: LLAVE,
        cosas: [
          ['Marta pierde la llave', 'Es el problema.'],
          ['Mira debajo de la cama', 'Es el primer sitio.'],
          ['Busca en el jardín', 'Es el último sitio.'],
          ['Se quita el zapato', 'Ya es de noche.'],
          ['¡Encuentra la llave!', 'La llevaba encima todo el día.'],
        ],
        mision: [
          'Ordena la historia de Marta.',
          'Primero pierde algo. Al final, lo encuentra.',
          'Principio, problema y final: así van casi todos los cuentos.',
        ],
      },
      {
        nombre: 'El farero',
        tipo: 'responde',
        pide: 'Este cuento es un poco más largo. Léelo con calma.',
        preguntas: [
          {
            cita: FARO,
            p: '¿Para qué encendía la luz el farero?',
            ops: ['Para guiar a los barcos', 'Para leer por la noche', 'Para dar calor a la isla'],
            explica: 'Un faro enseña a los barcos dónde está la costa.',
          },
          {
            cita: FARO,
            p: '¿Por qué le llevaron una tarta?',
            ops: ['Para darle las gracias', 'Porque era su cumpleaños', 'Para vendérsela'],
            explica: 'El cuento no lo dice, pero se entiende: su luz los había salvado.',
          },
          {
            cita: FARO,
            p: '¿Cómo se sentiría al abrir la puerta?',
            ops: ['Contento', 'Enfadado', 'Con sueño'],
            explica: 'Nadie iba nunca a verlo, y ese día tuvo visita.',
          },
          {
            cita: FARO,
            p: '¿Qué título le va mejor?',
            ops: ['La luz que salvó un barco', 'La tarta de manzana', 'La isla sin luz'],
            explica: 'Un buen título habla de lo más importante.',
          },
        ],
        mision: [
          'Contesta cuatro preguntas sobre el farero.',
          'Dos respuestas no están escritas: hay que pensarlas.',
          'Leer también es darse cuenta de lo que no se dice.',
        ],
      },
      {
        nombre: 'Cuéntalo corto',
        tipo: 'responde',
        pide: 'Elige el resumen que cuenta lo importante.',
        ayuda: [['Un buen resumen', 'dice quién, qué problema y cómo acaba']],
        preguntas: [
          {
            cita: LLAVE,
            p: '¿Cuál es el mejor resumen?',
            ops: [
              'Marta pierde una llave y la encuentra en su zapato.',
              'Marta tiene una cama y un jardín.',
              'Los zapatos hacen ruido.',
            ],
            explica: 'Dice el problema y cómo acaba.',
          },
          {
            cita: NUBE,
            p: '¿Y de este?',
            ops: [
              'Una oveja huye para que no la esquilen, pero vuelve por el calor.',
              'En verano hace mucho calor.',
              'Una oveja vive para siempre en el bosque.',
            ],
            explica: 'El último no es verdad: Nube volvió.',
          },
          {
            cita: FARO,
            p: '¿Y de este?',
            ops: [
              'Un farero que estaba solo salva un barco y recibe una visita.',
              'Un barco llevaba una tarta.',
              'Los fareros son serios.',
            ],
            explica: 'Sale el personaje, lo que pasa y el final.',
          },
        ],
        mision: [
          'Elige tres buenos resúmenes.',
          'Quita los que solo hablan de un detalle.',
          'Resumir es quedarse con lo que no se puede quitar.',
        ],
      },
    ],
  },
};
