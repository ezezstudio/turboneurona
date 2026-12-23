import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Tipos de texto y modalización',
  curso: '1.º y 2.º',
  texto: 'Reconoce el tipo de texto y las marcas de quien escribe.',
  cursos: {
    1: [
      'Un texto se clasifica por cómo se organiza (narrativo, descriptivo, expositivo, argumentativo, dialogado) y por el ámbito en el que se usa (académico, periodístico, jurídico, publicitario, literario).',
      'La modalización son las marcas que deja quien escribe: adjetivos que valoran, verbos de opinión, ironía, exclamaciones, diminutivos. Cuantas más hay, más subjetivo es el texto.',
      'Un buen texto es adecuado a su situación, coherente (trata un tema y avanza) y cohesionado (sus partes están unidas por conectores, pronombres y repeticiones).',
    ],
    2: [
      'En un comentario se identifica el tema, la tesis si la hay, la estructura y los argumentos, y se explica con ejemplos del texto cómo la lengua sirve a la intención.',
      'Estructura deductiva: tesis primero. Inductiva: tesis al final. Encuadrada: al principio y al final.',
      'Para la modalización, busca léxico valorativo, modo verbal (el subjuntivo expresa deseo o duda), perífrasis («deberíamos»), adverbios («por desgracia») y primera persona.',
    ],
    mas1: [
      [
        'Noticia, crónica, columna',
        'La noticia informa. La crónica informa e interpreta desde el lugar. La columna y el editorial opinan.',
      ],
    ],
    mas2: [
      [
        'Las citas',
        'El discurso directo reproduce las palabras; el indirecto las cuenta. Elegir el verbo ya es opinar: no es lo mismo «dijo» que «admitió» o «presumió».',
      ],
      ['Resumir', 'Un resumen no copia frases ni opina, y no pasa de una cuarta parte del original.'],
    ],
  },
  taller: {
    retos: [
      {
        nombre: '¿De qué texto sale?',
        tipo: 'clasifica',
        cajas: [
          ['na', 'Narrativo'],
          ['de', 'Descriptivo'],
          ['ex', 'Expositivo'],
          ['ar', 'Argumentativo'],
          ['in', 'Instructivo'],
        ],
        cosas: [
          ['«Bajó del tren, miró a los lados y echó a correr.»', 'na', 'Acciones en orden, en pasado.'],
          [
            '«La habitación era larga y estrecha, con una sola ventana al norte.»',
            'de',
            'Dice cómo es, en imperfecto.',
          ],
          [
            '«La fotosíntesis es el proceso por el que las plantas fabrican materia orgánica.»',
            'ex',
            'Define, en presente y sin opinar.',
          ],
          ['«Por tanto, habría que ampliar el horario de las bibliotecas.»', 'ar', 'Concluye una propuesta.'],
          ['«Pulse el botón durante tres segundos.»', 'in', 'Da una orden para conseguir algo.'],
          ['«Sus ojos, grises, parecían siempre a punto de reír.»', 'de', 'Es un retrato.'],
          ['«Hay dos tipos de células: procariotas y eucariotas.»', 'ex', 'Clasifica.'],
          ['«Se dirá que es caro; más caro es no hacer nada.»', 'ar', 'Rebate una objeción.'],
        ],
        mision: [
          'Clasifica los ocho fragmentos.',
          'Pregunta qué quiere: contar, pintar, explicar, convencer o guiar.',
          'Casi ningún texto es puro: el tipo lo da lo que domina.',
        ],
      },
      {
        nombre: 'Caza la opinión',
        tipo: 'analiza',
        pide: 'Marca las huellas de quien escribe.',
        etiquetas: [
          ['v', 'Palabra que valora'],
          ['c', 'Certeza o duda'],
          ['o', 'Obligación o deseo'],
          ['p', 'Primera persona'],
        ],
        textos: [
          [
            ['Por desgracia,', 'v', 'Presenta el hecho como malo.'],
            ['el ayuntamiento ha aprobado', null],
            ['el lamentable', 'v', 'Adjetivo que juzga.'],
            ['proyecto.', null],
            ['Deberíamos', 'o', 'Perífrasis de obligación.'],
            ['protestar.', null],
          ],
          [
            ['Creo que', 'p', 'Verbo de opinión en primera persona.'],
            ['la medida', null],
            ['quizá', 'c', 'Adverbio de duda.'],
            ['llegue tarde, pero', null],
            ['ojalá', 'o', 'Expresa deseo.'],
            ['funcione.', null],
          ],
          [
            ['Sin duda,', 'c', 'Presenta como seguro lo que dice.'],
            ['este', null],
            ['espléndido', 'v', 'Valora de forma positiva.'],
            ['museo merece una visita. Nos', null],
            ['recibieron con cariño.', null],
          ],
        ],
        mision: [
          'Marca las ocho huellas.',
          'Quítalas mentalmente: lo que queda es la información.',
          'Nombrar cada marca y poner el ejemplo es justo lo que pide un comentario.',
        ],
      },
      {
        nombre: 'Une las ideas',
        tipo: 'compone',
        pide: 'Monta cada frase con el conector adecuado.',
        frases: [
          {
            pide: 'Consecuencia',
            piezas: ['No hubo acuerdo;', 'por consiguiente,', 'se repetirá la votación.'],
            sobran: ['no obstante,', 'es decir,'],
            explica: '«Por consiguiente» introduce un efecto.',
          },
          {
            pide: 'Oposición',
            piezas: ['El estudio es pequeño;', 'no obstante,', 'sus datos son fiables.'],
            sobran: ['por tanto,', 'en primer lugar,'],
            explica: '«No obstante» contradice lo que esperarías.',
          },
          {
            pide: 'Aclaración',
            piezas: ['Es una planta caduca,', 'es decir,', 'pierde las hojas en invierno.'],
            sobran: ['sin embargo,', 'además,'],
            explica: '«Es decir» lo explica con otras palabras.',
          },
          {
            pide: 'Suma de argumentos',
            piezas: ['El tren contamina menos;', 'asimismo,', 'ocupa menos espacio.'],
            sobran: ['en cambio,', 'por ejemplo,'],
            explica: '«Asimismo» añade algo en la misma dirección.',
          },
        ],
        mision: [
          'Une las cuatro parejas.',
          'Lee la relación que se pide.',
          'Los conectores son las señales de tráfico del texto.',
        ],
      },
      {
        nombre: 'Tesis y estructura',
        tipo: 'responde',
        preguntas: [
          {
            cita: 'Las aulas con más de treinta alumnos dificultan atender a cada uno. Los centros que redujeron el número mejoraron. Conviene, pues, bajar la ratio.',
            p: '¿Qué estructura tiene?',
            ops: ['Inductiva: la tesis va al final', 'Deductiva: la tesis va al principio', 'No tiene tesis'],
            explica: 'Primero da los datos y después concluye.',
          },
          {
            p: '¿Qué tipo de argumento es «los centros que redujeron el número mejoraron»?',
            ops: ['De datos o de ejemplo', 'De autoridad', 'Emocional'],
            explica: 'Se apoya en hechos, que habría que poder comprobar.',
          },
          {
            p: '¿Cuál es el tema, dicho en una frase?',
            ops: ['La conveniencia de reducir los alumnos por aula', 'Los colegios', 'Hay que construir más escuelas'],
            explica: 'El tema no es una palabra suelta ni una frase que no está en el texto.',
          },
          {
            p: 'Un titular dice «El ministro reconoce que no hay dinero». ¿Qué añade «reconoce» frente a «dice»?',
            ops: ['Da a entender que es verdad y que le cuesta decirlo', 'Nada', 'Que miente'],
            explica: 'El verbo de la cita también opina.',
          },
        ],
        mision: [
          'Contesta a las cuatro sin fallos pendientes.',
          'Busca primero la frase que se podría discutir.',
          'Tema, tesis y estructura son las tres primeras preguntas de cualquier comentario.',
        ],
      },
    ],
  },
  dibujo: lamina('#fefce8', d => {
    d.caja(30, 8, 72, 76, '#fff', { r: 3 });
    [18, 28, 38, 48, 58, 68].forEach((y, i) => {
      if (i === 2) d.caja(38, y - 4, 40, 8, '#fde047');
      if (i === 4) d.caja(54, y - 4, 38, 8, '#86efac');
      d.segmento(38, y, i === 5 ? 70 : 94, y, '#94a3b8', 2);
    });
    d.figura(
      [
        [112, 66],
        [134, 22],
        [142, 26],
        [120, 70],
        [111, 76],
      ],
      '#f97316',
    );
  }),
};
