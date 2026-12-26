import { lamina } from '../../../motor/dibujo.js';
import { camino, elipse, rect } from '../../../motor/trazos.js';

/* Cabeza de perfil, mirando a la izquierda, y espalda */
const CUERPO =
  rect(0, 0, 960, 480, '#f8fafc') +
  camino(
    'M300 480V400Q300 380 340 372L372 362V326Q330 336 312 318Q306 306 312 292Q296 286 304 272L276 252Q270 244 282 232Q296 214 292 180Q294 40 460 34Q640 34 640 190Q640 270 590 320V360Q700 380 740 480Z',
    '#fcd9b6',
    { trazo: '#c2875c', g: 3 },
  ) +
  camino(
    'M330 176Q328 66 460 62Q604 62 606 176Q606 232 548 236Q500 240 470 226Q440 246 392 236Q332 226 330 176Z',
    '#f9a8d4',
    { trazo: '#9d174d', g: 4 },
  ) +
  camino('M366 150Q400 120 436 146T510 134T580 160M372 196Q414 176 452 196T560 190M440 92Q466 110 500 94', 'none', {
    trazo: '#9d174d',
    g: 3,
  }) +
  elipse(560, 258, 44, 28, '#fb923c', { trazo: '#9a3412', g: 4 }) +
  camino('M526 252Q560 246 600 254M526 266Q560 264 598 268', 'none', { trazo: '#9a3412', g: 2.5 }) +
  camino('M478 228Q470 262 500 292L520 326H552Q540 292 520 262L514 236Z', '#fde047', { trazo: '#a16207', g: 4 }) +
  camino('M520 326H552Q566 400 566 480H532Q532 400 520 326Z', '#93c5fd', { trazo: '#1e40af', g: 4 }) +
  camino('M534 384Q470 400 420 480M536 430Q500 446 480 480M564 384Q640 404 680 480M566 430Q600 446 620 480', 'none', {
    trazo: '#ca8a04',
    g: 6,
  });

