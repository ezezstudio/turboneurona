import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Dioses y mitos',
  curso: '3.º y 4.º',
  texto: 'Reconoce a los dioses y sigue sus historias.',
  cursos: {
    3: [
      'Griegos y romanos explicaban el mundo con dioses que se enfadaban, se enamoraban y se equivocaban como las personas. Casi todos tienen dos nombres: Zeus es Júpiter; Afrodita, Venus; Atenea, Minerva.',
      'Los planetas llevan nombres de dioses romanos, y también varios días de la semana: martes, de Marte.',
    ],
    4: [
      'Un mito es un relato que da sentido a algo: el origen del mundo, las estaciones, la muerte. Los artistas los han contado una y otra vez: Velázquez, en Las hilanderas; Rubens, en Las tres Gracias.',
      'Muchos siguen en el idioma: talón de Aquiles, caja de Pandora, complejo de Edipo.',
    ],
    mas4: [
      [
        'Quién los contó',
        'Homero y Hesíodo, en griego. Ovidio, en latín: sus Metamorfosis han sido el libro de cabecera de muchos pintores.',
      ],
      ['En el Prado', 'El museo tiene Saturno devorando a su hijo, de Goya, y La fragua de Vulcano, de Velázquez.'],
    ],
  },
  dibujo: lamina('#e0e7ff', d => {
    d.traza('M0 90V70C30 52 50 62 80 56S140 48 160 66V90Z', '#94a3b8');
    d.figura(
      [
        [84, 6],
        [62, 44],
        [77, 44],
        [66, 74],
        [100, 34],
        [85, 34],
        [98, 6],
      ],
      '#fde047',
      { trazo: '#b45309', g: 2 },
    );
    d.linea(
      [
        [128, 20],
        [128, 70],
      ],
      '#0369a1',
      4,
    );
    for (const x of [118, 128, 138])
      d.linea(
        [
          [x, 14],
          [x, 30],
        ],
        '#0369a1',
        4,
      );
    d.linea(
      [
        [118, 30],
        [138, 30],
      ],
      '#0369a1',
      4,
    );
  }),
  taller: {
    pestana: 'Los dioses',
    retos: [
      {
        nombre: '¿Quién es?',
        tipo: 'responde',
        ayuda: [
          ['Zeus / Júpiter', 'rayo y águila'],
          ['Poseidón / Neptuno', 'tridente'],
          ['Atenea / Minerva', 'lechuza, casco y olivo'],
          ['Hermes / Mercurio', 'alas en los pies'],
          ['Artemisa / Diana', 'arco y luna'],
          ['Hades / Plutón', 'casco que lo hace invisible y perro de tres cabezas'],
        ],
        mision: [
          'Reconoce a seis dioses por lo que llevan.',
          'Cada uno tiene sus atributos: son como un uniforme.',
          'Así se identifican también en los cuadros y en las fuentes.',
        ],
        preguntas: [
          {
            cita: 'Está en una fuente de Madrid con un tridente y un carro de caballos marinos.',
            p: '¿Quién es?',
            ops: ['Neptuno', 'Júpiter', 'Marte'],
            explica: 'Es el dios del mar.',
          },
          {
            cita: 'Lleva casco y lanza, y la acompaña una lechuza.',
            p: '¿Quién es?',
            ops: ['Atenea', 'Artemisa', 'Afrodita'],
            explica: 'Diosa de la sabiduría y protectora de Atenas.',
          },
          {
            cita: 'Lleva sandalias con alas y una vara con dos serpientes.',
            p: '¿Quién es?',
            ops: ['Hermes', 'Apolo', 'Ares'],
            explica: 'Es el mensajero, y el dios del comercio.',
          },
          {
            cita: 'Nace de la espuma del mar sobre una concha.',
            p: '¿Quién es?',
            ops: ['Venus', 'Diana', 'Juno'],
            explica: 'Botticelli la pintó hacia 1485.',
          },
          {
            cita: 'Trabaja en una fragua y es cojo.',
            p: '¿Quién es?',
            ops: ['Vulcano', 'Baco', 'Plutón'],
            explica: 'Hefesto en griego. Hacía los rayos de Zeus.',
          },
          {
            cita: 'Toca la lira y conduce el carro del Sol.',
            p: '¿Quién es?',
            ops: ['Apolo', 'Hermes', 'Dioniso'],
            explica: 'Dios de la luz, la música y la poesía.',
          },
        ],
      },
      {
        nombre: 'Griego y romano',
        tipo: 'clasifica',
        cajas: [
          ['g', 'Nombre griego'],
          ['r', 'Nombre romano'],
        ],
        mision: [
          'Separa los nombres griegos de los romanos.',
          'Los planetas llevan los romanos.',
          'Roma adoptó los dioses griegos y les cambió el nombre.',
        ],
        cosas: [
          ['Zeus', 'g', 'en Roma, Júpiter.'],
          ['Marte', 'r', 'en Grecia, Ares.'],
          ['Afrodita', 'g', 'en Roma, Venus.'],
          ['Mercurio', 'r', 'en Grecia, Hermes.'],
          ['Dioniso', 'g', 'en Roma, Baco.'],
          ['Juno', 'r', 'en Grecia, Hera.'],
          ['Poseidón', 'g', 'en Roma, Neptuno.'],
          ['Saturno', 'r', 'en Grecia, Crono.'],
        ],
      },
      {
        nombre: 'El viaje de Ulises',
        tipo: 'ordena',
        mision: ['Ordena la Odisea.', 'Sale de Troya y termina en casa.', 'Diez años de guerra y diez de vuelta.'],
        cosas: [
          ['El caballo de madera entra en Troya', 'La idea fue suya.'],
          ['Ciega al cíclope Polifemo', 'Le dijo que se llamaba «Nadie».'],
          ['Circe convierte a sus hombres en cerdos', 'Ulises se libra gracias a una hierba.'],
          ['Se ata al mástil para oír a las sirenas', 'Sus hombres llevan cera en los oídos.'],
          ['Pasa siete años con Calipso', 'Ella le ofrece la inmortalidad y él dice que no.'],
          ['Llega a Ítaca disfrazado de mendigo', 'Lo reconoce su perro, Argos.'],
          ['Tensa el arco y vence a los pretendientes', 'Penélope los había entretenido tejiendo y destejiendo.'],
        ],
      },
      {
        nombre: 'Mitos en el idioma',
        tipo: 'responde',
        mision: [
          'Descubre qué mito hay detrás de cuatro expresiones.',
          'Recuerda cómo acaba la historia.',
          'Hablas de mitología más de lo que crees.',
        ],
        preguntas: [
          {
            p: '¿Qué es «el talón de Aquiles» de alguien?',
            ops: ['Su punto débil', 'Su mejor virtud', 'Su medio de transporte'],
            explica: 'Su madre lo sumergió en la laguna Estigia sujetándolo por el talón.',
          },
          {
            p: '¿Qué significa «abrir la caja de Pandora»?',
            ops: ['Provocar muchos males', 'Encontrar un tesoro', 'Recibir un regalo'],
            explica: 'Al abrirla salieron todos los males; dentro quedó la esperanza.',
          },
          {
            p: '¿Cómo es un trabajo «de Sísifo»?',
            ops: ['Inútil y sin fin', 'Muy bien pagado', 'De una sola tarde'],
            explica: 'Empujaba una roca cuesta arriba y siempre volvía a caer.',
          },
          {
            p: '¿Qué historia explicaba las estaciones?',
            ops: ['El rapto de Perséfone', 'La caída de Ícaro', 'El juicio de Paris'],
            explica: 'Mientras ella está en el Hades, su madre, Deméter, no deja crecer nada: es el invierno.',
          },
        ],
      },
    ],
  },
};
