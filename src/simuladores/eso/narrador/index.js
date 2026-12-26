import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: '¿Quién cuenta la historia?',
  curso: '1.º y 2.º',
  texto: 'Reconoce al narrador, cambia el punto de vista y mira qué se gana y qué se pierde.',
  cursos: {
    1: [
      'El narrador es la voz que cuenta la historia. No es el autor: el autor es una persona de verdad y el narrador, un invento suyo.',
      'Si participa en la historia, narra en primera persona: yo, nosotros. Puede ser el protagonista o un testigo. Si la mira desde fuera, narra en tercera persona: él, ella.',
    ],
    2: [
      'El narrador omnisciente lo sabe todo: lo que piensan, lo que ha pasado y lo que pasará. El objetivo cuenta solo lo que se podría ver y oír, como una cámara.',
      'Elegir narrador cambia el efecto. Con un protagonista estás dentro de su cabeza, pero solo sabes lo que él sabe, y puede equivocarse o mentir.',
      'Las palabras de los personajes se cuentan en estilo directo («—Me voy —dijo») o en estilo indirecto («Dijo que se iba»).',
    ],
    mas2: [
      [
        'Segunda persona',
        'Algunos relatos dicen «tú»: «Abres la puerta y no hay nadie». Es poco corriente y mete al lector en la historia.',
      ],
      [
        'Narrador poco fiable',
        'Cuando notas que quien cuenta te engaña o no se entera, el relato se vuelve un juego: tienes que descubrir la verdad por tu cuenta.',
      ],
    ],
  },
  dibujo: lamina('#ede9fe', d => {
    d.traza('M20 45Q80 -6 140 45Q80 96 20 45Z', '#fff', '#5b21b6', 4);
    d.circulo(80, 45, 20, '#7c3aed');
    d.circulo(80, 45, 9, '#1e293b');
    d.circulo(86, 39, 4, '#fff');
  }),
  taller: {
    pestana: 'Narradores',
    retos: [
      {
        nombre: '¿Qué narrador es?',
        tipo: 'clasifica',
        pide: 'Mira quién habla y cuánto sabe.',
        cajas: [
          ['p', 'Protagonista'],
          ['t', 'Testigo'],
          ['o', 'Omnisciente'],
          ['c', 'Objetivo'],
        ],
        ayuda: [
          ['Protagonista', 'yo, y me pasa a mí'],
          ['Testigo', 'yo, pero le pasa a otro'],
          ['Omnisciente', 'sabe lo que piensan'],
          ['Objetivo', 'solo lo que se ve y se oye'],
        ],
        cosas: [
          ['Abrí la carta con miedo: sabía que era de mi padre.', 'p', 'cuenta lo que le pasa a él mismo.'],
          ['Me escapé por la ventana y no miré atrás.', 'p', 'es el centro de la acción.'],
          ['Yo iba detrás y vi cómo Elisa escondía la caja.', 't', 'está allí, pero la importante es Elisa.'],
          [
            'Mi vecino era un hombre raro. Os contaré lo que hizo aquella noche.',
            't',
            'habla en primera persona de la historia de otro.',
          ],
          ['Julia sonreía, pero por dentro odiaba aquella casa.', 'o', 'entra en los pensamientos de Julia.'],
          ['Ninguno de los dos sabía que no volverían a verse.', 'o', 'conoce el futuro.'],
          ['El hombre deja el sombrero en la silla. Mira el reloj. Sale.', 'c', 'no dice qué piensa ni por qué.'],
          [
            'Se oye un portazo. La mujer del quinto sube el volumen de la radio.',
            'c',
            'como si lo grabara una cámara.',
          ],
        ],
        mision: [
          'Clasifica ocho comienzos de relato.',
          'Primero, ¿yo o él? Después, ¿sabe lo que piensan?',
          'Dos preguntas bastan para reconocer casi cualquier narrador.',
        ],
      },
      {
        nombre: 'Comienzos famosos',
        tipo: 'responde',
        preguntas: [
          {
            cita: 'Pues sepa Vuestra Merced, ante todas cosas, que a mí llaman Lázaro de Tormes.',
            p: 'Lazarillo de Tormes. ¿Quién narra?',
            ops: ['El protagonista', 'Un testigo', 'Un narrador omnisciente'],
            explica: 'Lázaro cuenta su propia vida, y a veces la adorna para quedar bien.',
          },
          {
            cita: 'La heroica ciudad dormía la siesta.',
            p: 'La Regenta, de Clarín. ¿Qué narrador anuncia?',
            ops: [
              'Uno externo, que además se burla un poco',
              'El protagonista',
              'Un vecino de la ciudad que dice «yo»',
            ],
            explica: 'Heroica y durmiendo la siesta: en seis palabras ya hay ironía. Es un narrador omnisciente.',
          },
          {
            cita: 'En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo…',
            p: 'Don Quijote. Dice «no quiero». ¿Es el protagonista?',
            ops: [
              'No: el narrador habla de sí mismo un momento, pero cuenta la vida de otro',
              'Sí, porque usa la primera persona',
              'No se puede saber quién es el protagonista',
            ],
            explica: 'Cervantes juega con el narrador: más adelante dirá que traduce el libro de un historiador árabe.',
          },
        ],
        mision: [
          'Reconoce la voz de tres clásicos.',
          'Separa quién habla de quién es el protagonista.',
          'Una sola frase ya te dice desde dónde se va a contar todo.',
        ],
      },
      {
        nombre: 'Cambia la cámara',
        tipo: 'responde',
        pide: 'La misma escena con otro narrador. Elige la versión que cumple lo que se pide.',
        ayuda: [['Escena', 'Bruno llega tarde a casa. Su hermana Alba lo espera despierta.']],
        preguntas: [
          {
            p: 'Cuéntalo con Bruno como protagonista.',
            ops: [
              'Subí descalzo, pero Alba estaba en el pasillo.',
              'Bruno subió descalzo, pero Alba estaba en el pasillo.',
              'Lo vi subir descalzo desde el pasillo.',
            ],
            explica: 'La tercera frase la contaría Alba.',
          },
          {
            p: 'Cuéntalo con un narrador objetivo.',
            ops: [
              'Un chico sube con los zapatos en la mano. Hay una luz encendida.',
              'Bruno sube, muerto de miedo, con los zapatos en la mano.',
              'Subo con los zapatos en la mano.',
            ],
            explica: '«Muerto de miedo» es algo que una cámara no puede saber.',
          },
          {
            p: 'Cuéntalo con un narrador omnisciente.',
            ops: [
              'Bruno creía que todos dormían. Alba llevaba dos horas despierta, y no pensaba chivarse.',
              'Alba dijo: «¿Qué hora es?».',
              'Creí que todos dormían.',
            ],
            explica: 'Sabe lo que piensan los dos a la vez.',
          },
          {
            p: '¿Qué se pierde si solo lo cuenta Bruno?',
            ops: ['Lo que piensa Alba', 'Lo que hace Bruno', 'Todo lo que se dice en voz alta'],
            explica: 'Un protagonista no puede entrar en la cabeza de los demás.',
          },
        ],
        mision: [
          'Cambia cuatro veces el punto de vista.',
          'Pregúntate: ¿esta voz puede saber eso?',
          'Prueba a reescribir así un texto tuyo: cambia sin cambiar los hechos.',
        ],
      },
      {
        nombre: 'Voces mezcladas',
        tipo: 'analiza',
        pide: 'Elige quién habla y toca su trozo.',
        etiquetas: [
          ['n', 'Narrador'],
          ['d', 'Personaje, estilo directo'],
          ['i', 'Personaje, estilo indirecto'],
        ],
        ayuda: [
          ['Directo', 'sus palabras exactas'],
          ['Indirecto', 'dijo que…'],
        ],
        textos: [
          [
            ['La puerta estaba abierta.', 'n', 'Describe la escena.'],
            ['—¿Hay alguien? —', 'd', 'Son sus palabras exactas.'],
            ['preguntó Inés en voz baja.', 'n', 'Dice quién habla y cómo.'],
          ],
          [
            ['El guarda se rascó la barba.', 'n', 'Cuenta una acción.'],
            [
              'Dijo que no había visto a nadie en toda la noche.',
              'i',
              'Lo dijo él, pero lo cuenta el narrador con «que».',
            ],
            ['—Bueno, a un perro sí —', 'd', 'Vuelve la voz del guarda.'],
            ['añadió después.', 'n', 'Es una aclaración del narrador.'],
          ],
        ],
        mision: [
          'Separa las voces de dos fragmentos.',
          'La raya abre las palabras del personaje. «Que» suele anunciar el estilo indirecto.',
          'El narrador reparte el turno de palabra.',
        ],
      },
    ],
  },
};
