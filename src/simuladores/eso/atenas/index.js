import { lamina } from '../../../motor/dibujo.js';

const M = [
  ['ate', 'Atenas', 50],
  ['apo', 'Tu apoyo', 50],
];

export default {
  titulo: 'Una asamblea en Atenas',
  curso: '1.º',
  texto: 'Vota en la asamblea y descubre quién podía decidir y quién no.',
  cursos: {
    1: [
      'En la Atenas del siglo V a. C., los ciudadanos votaban directamente las leyes en la asamblea, la ekklesía. Es una democracia directa: hoy, en cambio, elegimos representantes.',
      'Pero solo eran ciudadanos los hombres adultos hijos de atenienses. No votaban las mujeres, los extranjeros (metecos) ni las personas esclavizadas.',
    ],
    mas1: [
      [
        'El sorteo',
        'Muchos cargos se elegían por sorteo entre los ciudadanos, y se pagaba un sueldo para que los pobres también pudieran participar.',
      ],
      [
        'El ostracismo',
        'Una vez al año se podía votar para desterrar diez años a alguien demasiado poderoso. Se escribía su nombre en un trozo de cerámica, el óstrakon.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.traza('M0 90V66C40 54 120 54 160 66V90Z', '#fde68a');
    for (let i = 0; i < 9; i++) {
      d.circulo(14 + i * 16.5, 66 - 5 * Math.sin((i / 8) * 3.14), 5, ['#dc2626', '#0369a1', '#15803d'][i % 3]);
      d.linea(
        [
          [14 + i * 16.5, 70 - 5 * Math.sin((i / 8) * 3.14)],
          [14 + i * 16.5, 84],
        ],
        '#fff',
        8,
      );
    }
    d.figura(
      [
        [52, 30],
        [80, 14],
        [108, 30],
      ],
      '#64748b',
    );
    d.caja(54, 31, 52, 4, '#94a3b8');
    for (let i = 0; i < 5; i++) d.caja(57 + i * 10, 36, 5, 15, '#cbd5e1');
  }),
  taller: {
    pestana: 'Atenas',
    retos: [
      {
        nombre: 'La asamblea',
        tipo: 'decide',
        medidores: M,
        meta: m => m.ate >= 65 && m.apo >= 55,
        fin: m =>
          m.ate >= 65 && m.apo >= 55
            ? 'Atenas sale reforzada y los ciudadanos te siguen escuchando.'
            : m.ate < 65
              ? 'Has contentado a la asamblea, pero la ciudad está peor.'
              : 'La ciudad mejora, pero la asamblea ya no te apoya.',
        mision: [
          'Convence a la asamblea sin perjudicar a la ciudad.',
          'Lo que más aplauden no siempre es lo mejor.',
          'Los griegos ya tenían una palabra para quien solo busca aplausos: demagogo.',
        ],
        pasos: [
          {
            texto: 'Año 483 a. C. Se ha encontrado plata en las minas de Laurión. ¿Qué propones?',
            ops: [
              [
                'Construir barcos de guerra',
                { ate: 25, apo: -10 },
                'Lo propuso Temístocles. Tres años después, esos barcos derrotaron a los persas en Salamina.',
              ],
              [
                'Repartirla entre los ciudadanos',
                { ate: -10, apo: 20 },
                'Diez dracmas para cada uno. Te aplauden, pero los persas se acercan.',
              ],
            ],
          },
          {
            texto: 'Los ciudadanos pobres no pueden dejar de trabajar para ir a los tribunales.',
            ops: [
              [
                'Pagarles un sueldo por asistir',
                { ate: 15, apo: 15 },
                'Lo hizo Pericles. Ahora participa mucha más gente.',
              ],
              ['Que vayan los que puedan', { ate: -10, apo: -5 }, 'Los tribunales quedan en manos de los ricos.'],
            ],
          },
          {
            texto: 'Un general muy popular reúne cada vez más poder.',
            ops: [
              [
                'Votar si se le destierra',
                { ate: 10, apo: -5 },
                'Es el ostracismo: diez años fuera, sin perder sus bienes.',
              ],
              ['Dejarlo mandar, que lo hace bien', { ate: -20, apo: 10 }, 'Así empezaban las tiranías.'],
            ],
          },
          {
            texto: 'Un meteco rico pide votar: lleva treinta años en Atenas y paga impuestos.',
            ops: [
              [
                'Decir que no, como manda la ley',
                { apo: 10, ate: -5 },
                'La asamblea aplaude. Él seguirá pagando sin poder votar.',
              ],
              [
                'Proponer que se acepte',
                { apo: -15, ate: 10 },
                'Casi nadie te apoya: la ciudadanía era un privilegio.',
              ],
            ],
          },
        ],
      },
      {
        nombre: '¿Quién votaba?',
        tipo: 'clasifica',
        cajas: [
          ['si', 'Podía votar'],
          ['no', 'No podía'],
        ],
        mision: [
          'Di quién podía votar en la asamblea.',
          'Había que cumplir tres condiciones: hombre, adulto e hijo de atenienses.',
          'Votaba quizá una de cada seis o siete personas.',
        ],
        cosas: [
          ['Un campesino ateniense de 40 años', 'si', 'ser pobre no lo impedía.'],
          ['La esposa de Pericles', 'no', 'ninguna mujer votaba.'],
          ['Un alfarero ateniense', 'si', 'tenía el mismo voto que un rico.'],
          ['Un comerciante de Corinto que vive en Atenas', 'no', 'era un meteco.'],
          ['Un minero esclavizado', 'no', 'ni siquiera era libre.'],
          ['El hijo de un ateniense, de 12 años', 'no', 'no era mayor de edad.'],
          ['Un noble ateniense', 'si', 'contaba como uno más.'],
        ],
      },
      {
        nombre: 'Entonces y ahora',
        tipo: 'responde',
        mision: [
          'Compara la democracia de Atenas con la nuestra.',
          'Busca en qué se parecen y en qué no.',
          'Es la misma palabra, pero significa cosas muy distintas.',
        ],
        preguntas: [
          {
            p: '¿Cómo se aprobaba una ley en Atenas?',
            ops: ['La votaban los ciudadanos en persona', 'La votaban unos diputados', 'La decidía un rey'],
            explica: 'Hoy la votan nuestros representantes en las Cortes.',
          },
          {
            p: '¿Qué derecho tenemos hoy que allí faltaba?',
            ops: ['El voto de las mujeres', 'La votación por mayoría', 'La libertad de hablar en la asamblea'],
            explica: 'En España, las mujeres votaron en unas generales por primera vez en 1933.',
          },
          {
            p: '¿Qué se hacía por sorteo?',
            ops: ['Elegir muchos cargos públicos', 'Decidir las guerras', 'Repartir las tierras cada año'],
            explica: 'Hoy en España se elige así a los miembros de las mesas electorales y de los jurados.',
          },
        ],
      },
    ],
  },
};
