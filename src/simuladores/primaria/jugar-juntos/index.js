import { lamina } from '../../../motor/dibujo.js';

const M = [
  ['gan', 'Ganas de jugar', 50],
  ['ami', 'Amistad', 50],
];
const OK = m => m.gan >= 60 && m.ami >= 70;

export default {
  titulo: 'Jugar y llevarse bien',
  curso: '1.º a 3.º',
  texto: 'Descubre cómo se sienten los demás y arregla los líos del recreo.',
  cursos: {
    1: [
      'Todos sentimos alegría, tristeza, miedo o enfado. Sentirse enfadado no es malo. Pegar o insultar, sí.',
      'Hay palabras que ayudan mucho: por favor, gracias, lo siento, ¿quieres jugar?',
    ],
    2: [
      'Para arreglar un problema, primero respira. Luego di cómo te sientes: «Me he enfadado porque era mi turno». Después escucha al otro.',
      'Las normas sirven para que todos puedan jugar.',
    ],
    3: [
      'Ponerse en el lugar de otra persona se llama empatía. Pregúntate: ¿cómo me sentiría yo?',
      'Si alguien molesta a otro muchas veces y a propósito, no es una broma. Cuéntaselo a una persona mayor: eso no es ser chivato, es ayudar.',
    ],
    mas3: [
      [
        'Pedir perdón bien',
        'Di qué has hecho, di que lo sientes y piensa cómo arreglarlo. «Te he roto el dibujo. Lo siento. ¿Te ayudo a hacer otro?»',
      ],
    ],
  },
  dibujo: lamina('#fae8ff', d => {
    [
      ['#0369a1', 44, '#78350f'],
      ['#d97706', 116, '#1e293b'],
    ].forEach(([c, x, p]) => {
      d.traza(`M${x - 22} 90V74Q${x - 22} 58 ${x} 58Q${x + 22} 58 ${x + 22} 74V90Z`, c);
      d.circulo(x, 38, 19, '#fcd9b6');
      d.traza(`M${x - 20} 36Q${x - 18} 16 ${x} 16Q${x + 18} 16 ${x + 20} 36Q${x} 26 ${x - 20} 36Z`, p);
      d.circulo(x - 6, 39, 2.2, '#1e293b');
      d.circulo(x + 6, 39, 2.2, '#1e293b');
      d.traza(`M${x - 7} 46Q${x} 53 ${x + 7} 46`, null, '#dc2626', 2.5);
    });
    d.traza('M80 62C70 50 60 56 66 66C70 72 80 78 80 78C80 78 90 72 94 66C100 56 90 50 80 62Z', '#dc2626');
  }),
  taller: {
    pestana: 'Ideas',
    retos: [
      {
        nombre: '¿Cómo se siente?',
        tipo: 'clasifica',
        pide: 'Lee qué le pasa a cada uno y piensa cómo está.',
        cajas: [
          ['a', 'Alegre'],
          ['t', 'Triste'],
          ['e', 'Enfadado'],
          ['m', 'Asustado'],
        ],
        cosas: [
          ['Han invitado a Lola a un cumpleaños.', 'a', 'le gusta que cuenten con ella.'],
          ['Omar ha aprendido a nadar.', 'a', 'está orgulloso.'],
          ['El amigo de Nico se va a vivir lejos.', 't', 'lo va a echar de menos.'],
          ['Nadie juega con Eva.', 't', 'se siente sola. ¿Y si la llamas?'],
          ['Han empujado a Raúl en la fila.', 'e', 'y con razón.'],
          ['Han roto el dibujo de Sara.', 'e', 'le costó mucho hacerlo.'],
          ['Se ha ido la luz y Pau está solo.', 'm', 'la oscuridad asusta a mucha gente.'],
          ['Un perro grande corre hacia Irene.', 'm', 'aunque quiera jugar, ella no lo sabe.'],
        ],
        mision: [
          'Averigua cómo se sienten ocho niños.',
          'Imagina que te pasa a ti.',
          'Ponerte en su lugar es el primer paso para ayudar.',
        ],
      },
      {
        nombre: 'Arreglar un problema',
        tipo: 'ordena',
        pide: 'Dos amigos quieren el mismo columpio. Toca los pasos en orden.',
        cosas: [
          ['Paro y respiro', 'Con enfado no se piensa bien.'],
          ['Digo cómo me siento', '«Me he enfadado porque yo estaba esperando».'],
          ['Escucho al otro', 'A lo mejor no te había visto.'],
          ['Buscamos ideas entre los dos', 'Por turnos, o columpiarse contando hasta cincuenta.'],
          ['Elegimos una y la probamos', 'Si no funciona, se busca otra.'],
        ],
        mision: [
          'Ordena los cinco pasos para arreglar un lío.',
          'Lo primero es calmarse.',
          'Estos pasos sirven también en casa, y para los mayores.',
        ],
      },
      {
        nombre: 'El recreo',
        tipo: 'decide',
        pide: '¿Qué haces tú? Elige y mira qué pasa.',
        medidores: M,
        meta: OK,
        fin: m =>
          OK(m) ? '¡Qué buen recreo! Mañana quieren jugar otra vez contigo.' : 'Hoy el recreo no ha salido muy bien.',
        pasos: [
          {
            texto: 'Hay partido. Una niña nueva mira desde la valla.',
            ops: [
              ['Le digo: «¿Quieres jugar?»', { gan: 10, ami: 15 }, 'Sonríe y entra corriendo.'],
              ['Sigo jugando', { gan: 5, ami: -10 }, 'Se queda sola todo el recreo.'],
            ],
          },
          {
            texto: 'Tropiezas con Hugo y se cae.',
            ops: [
              ['Le ayudo y le digo «lo siento»', { ami: 15 }, 'Se levanta. No ha sido nada.'],
              ['Digo que ha sido culpa suya', { gan: -10, ami: -15 }, 'Hugo se enfada y deja de jugar.'],
            ],
          },
          {
            texto: 'Tu equipo pierde.',
            ops: [
              ['Digo: «¡Buen partido!»', { gan: 10, ami: 10 }, 'Los dos equipos se dan la mano.'],
              ['Me voy enfadado', { gan: -15, ami: -10 }, 'Mañana no saben si llamarte.'],
              ['Digo que han hecho trampas', { gan: -10, ami: -15 }, 'Empieza una discusión.'],
            ],
          },
        ],
        mision: [
          'Consigue Ganas en 60 o más y Amistad en 70 o más.',
          'Piensa en cómo se sienten los demás.',
          'Con tres gestos pequeños, el recreo cambia entero.',
        ],
      },
      {
        nombre: '¿Broma o no?',
        tipo: 'responde',
        pide: 'Lee y elige lo mejor.',
        preguntas: [
          {
            p: 'Tu amiga se ríe con tu broma. Tú también.',
            ops: ['Es una broma: os reís los dos', 'No es una broma'],
            explica: 'Una broma es de verdad cuando se ríen todos.',
          },
          {
            p: 'Todos los días le esconden el estuche a Leo. Leo ya no se ríe.',
            ops: ['No es una broma: hay que pararlo', 'Es una broma', 'Es un juego de esconder'],
            explica: 'Pasa muchas veces y a él le hace daño.',
          },
          {
            p: 'Ves que se ríen de una compañera. ¿Qué haces?',
            ops: ['Me pongo a su lado y aviso a la profesora', 'Me río también', 'Hago como que no lo veo'],
            explica: 'Quien mira también puede ayudar.',
          },
          {
            p: 'Un amigo te pide que le hagas daño a otro.',
            ops: ['Le digo que no', 'Lo hago para que siga siendo mi amigo'],
            explica: 'Un buen amigo no te pide eso.',
          },
        ],
        mision: [
          'Contesta a cuatro situaciones.',
          'Pregúntate: ¿se ríen todos?',
          'Decir «para» y pedir ayuda es de valientes.',
        ],
      },
    ],
  },
};
