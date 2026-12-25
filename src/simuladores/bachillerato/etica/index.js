import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Teorías éticas en acción',
  curso: '1.º y 2.º',
  texto: 'Resuelve un caso y mira quién estaría de acuerdo contigo.',
  cursos: {
    1: [
      'Una teoría ética explica por qué algo está bien. Aristóteles mira a la persona: actúa bien quien tiene buenos hábitos, las virtudes, que suelen estar en el término medio. La meta es la vida lograda, la eudaimonía.',
      'El utilitarismo, de Bentham y Mill, mira las consecuencias: está bien lo que da más bienestar a más gente.',
      'Kant mira el deber: actúa solo según una norma que pudieras querer para todo el mundo, y no uses nunca a las personas solo como un medio.',
    ],
    2: [
      'La ética del discurso, de Apel y Habermas, dice que una norma es justa si la aceptarían todos los afectados después de dialogar en igualdad. En España la ha desarrollado Adela Cortina.',
      'La ética del cuidado, de Carol Gilligan, pone el acento en las relaciones y en la responsabilidad con quien depende de nosotros.',
      'El emotivismo de Hume dice que los juicios morales nacen del sentimiento, no de la razón. Nietzsche fue más lejos: criticó la moral tradicional por ir contra la vida.',
    ],
    mas1: [
      [
        'Formales y materiales',
        'Las éticas materiales dicen qué hay que buscar (la felicidad, el placer). La de Kant es formal: dice cómo tiene que ser una norma.',
      ],
    ],
    mas2: [
      [
        'Ética aplicada',
        'Bioética, ética de la empresa, de la inteligencia artificial o del medio ambiente: los viejos problemas en casos nuevos. Peter Singer llevó el utilitarismo a los animales.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: '¿Quién lo diría?',
        tipo: 'clasifica',
        pide: 'Ante un mismo caso, cada teoría da su razón. ¿Cuál es cuál?',
        cajas: [
          ['ar', 'Aristóteles'],
          ['ut', 'Utilitarismo'],
          ['ka', 'Kant'],
          ['di', 'Ética del discurso'],
        ],
        cosas: [
          ['«No mientas: si todos mintieran, nadie creería a nadie»', 'ka', 'La norma no se puede querer para todos.'],
          ['«Miente si así evitas más sufrimiento del que causas»', 'ut', 'Decide el resultado.'],
          [
            '«Quien se acostumbra a mentir se convierte en una mala persona»',
            'ar',
            'Las virtudes y los vicios son hábitos.',
          ],
          [
            '«Que lo decidan, hablando como iguales, todos a los que afecta»',
            'di',
            'El diálogo da validez a la norma.',
          ],
          ['«El valor está entre la cobardía y la temeridad»', 'ar', 'El término medio.'],
          ['«Nunca uses a una persona solo como herramienta»', 'ka', 'Las personas tienen dignidad, no precio.'],
          ['«Repartamos las vacunas donde salven más vidas»', 'ut', 'La mayor felicidad para el mayor número.'],
          ['«Una norma que perjudica a quien no pudo opinar no es justa»', 'di', 'Faltaba un afectado en la mesa.'],
        ],
        mision: [
          'Relaciona las ocho razones.',
          '¿Mira el carácter, el resultado, la norma o el acuerdo?',
          'Dos teorías pueden llegar a lo mismo por razones distintas.',
        ],
      },
      {
        nombre: 'El hospital',
        tipo: 'decide',
        pide: 'No hay una respuesta correcta. Los medidores dicen qué teoría estaría más de acuerdo contigo.',
        medidores: [
          ['u', 'Utilitarismo', 50],
          ['k', 'Kant', 50],
          ['a', 'Aristóteles', 50],
        ],
        pasos: [
          {
            texto:
              'Queda un respirador. Lo necesitan una persona de 30 años con muchas posibilidades y otra de 80 que llegó antes.',
            ops: [
              [
                'Dárselo a quien tiene más posibilidades',
                { u: 15, k: -5, a: 5 },
                'Maximiza los años de vida. ¿Vale menos una vida corta?',
              ],
              [
                'Dárselo a quien llegó primero',
                { k: 15, u: -10 },
                'Las dos personas tienen la misma dignidad: decide una regla igual para todas.',
              ],
              [
                'Reunir al equipo y estudiar cada caso',
                { a: 15, u: 5 },
                'La prudencia: no hay una regla que sirva siempre.',
              ],
            ],
          },
          {
            texto: 'Un paciente te pregunta si se va a morir. Su familia te ha pedido que le mientas.',
            ops: [
              ['Decirle la verdad con tacto', { k: 15, a: 10 }, 'Tiene derecho a decidir sobre su vida.'],
              ['Mentir para que esté tranquilo', { u: 10, k: -20, a: -5 }, 'Menos sufrimiento ahora. ¿Y si se entera?'],
              [
                'Preguntarle cuánto quiere saber',
                { a: 15, k: 10, u: 5 },
                'Es lo que suelen recomendar los comités de bioética.',
              ],
            ],
          },
          {
            texto:
              'Un laboratorio ofrece dinero para una planta nueva si tu hospital prueba un fármaco sin explicar bien los riesgos.',
            ops: [
              [
                'Rechazarlo',
                { k: 20, a: 10, u: -5 },
                'Sin consentimiento informado, se usa a los pacientes solo como un medio.',
              ],
              [
                'Aceptarlo: la planta salvará a muchos',
                { u: 15, k: -25, a: -10 },
                'El fin justifica los medios… ¿siempre?',
              ],
              [
                'Aceptarlo solo si se informa de todo',
                { k: 15, a: 10, u: 10 },
                'Buscas una salida que respete a las personas y también ayude.',
              ],
            ],
          },
          {
            texto: 'Has cometido un error leve. Nadie se ha dado cuenta y no ha pasado nada.',
            ops: [
              [
                'Contarlo',
                { k: 15, a: 15, u: 5 },
                'La honradez se demuestra cuando nadie mira. Y ayuda a evitar otro error.',
              ],
              ['Callarte', { k: -15, a: -15 }, '¿Querrías que todos los médicos lo hicieran?'],
              [
                'Apuntarlo sin poner tu nombre',
                { u: 10, a: -5 },
                'Sirve para prevenir. Muchos hospitales tienen un sistema así.',
              ],
            ],
          },
        ],
        meta: m => m.u >= 50 && m.k >= 50 && m.a >= 50,
        fin: m => {
          const M = Math.max(m.u, m.k, m.a);
          return M === m.k
            ? 'Has razonado sobre todo como Kant: normas y dignidad.'
            : M === m.u
              ? 'Has razonado sobre todo como los utilitaristas: consecuencias.'
              : 'Has razonado sobre todo como Aristóteles: prudencia y carácter.';
        },
        mision: [
          'Encuentra decisiones que ninguna de las tres teorías rechace: las tres en 50 o más.',
          'Las opciones que buscan una tercera vía suelen gustar a más.',
          'A veces se puede; otras hay que elegir. Lo importante es dar razones.',
        ],
      },
      {
        nombre: 'Conceptos',
        tipo: 'responde',
        preguntas: [
          {
            p: 'Un tendero no engaña a los niños para que no se corra la voz y perder clientes. Según Kant…',
            ops: ['Actúa conforme al deber, pero no por deber', 'Actúa por deber', 'Actúa contra el deber'],
            explica:
              'Hace lo correcto por interés. Para Kant, solo tiene valor moral si se hace por respeto a la norma.',
          },
          {
            p: '¿Qué le criticarías a un utilitarista puro?',
            ops: [
              'Que podría sacrificar a unos pocos por el bien de muchos',
              'Que no le importan las consecuencias',
              'Que solo piensa en sí mismo',
            ],
            explica: 'Por eso Mill insistió en proteger las libertades de cada persona.',
          },
          {
            p: '¿Por qué dice Aristóteles que «una golondrina no hace verano»?',
            ops: [
              'Porque un acto bueno no te hace virtuoso: hace falta el hábito',
              'Porque la virtud es innata',
              'Porque la felicidad es cuestión de suerte',
            ],
            explica: 'Nos hacemos justos practicando la justicia.',
          },
          {
            p: '«De que algo sea así no se sigue que deba ser así». ¿Qué falacia señala?',
            ops: ['La naturalista: pasar del ser al deber ser', 'La de autoridad', 'El falso dilema'],
            explica: 'Lo advirtió Hume. Que algo sea natural o frecuente no lo hace bueno.',
          },
        ],
        mision: [
          'Contesta a las cuatro sin fallos pendientes.',
          'Vuelve a lo que mira cada teoría.',
          'Conocer las críticas a una teoría es parte de entenderla.',
        ],
      },
    ],
  },
  dibujo: lamina('#ede9fe', d => {
    d.segmento(80, 14, 80, 78, '#4c1d95', 4);
    d.segmento(34, 24, 126, 24, '#4c1d95', 4);
    [[34], [126]].forEach(([x]) => {
      d.segmento(x, 24, x - 14, 52, '#4c1d95', 1.5);
      d.segmento(x, 24, x + 14, 52, '#4c1d95', 1.5);
      d.figura(
        [
          [x - 18, 52],
          [x + 18, 52],
          [x + 8, 62],
          [x - 8, 62],
        ],
        '#a78bfa',
      );
    });
    d.caja(60, 76, 40, 6, '#4c1d95');
  }),
};
