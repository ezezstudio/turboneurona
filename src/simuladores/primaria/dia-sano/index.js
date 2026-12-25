import { lamina } from '../../../motor/dibujo.js';

const M = [
    ['ene', 'Energía', 50],
    ['sal', 'Salud', 50],
  ],
  meta = m => m.ene >= 60 && m.sal >= 70,
  fin = m =>
    meta(m)
      ? 'Te acuestas contento y con el cuerpo cuidado.'
      : m.ene < 60
        ? 'Has acabado el día sin fuerzas.'
        : 'Tu cuerpo pide que lo cuides un poco más.';

export default {
  titulo: 'Un día con energía',
  curso: '1.º a 4.º',
  texto: 'Decide qué comes, cuánto te mueves y a qué hora duermes.',
  cursos: {
    1: [
      'Tu cuerpo necesita comer bien, moverse, dormir y estar limpio.',
      'El desayuno da fuerzas para toda la mañana.',
    ],
    2: [
      'Come fruta y verdura todos los días y bebe agua. Los dulces, solo de vez en cuando.',
      'A tu edad hay que dormir unas diez horas.',
    ],
    3: [
      'Conviene moverse al menos una hora al día. Vale correr, bailar, nadar o ir a pie al colegio.',
      'Lávate las manos antes de comer y los dientes después.',
    ],
    4: [
      'La energía viene de los alimentos. Los dulces dan mucha, pero se acaba enseguida. El pan integral, la fruta y las legumbres la dan poco a poco.',
      'Las pantallas antes de dormir retrasan el sueño.',
    ],
    mas4: [
      [
        'Cinco al día',
        'Se recomiendan al menos cinco raciones entre frutas y verduras. Una ración es una manzana o un plato pequeño de ensalada.',
      ],
    ],
  },
  dibujo: lamina('#dcfce7', d => {
    d.circulo(50, 50, 20, '#dc2626');
    d.traza('M50 32c0-8 4-12 9-13', null, '#78350f', 3);
    d.traza('M53 27c6-8 14-6 16-3c-4 6-12 7-16 3z', '#15803d');
    d.circulo(112, 46, 23, '#fff', { trazo: '#1e293b', g: 3 });
    d.linea(
      [
        [112, 46],
        [112, 32],
      ],
      '#0369a1',
      3,
    );
    d.linea(
      [
        [112, 46],
        [121, 51],
      ],
      '#0369a1',
      3,
    );
  }),
  taller: {
    pestana: 'Consejos',
    retos: [
      {
        nombre: 'Un día de clase',
        tipo: 'decide',
        medidores: M,
        meta,
        fin,
        ayuda: [
          ['Dormir', '9 a 11 horas'],
          ['Moverse', '1 hora al día'],
          ['Fruta y verdura', '5 raciones'],
        ],
        mision: [
          'Pasa un día de clase con energía y salud.',
          'Mira cómo cambian los medidores después de cada decisión.',
          'Un buen día se hace con muchas decisiones pequeñas.',
        ],
        pasos: [
          {
            texto: 'Te despiertas con sueño y quedan 20 minutos.',
            ops: [
              ['Desayuno leche, pan y una pieza de fruta', { ene: 20, sal: 10 }, 'Tienes fuerzas para toda la mañana.'],
              ['Me como unas galletas corriendo', { ene: 5, sal: -10 }, 'Te da energía, pero dura muy poco.'],
              ['Me voy sin desayunar', { ene: -20, sal: -5 }, 'A media mañana te suenan las tripas.'],
            ],
          },
          {
            texto: 'En el recreo.',
            ops: [
              [
                'Juego a perseguirnos con mis amigos',
                { ene: -5, sal: 15 },
                'Te cansas un poco, pero tu corazón lo agradece.',
              ],
              ['Me quedo sentado', { sal: -5 }, 'Descansas, aunque ya llevabas toda la mañana sentado.'],
            ],
          },
          {
            texto: 'Para comer hay lentejas y ensalada.',
            ops: [
              ['Como de las dos cosas', { ene: 15, sal: 15 }, 'Las lentejas dan energía para rato.'],
              ['Solo pan y el postre', { ene: 5, sal: -10 }, 'A tu cuerpo le falta de casi todo.'],
            ],
          },
          {
            texto: 'Por la tarde tienes una hora libre.',
            ops: [
              ['Voy en bici al parque', { ene: -5, sal: 15 }, 'Has cumplido con la hora de movimiento.'],
              ['Veo la tele la hora entera', { sal: -10 }, 'Un rato está bien, pero hoy te has movido poco.'],
            ],
          },
          {
            texto: 'Son las nueve de la noche.',
            ops: [
              ['Me lavo los dientes y me acuesto', { ene: 15, sal: 10 }, 'Mañana te despertarás descansado.'],
              [
                'Juego con la tableta hasta las once',
                { ene: -25, sal: -10 },
                'La luz de la pantalla te quita el sueño.',
              ],
            ],
          },
        ],
      },
      {
        nombre: '¿Todos los días?',
        tipo: 'clasifica',
        cajas: [
          ['si', 'Todos los días'],
          ['no', 'De vez en cuando'],
        ],
        mision: [
          'Reparte los alimentos según cada cuánto se comen.',
          'Piensa si tiene mucho azúcar, sal o grasa.',
          'No hay alimentos prohibidos, pero unos se comen más que otros.',
        ],
        cosas: [
          ['Fruta', 'si', 'mejor entera que en jugo.'],
          ['Golosinas', 'no', 'son casi todo azúcar.'],
          ['Verdura', 'si', 'en la comida y en la cena.'],
          ['Agua', 'si', 'es la mejor bebida.'],
          ['Refrescos', 'no', 'llevan mucho azúcar.'],
          ['Pan integral', 'si', 'da energía que dura.'],
          ['Patatas o papas fritas de bolsa', 'no', 'tienen mucha sal y grasa.'],
          ['Yogur natural', 'si', 'tiene calcio para los huesos.'],
        ],
      },
      {
        nombre: 'Manos y dientes',
        tipo: 'ordena',
        pide: 'Ordena cómo se lavan bien las manos.',
        mision: [
          'Lávate las manos paso a paso.',
          'El jabón no sirve de nada si no frotas.',
          'Lo importante es frotar unos 20 segundos.',
        ],
        cosas: [
          ['Mojo las manos con agua', ''],
          ['Pongo jabón', ''],
          ['Froto palmas, dorso y entre los dedos', 'Unos 20 segundos.'],
          ['Aclaro con agua', ''],
          ['Me seco con una toalla limpia', ''],
        ],
      },
    ],
  },
};
