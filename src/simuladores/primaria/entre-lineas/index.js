import { lamina } from '../../../motor/dibujo.js';

const CORREDOR =
  'Iker miró el reloj de la estación y echó a correr. La maleta le golpeaba las piernas. Cuando llegó al andén, solo quedaban dos luces rojas que se hacían pequeñas. Se sentó encima de la maleta y resopló.';
const FIESTA =
  'La abuela apagó la luz y todos se callaron. Se oyó la llave en la cerradura. Entonces, veinte voces gritaron a la vez y Noa dejó caer la mochila.';
const HELADO =
  'Tomás dijo que no le importaba nada que se hubiera acabado el helado de fresa. Lo dijo tres veces. Luego estuvo toda la tarde dando patadas a una piedra.';

export default {
  titulo: 'Leer entre líneas',
  curso: '4.º a 6.º',
  texto: 'Descubre lo que un texto no dice, pero deja ver.',
  cursos: {
    4: [
      'Un texto no lo cuenta todo. Si lees «entró con el paraguas chorreando», sabes que llovía, aunque nadie lo diga. Eso es deducir.',
      'Para deducir hace falta una pista del texto y algo que ya sabes.',
    ],
    5: [
      'Los escritores suelen mostrar en lugar de explicar. En vez de «estaba nervioso», escriben «no paraba de mirar la puerta».',
      'Distingue tres cosas: lo que el texto dice, lo que se puede deducir y lo que no se puede saber.',
    ],
    6: [
      'A veces alguien dice lo contrario de lo que piensa. Si tu equipo pierde por ocho a cero y alguien dice «¡qué partidazo!», es ironía. Se nota por la situación.',
      'También los refranes y las frases hechas quieren decir otra cosa: «estar en las nubes» es estar distraído.',
      'Una buena deducción se puede defender: señala la frase del texto en la que te apoyas.',
    ],
    mas5: [
      [
        'Cuidado con inventar',
        'Si no hay ninguna pista, no es una deducción: es una suposición. Puede ser bonita para seguir el cuento, pero el texto no la apoya.',
      ],
    ],
    mas6: [
      [
        'Palabras que delatan',
        '«Por fin», «incluso», «todavía» o «hasta» dicen más de lo que parece. En «por fin ha llamado» se entiende que alguien llevaba tiempo esperando.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    for (let i = 0; i < 5; i++) d.segmento(24, 16 + i * 15, i === 4 ? 90 : 136, 16 + i * 15, '#94a3b8', 3);
    d.segmento(108, 58, 130, 82, '#78350f', 8);
    d.circulo(90, 40, 25, 'rgba(255,255,255,.88)', { trazo: '#0369a1', g: 5 });
    d.texto('¿?', 90, 41, 24, '#dc2626');
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: '¿Qué ha pasado?',
        tipo: 'responde',
        pide: 'El texto no lo dice. Busca la pista.',
        ayuda: [
          ['Pista', 'lo que dice el texto'],
          ['Más', 'lo que tú ya sabes'],
          ['Igual a', 'lo que deduces'],
        ],
        preguntas: [
          {
            cita: CORREDOR,
            p: '¿Qué le ha pasado a Iker?',
            ops: ['Ha perdido el tren', 'Ha perdido la maleta', 'Ha llegado de viaje'],
            explica: 'Las dos luces rojas que se alejan son las de la parte de atrás del tren.',
          },
          {
            cita: FIESTA,
            p: '¿Qué está pasando?',
            ops: ['Una fiesta sorpresa', 'Un robo', 'Un apagón'],
            explica: 'Se esconden a oscuras y gritan todos a la vez cuando llega Noa.',
          },
          {
            cita: HELADO,
            p: '¿Cómo está Tomás?',
            ops: ['Enfadado, aunque diga que no', 'Contento', 'Aburrido, porque no hay nada que hacer'],
            explica: 'Lo repite demasiado, y lo que hace dice lo contrario que sus palabras.',
          },
          {
            cita: 'Al entrar en casa, papá olió el aire, miró la cocina y abrió todas las ventanas. «Bueno», dijo, «hoy cenamos bocadillos».',
            p: '¿Qué ha ocurrido?',
            ops: ['Se ha quemado la cena', 'Hace mucho calor', 'No había nada en la nevera'],
            explica: 'El olor, las ventanas abiertas y el cambio de cena van en la misma dirección.',
          },
        ],
        mision: [
          'Descubre qué ha pasado en cuatro escenas.',
          'Junta dos pistas: una sola a veces engaña.',
          'Has leído lo que no estaba escrito.',
        ],
      },
      {
        nombre: '¿Lo dice, se deduce o no se sabe?',
        tipo: 'clasifica',
        pide: 'Lee la escena de Iker en «Pistas» y clasifica cada frase.',
        texto: CORREDOR,
        cajas: [
          ['d', 'Lo dice'],
          ['s', 'Se deduce'],
          ['n', 'No se sabe'],
        ],
        cosas: [
          ['Iker llevaba una maleta.', 'd', 'está escrito.'],
          ['Había un reloj en la estación.', 'd', 'está escrito en la primera frase.'],
          ['Iker se sentó.', 'd', 'está escrito en la última frase.'],
          ['Iker llegó tarde.', 's', 'mira el reloj, corre y ya no hay tren.'],
          ['La maleta pesaba o era grande.', 's', 'le golpea las piernas y luego se sienta encima.'],
          ['Iker estaba cansado o fastidiado.', 's', 'por eso resopla.'],
          ['Iker iba a ver a su prima.', 'n', 'el texto no da ninguna pista.'],
          ['Era de noche.', 'n', 'las luces del tren también se ven de día.'],
        ],
        mision: [
          'Clasifica ocho frases sobre la escena de Iker.',
          'Señala con el dedo la frase del texto. Si no puedes, no lo dice.',
          'Saber qué no se sabe también es leer bien.',
        ],
      },
      {
        nombre: 'Muestra, no expliques',
        tipo: 'clasifica',
        pide: '¿Qué siente el personaje?',
        cajas: [
          ['m', 'Miedo'],
          ['a', 'Alegría'],
          ['v', 'Vergüenza'],
          ['i', 'Impaciencia'],
        ],
        cosas: [
          ['Se tapó hasta los ojos con la manta.', 'm', 'se esconde de algo.'],
          ['Contuvo la respiración detrás de la puerta.', 'm', 'no quiere que lo oigan.'],
          ['Subió las escaleras de dos en dos, cantando.', 'a', 'el cuerpo también habla.'],
          ['No podía dejar de sonreír.', 'a', 'esta es fácil.'],
          ['Se puso rojo y miró al suelo.', 'v', 'no quiere que le vean la cara.'],
          ['Deseó que se lo tragara la tierra.', 'v', 'es una frase hecha.'],
          ['Preguntó por cuarta vez cuánto faltaba.', 'i', 'no aguanta más la espera.'],
          ['Tamborileaba con los dedos en la mesa.', 'i', 'es un gesto de quien espera.'],
        ],
        mision: [
          'Averigua qué siente cada personaje.',
          'Imita el gesto y piensa cuándo lo haces tú.',
          'Usa este truco al escribir: enseña lo que hace el personaje y no digas lo que siente.',
        ],
      },
      {
        nombre: 'Dice una cosa, piensa otra',
        tipo: 'responde',
        pide: 'Ironías y frases hechas. ¿Qué quiere decir de verdad?',
        ayuda: [
          ['Ironía', 'decir lo contrario de lo que se piensa'],
          ['Frase hecha', 'no se entiende palabra a palabra'],
        ],
        preguntas: [
          {
            cita: 'Vera tiró el zumo encima del mantel recién puesto. «¡Estupendo!», dijo su hermano. «Justo lo que hacía falta».',
            p: '¿Qué piensa el hermano?',
            ops: ['Que es un fastidio', 'Que el mantel queda mejor', 'Que tiene sed'],
            explica: 'Es ironía: dice lo contrario y la situación lo aclara.',
          },
          {
            cita: 'En clase, Leo estaba en las nubes. Cuando le preguntaron, contestó: «¿Eh?».',
            p: '¿Cómo estaba Leo?',
            ops: ['Distraído', 'Muy contento', 'De viaje en avión'],
            explica: 'Es una frase hecha.',
          },
          {
            cita: '«Por fin has recogido tu cuarto», dijo la madre.',
            p: '¿Qué se entiende?',
            ops: ['Que llevaba tiempo pidiéndolo', 'Que nunca lo había pedido', 'Que el cuarto sigue sucio'],
            explica: '«Por fin» dice que se esperaba desde hacía rato.',
          },
          {
            cita: '«Hasta mi abuelo sabe usar esa aplicación», dijo Sara.',
            p: '¿Qué da por hecho Sara?',
            ops: [
              'Que a su abuelo le cuestan las aplicaciones',
              'Que su abuelo hace aplicaciones',
              'Que la aplicación es difícil',
            ],
            explica:
              '«Hasta» avisa de que no era de esperar. También deja ver un prejuicio: hay abuelos que saben mucho.',
          },
        ],
        mision: [
          'Descubre el sentido de cuatro frases.',
          'Mira la situación, no solo las palabras.',
          'Lo que se dice y lo que se quiere decir no siempre coinciden.',
        ],
      },
    ],
  },
};
