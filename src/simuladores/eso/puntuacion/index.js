import { lamina } from '../../../motor/dibujo.js';

const bien = (p, ops, explica) => ({ p, ops, explica });

export default {
  titulo: 'Puntuación con sentido',
  curso: '2.º a 4.º',
  texto: 'Coma, punto y coma, dos puntos, raya y comillas: cada signo dice algo.',
  cursos: {
    2: [
      'La puntuación no marca dónde respiras, sino cómo se unen las ideas. Entre el sujeto y su verbo nunca va coma, aunque el sujeto sea largo.',
      'La raya (—) introduce lo que dice un personaje y separa los comentarios del narrador: —Ven —dijo Ana—. Es tarde.',
      'Los dos puntos anuncian algo: una lista, una explicación o unas palabras exactas.',
    ],
    3: [
      'El punto y coma separa más que la coma y menos que el punto. Se usa entre oraciones muy unidas por su sentido y en listas que ya llevan comas dentro.',
      'Delante de «sin embargo», «por tanto» o «no obstante» suele ir punto o punto y coma, y detrás, coma.',
    ],
    4: [
      'Cambiar un signo puede cambiar el significado. «Los alumnos que estudiaron aprobaron» habla de algunos; «Los alumnos, que estudiaron, aprobaron», de todos.',
      'Las comillas marcan citas, títulos de cuentos o poemas, palabras de otra lengua y palabras usadas con ironía. En español se prefieren primero las angulares («») y, dentro, las inglesas (“”).',
    ],
    mas3: [
      [
        'La raya no es el guion',
        'La raya (—) es larga y se usa en los diálogos. El guion (-) es corto y une o corta palabras: teórico-práctico.',
      ],
    ],
    mas4: [
      [
        'Con otros signos',
        'El punto va siempre después de las comillas y del paréntesis de cierre. Tras «?» y «!» no se pone punto, pero sí puede ir una coma.',
      ],
    ],
  },
  dibujo: lamina('#ffedd5', d => {
    [
      [';', '#dc2626'],
      ['—', '#0369a1'],
      ['« »', '#15803d'],
    ].forEach(([t, c], i) => {
      d.caja(10 + i * 48, 22, 42, 46, '#fff', { trazo: c, g: 3, r: 4 });
      d.texto(t, 31 + i * 48, 44, 26, c);
    });
  }),
  taller: {
    pestana: 'Los signos',
    retos: [
      {
        nombre: 'Un signo, un sentido',
        tipo: 'responde',
        pide: 'Lee despacio: un signo cambia lo que se dice.',
        ayuda: [
          ['Sin comas', 'dice cuáles, entre varios'],
          ['Entre comas', 'añade un dato sobre todos'],
        ],
        preguntas: [
          bien(
            '¿En qué frase se han vendido todos los pisos?',
            ['Los pisos, que tienen terraza, se han vendido.', 'Los pisos que tienen terraza se han vendido.'],
            'Entre comas es una explicación: todos tienen terraza y todos se han vendido.',
          ),
          bien(
            '¿En qué frase te hablan a ti, Pablo?',
            ['Pablo, corre más que nadie.', 'Pablo corre más que nadie.'],
            'La coma separa a la persona a la que se llama. Sin ella, Pablo es quien corre.',
          ),
          bien(
            '¿En qué frase se pide a alguien que espere?',
            ['No, espera.', 'No espera.'],
            'La coma separa el «no» del resto: primero se niega algo y luego se pide que espere.',
          ),
          bien(
            '¿Cuál está bien puntuada?',
            [
              'Los vecinos del segundo han puesto una queja.',
              'Los vecinos del segundo, han puesto una queja.',
              'Los vecinos, del segundo han puesto una queja.',
            ],
            'Nunca va coma entre el sujeto y el verbo.',
          ),
        ],
        mision: [
          'Elige la frase que dice lo que se pide, cuatro veces.',
          'Tapa lo que va entre comas y lee el resto.',
          'Una coma puede cambiar a quién se habla y de cuántos se habla.',
        ],
      },
      {
        nombre: '¿Qué signo falta?',
        tipo: 'responde',
        pide: 'El hueco está marcado con □.',
        ayuda: [
          ['coma', 'separa partes de una oración'],
          ['punto y coma', 'une oraciones completas'],
          ['dos puntos', 'anuncian'],
        ],
        preguntas: [
          {
            cita: 'Llevo tres cosas□ agua, una linterna y una manta.',
            p: '¿Qué signo va?',
            ops: ['Dos puntos', 'Punto y coma', 'Coma'],
            explica: 'Anuncian la lista.',
          },
          {
            cita: 'Estudió mucho□ sin embargo, no aprobó.',
            p: '¿Qué signo va?',
            ops: ['Punto y coma', 'Coma', 'Dos puntos'],
            explica: 'Une dos oraciones completas, con un conector que lleva su propia coma detrás.',
          },
          {
            cita: 'Vinieron Lara, de Cádiz□ Unai, de Bilbao□ y Marc, de Girona.',
            p: '¿Qué signo va en los dos huecos?',
            ops: ['Punto y coma', 'Coma', 'Dos puntos'],
            explica: 'La lista ya lleva comas dentro. Con punto y coma se ve dónde acaba cada persona.',
          },
          {
            cita: 'Cuando llegues a casa□ llámame.',
            p: '¿Qué signo va?',
            ops: ['Coma', 'Punto y coma', 'Ninguno: no se puede poner nada'],
            explica: 'La parte que dice cuándo va delante, y se separa con coma.',
          },
          {
            cita: 'No fue un accidente□ alguien había aflojado los tornillos.',
            p: '¿Qué signo explica la causa?',
            ops: ['Dos puntos', 'Coma', 'Guion'],
            explica: 'Lo segundo explica lo primero. Una coma sola se quedaría corta.',
          },
        ],
        mision: [
          'Completa cinco frases.',
          'Mira si lo que hay a cada lado podría ir solo, con su verbo.',
          'Coma dentro de la oración; punto y coma o dos puntos, entre oraciones.',
        ],
      },
      {
        nombre: 'Un diálogo con rayas',
        tipo: 'compone',
        pide: 'Toca las piezas en orden y fíjate en los signos.',
        ayuda: [
          ['—', 'abre lo que dice el personaje'],
          ['— dijo', 'pegada al comentario del narrador'],
          ['El punto', 'va tras el comentario'],
        ],
        frases: [
          {
            pide: 'Ana dice que es tarde.',
            piezas: ['—Es tarde', '—dijo Ana.'],
            sobran: ['dijo Ana—.'],
            explica: 'Si el personaje no sigue hablando, el comentario no se cierra con raya.',
          },
          {
            pide: 'Ana habla, el narrador comenta y Ana sigue.',
            piezas: ['—Es tarde', '—dijo Ana—.', 'Vámonos.'],
            sobran: ['—dijo Ana.'],
            explica: 'Como Ana sigue hablando, el comentario se cierra con otra raya, y detrás va el punto.',
          },
          {
            pide: 'Leo hace una pregunta y el narrador dice cómo.',
            piezas: ['—¿Vienes?', '—preguntó Leo,', 'sin levantar la vista.'],
            sobran: ['—Preguntó Leo,'],
            explica: 'Tras la pregunta, «preguntó» va en minúscula, porque la frase continúa.',
          },
        ],
        mision: [
          'Construye tres intervenciones de un diálogo.',
          'Pregúntate si el personaje vuelve a hablar después del narrador.',
          'Abrir siempre; cerrar, solo si el personaje sigue.',
        ],
      },
      {
        nombre: '¿Para qué son las comillas?',
        tipo: 'clasifica',
        pide: '¿Qué hacen las comillas en cada frase?',
        cajas: [
          ['c', 'Palabras de otro'],
          ['t', 'Un título'],
          ['i', 'Ironía'],
          ['p', 'Hablar de la palabra'],
        ],
        cosas: [
          ['La alcaldesa declaró: «No habrá obras en verano».', 'c', 'son sus palabras exactas.'],
          ['Como dice mi abuela, «quien espera, desespera».', 'c', 'cita un refrán.'],
          [
            'Hemos leído «Rima LIII», de Bécquer.',
            't',
            'los poemas y cuentos sueltos van entre comillas; los libros, en cursiva.',
          ],
          ['Mi cuento preferido es «El gigante egoísta».', 't', 'es un cuento de Oscar Wilde.'],
          ['Menudo «chollo»: se rompió al segundo día.', 'i', 'quiere decir lo contrario.'],
          ['Su «ayuda» consistió en mirar cómo fregábamos.', 'i', 'no ayudó nada.'],
          ['«Murciélago» tiene las cinco vocales.', 'p', 'no habla del animal, sino de la palabra.'],
          ['No se escribe «haiga», sino «haya».', 'p', 'habla de cómo se escribe.'],
        ],
        mision: [
          'Clasifica ocho usos de las comillas.',
          'Prueba a añadir «eso que llaman» delante: si encaja, suele ser ironía.',
          'Un mismo signo hace cuatro trabajos.',
        ],
      },
    ],
  },
};
