import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'España antes de 1700',
  curso: '2.º',
  texto: 'De Hispania a los últimos Austrias: hitos, instituciones y textos comentados.',
  cursos: {
    2: [
      'El primer bloque de Historia de España se estudia deprisa, pero sostiene lo demás. Interesa entender procesos largos: la romanización, la formación de Al-Ándalus y de los reinos cristianos, la unión dinástica y la monarquía de los Austrias.',
      'Los Reyes Católicos no unificaron España. Unieron dos coronas en un matrimonio, y cada una conservó sus leyes, sus Cortes, su moneda y sus aduanas. Lo común fue la política exterior, la Inquisición y, poco a poco, la religión.',
      'En el siglo XVII el conde-duque de Olivares quiso que todos los reinos aportaran hombres y dinero, con la Unión de Armas. La respuesta fue la crisis de 1640.',
    ],
    mas2: [
      [
        'Pactismo y autoritarismo',
        'En la Corona de Aragón el rey pactaba con las Cortes y juraba los fueros. En Castilla tenía las manos más libres, y por eso Castilla pagó y decidió más.',
      ],
      [
        'Cómo comentar una fuente',
        'Clasifícala (tipo, autor, destinatario, fecha), resume sus ideas, sitúala en su contexto y valora su importancia. No resumas el tema sin mirar el texto.',
      ],
      [
        'Cuidado con las palabras',
        'Reconquista, unificación o decadencia son interpretaciones posteriores. Puedes usarlas, si explicas en qué sentido.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.traza(
      'M40 14H116Q124 14 124 22V72Q124 80 132 80H52Q44 80 44 72V26Q44 14 34 14Q26 14 26 24H44',
      '#fffbeb',
      '#b45309',
      2.5,
    );
    for (let i = 0; i < 5; i++) d.segmento(56, 28 + i * 9, i === 4 ? 86 : 112, 28 + i * 9, '#a8a29e', 2.5);
    d.circulo(110, 66, 9, '#b91c1c');
  }),
  taller: {
    pestana: 'Claves',
    retos: [
      {
        nombre: 'Hitos',
        tipo: 'ordena',
        pide: 'Toca los hechos en orden cronológico.',
        cosas: [
          ['Desembarco romano en Ampurias', '218 a. C. Segunda guerra púnica.'],
          ['Tercer Concilio de Toledo', '589. Los visigodos se hacen católicos con Recaredo.'],
          ['Batalla de Guadalete', '711. Cae el reino visigodo.'],
          ['Califato de Córdoba', '929. Abderramán III.'],
          ['Alfonso VI toma Toledo', '1085.'],
          ['Las Navas de Tolosa', '1212. Derrota almohade.'],
          ['Compromiso de Caspe', '1412. Los Trastámara llegan a la Corona de Aragón.'],
          ['Matrimonio de Isabel y Fernando', '1469.'],
          ['Conquista de Navarra', '1512. Se une a Castilla en 1515.'],
          ['Rebeliones de Cataluña y Portugal', '1640.'],
        ],
        mision: [
          'Ordena diez hitos, de Ampurias a 1640.',
          'Primero los siglos; después, el detalle.',
          'Con diez fechas bien puestas puedes situar todo lo demás.',
        ],
      },
      {
        nombre: 'Instituciones',
        tipo: 'clasifica',
        pide: '¿A qué ámbito pertenece cada institución?',
        cajas: [
          ['c', 'Castilla'],
          ['a', 'Corona de Aragón'],
          ['m', 'Toda la monarquía'],
          ['i', 'Al-Ándalus'],
        ],
        ayuda: [
          ['Castilla', 'el rey, con más poder propio'],
          ['Aragón', 'el rey pacta'],
        ],
        cosas: [
          ['Corregidor', 'c', 'representa al rey en las ciudades castellanas.'],
          ['Mesta', 'c', 'asociación de ganaderos con privilegios, desde 1273.'],
          ['Encomienda en América', 'c', 'las Indias se incorporaron a la Corona de Castilla.'],
          ['Justicia Mayor', 'a', 'mediaba entre el rey y los aragoneses y defendía los fueros.'],
          ['Generalitat', 'a', 'nació para cobrar los impuestos aprobados por las Cortes.'],
          ['Consolat de Mar', 'a', 'tribunal de comercio y navegación.'],
          ['Inquisición, desde los Reyes Católicos', 'm', 'actuaba en las dos coronas.'],
          ['Consejo de Estado', 'm', 'trataba la política exterior de todos los reinos.'],
          ['Cadí', 'i', 'era el juez.'],
          ['Hachib', 'i', 'era el primer ministro. Almanzor lo fue.'],
        ],
        mision: [
          'Reparte diez instituciones.',
          'La Inquisición fue de las pocas comunes a las dos coronas.',
          'Un mismo rey, instituciones distintas: eso es una monarquía compuesta.',
        ],
      },
      {
        nombre: 'La fuente habla',
        tipo: 'responde',
        pide: 'Los fragmentos están adaptados al español de hoy.',
        ayuda: [['Mira', 'quién habla, a quién y qué pide']],
        preguntas: [
          {
            cita: 'Mandamos a todos los judíos y judías que salgan de nuestros reinos antes de que acabe el mes de julio, y que no se atrevan a volver.',
            p: '¿Qué documento es?',
            ops: [
              'El edicto de Granada, de 1492',
              'El decreto de expulsión de los moriscos, de 1609',
              'Las Capitulaciones de Santa Fe, de 1492',
            ],
            explica: 'Isabel y Fernando lo firmaron el 31 de marzo de 1492. Quien se bautizaba podía quedarse.',
          },
          {
            cita: 'Que Vuestra Alteza le haga desde ahora su almirante en todas las islas y tierras que por su mano se descubran o ganen en la Mar Océana.',
            p: '¿De qué tipo es y de qué trata?',
            ops: [
              'Un acuerdo político: las Capitulaciones de Santa Fe',
              'Una crónica del viaje, escrita por un marinero',
              'Una ley de las Cortes de Castilla',
            ],
            explica: 'Es lo que Colón pactó con los Reyes Católicos en abril de 1492.',
          },
          {
            cita: 'No se contente Vuestra Majestad con ser rey de Portugal, de Aragón, de Valencia y conde de Barcelona, sino que trabaje por reducir estos reinos al estilo y leyes de Castilla.',
            p: '¿Quién lo escribe y a quién?',
            ops: ['Olivares a Felipe IV', 'Carlos I a Felipe II', 'Un procurador catalán a Felipe IV'],
            explica: 'Es el Gran Memorial de 1624, que se atribuye a Olivares. De ese plan salió la Unión de Armas.',
          },
          {
            cita: 'Los naturales de aquellas islas son personas libres. Los que los tienen como esclavos obran contra toda razón.',
            p: '¿Con qué debate se relaciona?',
            ops: [
              'El trato a los indígenas de América',
              'La expulsión de los moriscos',
              'La rebelión de los Países Bajos',
            ],
            explica:
              'Es un resumen de las ideas de Bartolomé de las Casas, no una cita literal. Influyeron en las Leyes Nuevas de 1542.',
          },
        ],
        mision: [
          'Identifica cuatro textos por sus pistas.',
          'Fíjate en los títulos que se nombran y en lo que se manda hacer.',
          'Autor, destinatario, propósito y contexto: el comentario ya está medio hecho.',
        ],
      },
      {
        nombre: 'Afina el concepto',
        tipo: 'responde',
        pide: 'Las respuestas se parecen. Elige la más precisa.',
        preguntas: [
          {
            p: '¿Qué fue la romanización?',
            ops: [
              'La adopción gradual de la lengua, el derecho y las formas de vida romanas',
              'La conquista militar de Hispania',
              'La llegada masiva de población de Roma',
            ],
            explica: 'La conquista la hizo posible, pero es un proceso cultural y social, desigual según las zonas.',
          },
          {
            p: '¿Qué unió el matrimonio de los Reyes Católicos?',
            ops: [
              'Dos coronas en una misma dinastía, con instituciones separadas',
              'Dos reinos en un solo Estado con leyes comunes',
              'Todos los reinos de la península',
            ],
            explica: 'Portugal quedó fuera, y Navarra y Granada llegaron por conquista.',
          },
          {
            p: '¿Qué eran las parias?',
            ops: [
              'Tributos que pagaban las taifas a los reinos cristianos',
              'Tierras repartidas tras la conquista',
              'Impuestos que pagaban los campesinos a su señor',
            ],
            explica: 'Dieron oro a los reinos del norte en el siglo XI.',
          },
          {
            p: '¿Qué pretendía la Unión de Armas?',
            ops: [
              'Que cada reino aportara soldados y dinero según sus recursos',
              'Unir los ejércitos de España y Francia',
              'Formar una flota contra los otomanos',
            ],
            explica:
              'Castilla no podía sostener sola la guerra. Cataluña y Portugal lo vieron como un ataque a sus fueros.',
          },
          {
            p: '¿Quiénes eran los validos?',
            ops: [
              'Personas de confianza en quienes el rey delegaba el gobierno',
              'Nobles con derecho a votar en Cortes',
              'Los virreyes de América',
            ],
            explica: 'Lerma con Felipe III y Olivares con Felipe IV son los más conocidos.',
          },
        ],
        mision: [
          'Elige la definición exacta de cinco conceptos.',
          'Descarta las que dicen más de la cuenta.',
          'En el examen, una definición precisa vale más que un párrafo vago.',
        ],
      },
    ],
  },
};
