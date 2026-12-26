import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Convencer con razones',
  curso: '3.º y 4.º',
  texto: 'Encuentra la tesis, reconoce los argumentos y caza las trampas.',
  cursos: {
    3: [
      'Argumentar es dar razones para que otra persona acepte una idea. Esa idea se llama tesis y se puede decir en una sola frase.',
      'Hay varios tipos de argumentos: datos, ejemplos, la opinión de quien sabe del tema, comparaciones y causas. Cuanto más se pueda comprobar uno, más fuerte es.',
    ],
    4: [
      'Un buen texto también se ocupa de lo que piensan los demás. Presentas el argumento contrario y respondes: es la refutación.',
      'Una falacia parece una razón y no lo es. Las más corrientes: atacar a la persona, decir que todo el mundo lo hace, deformar lo que ha dicho el otro o hacer creer que solo hay dos salidas.',
      'La estructura puede empezar por la tesis (deductiva), acabar en ella (inductiva) o ponerla al principio y al final (encuadrada).',
    ],
    mas3: [
      [
        'Hecho y opinión',
        '«El recreo dura media hora» se puede comprobar. «El recreo es corto» es una opinión. Los hechos apoyan opiniones, no las sustituyen.',
      ],
    ],
    mas4: [
      [
        'La autoridad, en su tema',
        'Una médica es una buena fuente sobre vacunas. Un futbolista famoso, no. Es un argumento de autoridad mal usado.',
      ],
      [
        'Uno no es ninguno',
        'Que a tu primo le fuera bien no demuestra que le vaya bien a todo el mundo. Un ejemplo ilustra; los datos de muchos casos prueban.',
      ],
    ],
  },
  dibujo: lamina('#dcfce7', d => {
    d.segmento(80, 16, 80, 76, '#475569', 5);
    d.segmento(32, 32, 128, 22, '#475569', 5);
    d.caja(62, 74, 36, 7, '#475569', { r: 2 });
    d.traza('M14 52H50A18 14 0 0 1 14 52Z', '#0369a1');
    d.linea(
      [
        [14, 52],
        [32, 32],
        [50, 52],
      ],
      '#94a3b8',
      2,
    );
    d.traza('M110 42H146A18 14 0 0 1 110 42Z', '#d97706');
    d.linea(
      [
        [110, 42],
        [128, 22],
        [146, 42],
      ],
      '#94a3b8',
      2,
    );
    for (let i = 0; i < 3; i++) d.caja(20 + i * 8, 40, 7, 11, '#15803d', { r: 1 });
  }),
  taller: {
    pestana: 'Razones',
    retos: [
      {
        nombre: 'Las partes del texto',
        tipo: 'analiza',
        etiquetas: [
          ['t', 'Tesis'],
          ['a', 'Argumento'],
          ['c', 'Lo que dirán en contra'],
          ['r', 'Respuesta'],
        ],
        ayuda: [
          ['Tesis', 'lo que se quiere defender'],
          ['Argumento', 'una razón'],
          ['En contra', 'suele empezar por «hay quien dice»'],
          ['Respuesta', 'por qué eso no basta'],
        ],
        textos: [
          [
            ['El instituto debería tener un huerto.', 't', 'Es la idea que se defiende.'],
            ['Se aprende biología con las manos, y no solo en el libro.', 'a', 'Primera razón.'],
            ['Además, lo que se cosecha puede ir al comedor.', 'a', '«Además» suma otra razón.'],
            ['Hay quien dice que en verano nadie lo cuidaría.', 'c', 'Presenta la objeción.'],
            [
              'Pero un riego automático y dos familias voluntarias bastan para julio y agosto.',
              'r',
              'Contesta con una solución concreta.',
            ],
          ],
          [
            [
              'En mi calle han talado seis árboles y este verano se han medido tres grados más en la acera.',
              'a',
              'Empieza por un dato.',
            ],
            ['Los comercios, además, se quejan de que nadie pasea a mediodía.', 'a', 'Añade una consecuencia.'],
            ['Es cierto que las raíces rompían el suelo,', 'c', 'Reconoce una razón contraria.'],
            ['aunque hay especies cuyas raíces no levantan la acera.', 'r', 'Y le da respuesta.'],
            ['Por eso hay que volver a plantar árboles.', 't', 'La tesis llega al final: es una estructura inductiva.'],
          ],
        ],
        mision: [
          'Encuentra las partes de dos textos.',
          'La tesis no siempre va la primera.',
          'Tesis, razones, objeción y respuesta: ese es el esqueleto.',
        ],
      },
      {
        nombre: 'Tipos de argumento',
        tipo: 'clasifica',
        pide: 'La tesis es «Hay que dormir más». ¿Qué tipo de argumento es cada uno?',
        cajas: [
          ['d', 'Datos'],
          ['a', 'Autoridad'],
          ['e', 'Ejemplo'],
          ['n', 'Comparación'],
        ],
        cosas: [
          [
            'En una encuesta en el centro, siete de cada diez duermen menos de ocho horas.',
            'd',
            'da una cifra que se puede comprobar.',
          ],
          [
            'La nota media sube medio punto en quienes duermen nueve horas, según el estudio que hicimos.',
            'd',
            'es una medida. Ojo: falta saber si el sueño es la causa.',
          ],
          [
            'Las asociaciones de pediatría recomiendan de ocho a diez horas a los adolescentes.',
            'a',
            'habla quien sabe del tema.',
          ],
          ['Según una neuróloga del hospital, al dormir se fijan los recuerdos.', 'a', 'es una experta en ese asunto.'],
          ['Mi prima dejó el móvil fuera del cuarto y ahora se levanta sin despertador.', 'e', 'es un caso concreto.'],
          ['El martes, tras el concierto, media clase se durmió en Historia.', 'e', 'ilustra, aunque no prueba.'],
          ['El cerebro sin dormir es como un móvil al 5 % de batería.', 'n', 'explica una cosa con otra.'],
          [
            'Nadie entrena sin descansar los músculos. ¿Por qué con la cabeza sí?',
            'n',
            'compara el cuerpo y la mente.',
          ],
        ],
        mision: [
          'Clasifica ocho argumentos.',
          'Busca una cifra, un nombre de especialista, un caso o un «como».',
          'Mezclar varios tipos convence más que repetir uno.',
        ],
      },
      {
        nombre: 'Caza la trampa',
        tipo: 'responde',
        pide: 'Todas estas razones fallan. ¿Por qué?',
        ayuda: [
          ['Ataque personal', 'critica a quien habla'],
          ['Mayoría', 'lo hace todo el mundo'],
          ['Muñeco de paja', 'deforma lo que dijo el otro'],
          ['Falso dilema', 'solo ofrece dos salidas'],
          ['Generalizar', 'de un caso saca una regla'],
        ],
        preguntas: [
          {
            cita: '«¿Que hay que reciclar? ¿Y lo dices tú, que suspendiste Matemáticas?»',
            p: '¿Qué trampa es?',
            ops: ['Ataque personal', 'Falso dilema', 'Generalizar'],
            explica: 'Su nota no tiene nada que ver con si reciclar es útil.',
          },
          {
            cita: '«O nos dejan el móvil en clase, o es que no se fían de nosotros».',
            p: '¿Qué trampa es?',
            ops: ['Falso dilema', 'Mayoría', 'Muñeco de paja'],
            explica: 'Puede haber otras razones, y otras soluciones.',
          },
          {
            cita: '—Habría que comer menos carne. —O sea, que quieres prohibir las hamburguesas a todo el mundo.',
            p: '¿Qué trampa es?',
            ops: ['Muñeco de paja', 'Ataque personal', 'Generalizar'],
            explica: 'Nadie ha hablado de prohibir. Es más fácil rebatir una versión exagerada.',
          },
          {
            cita: '«Mi abuelo fumó toda la vida y llegó a los noventa. El tabaco no es para tanto».',
            p: '¿Qué trampa es?',
            ops: ['Generalizar a partir de un caso', 'Falso dilema', 'Mayoría'],
            explica: 'Un caso no anula los datos de millones de personas.',
          },
          {
            cita: '«Es la mejor serie: la ha visto todo el mundo».',
            p: '¿Qué trampa es?',
            ops: ['Apelar a la mayoría', 'Ataque personal', 'Muñeco de paja'],
            explica: 'Que algo sea popular no lo hace mejor ni verdadero.',
          },
        ],
        mision: [
          'Descubre cinco falacias.',
          'Pregunta: ¿esto habla del tema o se va a otra parte?',
          'Ponerle nombre a la trampa ayuda a no caer en ella.',
        ],
      },
      {
        nombre: '¿Cuál es más fuerte?',
        tipo: 'responde',
        pide: 'Elige el argumento que mejor apoya la tesis.',
        preguntas: [
          {
            p: 'Tesis: hay que ampliar el horario de la biblioteca.',
            ops: [
              'En época de exámenes se queda gente fuera cada tarde: la semana pasada, 23 personas.',
              'A mí me gusta mucho leer.',
              'Las bibliotecas son importantes desde siempre.',
            ],
            explica: 'Es concreto, se puede comprobar y va directo a la tesis.',
          },
          {
            p: 'Tesis: el parque necesita más papeleras.',
            ops: [
              'Hay dos papeleras para todo el parque, y las dos se llenan antes del mediodía.',
              'La gente es muy sucia.',
              'En otros países hay de todo.',
            ],
            explica: 'Señala el problema que la propuesta arregla.',
          },
          {
            p: '¿Cómo respondes a «ampliar el horario cuesta dinero»?',
            ops: [
              'Es verdad. Por eso propongo solo las cuatro semanas de exámenes.',
              'Eso lo dices porque no estudias.',
              'El dinero no es importante.',
            ],
            explica: 'Reconoces la razón del otro y ajustas tu propuesta. Eso convence.',
          },
          {
            p: '¿Qué cierre es mejor?',
            ops: [
              'Con dos horas más durante cuatro semanas, nadie se quedaría en la calle con los apuntes.',
              'Y eso es todo lo que tenía que decir.',
              'Quien no esté de acuerdo no lo ha entendido.',
            ],
            explica: 'Recoge la propuesta y deja una imagen clara.',
          },
        ],
        mision: [
          'Elige las cuatro mejores razones.',
          'Concreto, comprobable y sobre el tema.',
          'Respetar a quien piensa distinto también es una forma de convencer.',
        ],
      },
    ],
  },
};