export default {
  titulo: 'El sistema nervioso',
  curso: '3.º',
  texto: 'Localiza sus partes y sigue una señal desde que te quemas hasta que apartas la mano.',
  cursos: {
    3: [
      'El sistema nervioso recibe información, la interpreta y ordena una respuesta. Las células que llevan la señal son las neuronas.',
      'El sistema nervioso central lo forman el encéfalo y la médula espinal. El periférico, los nervios que los conectan con el resto del cuerpo.',
      'En un acto voluntario decide el cerebro. En un acto reflejo, la médula responde sin esperarlo: por eso apartas la mano antes de sentir el dolor.',
      'Las neuronas sensitivas llevan información hacia el centro. Las motoras llevan órdenes hacia los músculos.',
    ],
    mas3: [
      [
        'Sinapsis',
        'Dos neuronas no llegan a tocarse. En ese hueco, la señal pasa con sustancias químicas: los neurotransmisores. Muchas drogas actúan justo ahí.',
      ],
      [
        'Autónomo',
        'Una parte trabaja sin que lo decidas. El simpático prepara para la acción: acelera el corazón y abre las pupilas. El parasimpático calma y favorece la digestión.',
      ],
      [
        'Cuidarlo',
        'Dormir, moverse, llevar casco y no consumir alcohol ni otras drogas. El cerebro sigue madurando hasta pasados los veinte años.',
      ],
    ],
  },
  dibujo: lamina('#fce7f3', d => {
    d.traza(
      'M44 44Q42 10 80 10Q120 10 120 42Q120 60 100 60Q86 62 78 58Q66 64 56 60Q44 58 44 44Z',
      '#f9a8d4',
      '#9d174d',
      3,
    );
    d.traza('M56 36Q66 26 78 34T104 32M58 48Q70 42 82 48T108 46', null, '#9d174d', 2.5);
    d.traza('M84 60Q88 74 92 90', null, '#1e40af', 8);
    d.circulo(108, 66, 9, '#fb923c', { trazo: '#9a3412', g: 2 });
  }),
  taller: {
    pestana: 'Claves',
    retos: [
      {
        nombre: '¿Dónde está?',
        tipo: 'senala',
        pide: 'Toca el número de cada parte.',
        dibujo: CUERPO,
        ayuda: [
          ['Cerebro', 'piensa, decide, recuerda'],
          ['Cerebelo', 'coordina y da equilibrio'],
          ['Bulbo', 'respiración y latido'],
          ['Médula', 'comunica y hace reflejos'],
        ],
        puntos: [
          ['Cerebro', 460, 120, 'es la parte más grande. Aquí se piensa, se siente y se decide.'],
          ['Cerebelo', 566, 262, 'está detrás y abajo. Coordina los movimientos y el equilibrio.'],
          ['Bulbo raquídeo', 508, 290, 'une el encéfalo y la médula. Controla la respiración y el corazón.'],
          ['Médula espinal', 548, 400, 'baja por dentro de la columna vertebral.'],
          ['Nervios', 446, 432, 'salen de la médula y llegan a todo el cuerpo.'],
        ],
        mision: [
          'Encuentra cinco partes del sistema nervioso.',
          'La médula va por dentro de la espalda, y los nervios salen de ella.',
          'Encéfalo y médula son el centro. Los nervios, la red.',
        ],
      },
      {
        nombre: '¡Quema!',
        tipo: 'ordena',
        pide: 'Es un acto reflejo. Ordena el camino de la señal.',
        cosas: [
          ['La piel nota el calor', 'Un receptor capta el estímulo.'],
          ['La neurona sensitiva lleva la señal', 'Va por un nervio hacia la médula.'],
          ['La médula espinal responde', 'Una neurona intermedia pasa la orden. No espera al cerebro.'],
          ['La neurona motora lleva la orden', 'Sale de la médula hacia el brazo.'],
          ['El músculo se contrae', 'Apartas la mano.'],
          ['El cerebro se entera', 'Un instante después: «¡Ay!».'],
        ],
        explica: 'El camino corto gana unas décimas de segundo, y te ahorra una quemadura peor.',
        mision: [
          'Ordena los seis pasos del reflejo.',
          'Primero se siente y al final se mueve. El dolor llega más tarde.',
          'Se llama arco reflejo.',
        ],
      },
      {
        nombre: 'Reflejo o voluntario',
        tipo: 'clasifica',
        cajas: [
          ['r', 'Acto reflejo'],
          ['v', 'Acto voluntario'],
        ],
        ayuda: [
          ['Reflejo', 'rápido y sin decidirlo'],
          ['Voluntario', 'lo decide el cerebro'],
        ],
        cosas: [
          ['Parpadear cuando algo se acerca al ojo', 'r', 'protege el ojo sin que lo pienses.'],
          [
            'Estirar la pierna si te golpean bajo la rodilla',
            'r',
            'es el reflejo rotuliano, el que miran los médicos.',
          ],
          ['Que la pupila se cierre con mucha luz', 'r', 'no puedes hacerlo a propósito.'],
          ['Apartar la mano de un cactus', 'r', 'la médula responde sola.'],
          [
            'Frenar la bici al ver un semáforo en rojo',
            'v',
            'es rápido porque lo has practicado, pero decide el cerebro.',
          ],
          ['Contestar a un mensaje', 'v', 'lees, piensas y mueves los dedos.'],
          ['Chutar un penalti', 'v', 'lo decides tú. El cerebelo lo coordina.'],
        ],
        mision: [
          'Clasifica siete acciones.',
          'Rápido no quiere decir reflejo: ¿podrías decidir no hacerlo?',
          'Los reflejos protegen. Lo voluntario se aprende y se entrena.',
        ],
      },
      {
        nombre: '¿Quién se encarga?',
        tipo: 'responde',
        preguntas: [
          {
            p: 'Ha bebido alcohol y camina haciendo eses. ¿Qué parte está afectada?',
            ops: ['El cerebelo', 'La médula espinal', 'Los nervios de los pies'],
            explica: 'Coordina el movimiento y el equilibrio.',
          },
          {
            p: 'Una lesión corta la médula a la altura de la cintura. ¿Qué pasa?',
            ops: ['La persona no siente ni mueve las piernas', 'Pierde la memoria', 'Deja de respirar'],
            explica: 'Las señales no pueden cruzar el corte. Lo que está por encima sigue funcionando.',
          },
          {
            p: 'Te dan un susto y se te acelera el corazón. ¿Quién lo ha ordenado?',
            ops: ['El sistema nervioso autónomo simpático', 'Una decisión tuya', 'El sistema parasimpático'],
            explica: 'Prepara el cuerpo para huir o defenderse, sin pedir permiso.',
          },
          {
            p: '¿Cómo pasa la señal de una neurona a otra?',
            ops: ['Con sustancias químicas, en la sinapsis', 'Con sangre', 'Con un músculo pequeño'],
            explica: 'Dentro de la neurona el impulso es eléctrico. Entre dos, casi siempre químico.',
          },
          {
            p: 'Estudias hasta las tres de la mañana antes de un examen. ¿Por qué no es buena idea?',
            ops: [
              'Porque al dormir se fijan los recuerdos',
              'Porque el cerebro se apaga de noche',
              'Porque la médula necesita luz',
            ],
            explica: 'El cerebro sigue trabajando mientras duermes, y ordena lo que has aprendido.',
          },
        ],
        mision: ['Resuelve cinco casos.', 'Repasa qué hace cada parte en «Claves».', 'Conocerlo ayuda a cuidarlo.'],
      },
    ],
  },
};
