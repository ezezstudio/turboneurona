import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Las primeras civilizaciones',
  curso: '1.º',
  texto: 'Distingue Mesopotamia, Egipto, Grecia y Roma por lo que dejaron.',
  cursos: {
    1: [
      'Las primeras civilizaciones nacieron junto a grandes ríos: Mesopotamia, entre el Tigris y el Éufrates, y Egipto, junto al Nilo. Allí aparecieron las ciudades, los Estados y la escritura, hace más de 5.000 años.',
      'Grecia nos dejó la democracia, la filosofía y el teatro. Roma, el derecho, las calzadas y la lengua de la que viene el español.',
    ],
    mas1: [
      [
        'Escribir para contar',
        'Las primeras tablillas de Mesopotamia no son poemas: son cuentas de grano y de ovejas.',
      ],
      [
        'La piedra de Rosetta',
        'Tiene el mismo texto en jeroglíficos, en demótico y en griego. Con ella, Champollion descifró los jeroglíficos en 1822.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.figura(
      [
        [4, 78],
        [42, 22],
        [80, 78],
      ],
      '#d97706',
    );
    d.figura(
      [
        [42, 22],
        [80, 78],
        [54, 78],
      ],
      '#b45309',
    );
    d.figura(
      [
        [92, 36],
        [122, 20],
        [152, 36],
      ],
      '#64748b',
    );
    d.caja(94, 37, 56, 5, '#94a3b8');
    for (let i = 0; i < 4; i++) d.caja(98 + i * 14, 44, 7, 28, '#cbd5e1');
    d.caja(90, 73, 64, 6, '#64748b');
  }),
  taller: {
    pestana: 'Cuatro mundos',
    retos: [
      {
        nombre: '¿De quién es?',
        tipo: 'clasifica',
        ayuda: [
          ['Mesopotamia', 'barro y dos ríos'],
          ['Egipto', 'faraones y Nilo'],
          ['Grecia', 'polis'],
          ['Roma', 'imperio y derecho'],
        ],
        cajas: [
          ['m', 'Mesopotamia'],
          ['e', 'Egipto'],
          ['g', 'Grecia'],
          ['r', 'Roma'],
        ],
        mision: [
          'Reparte diez huellas entre cuatro civilizaciones.',
          'Fíjate en el material y en para qué servía.',
          'Todas dejaron algo que seguimos usando.',
        ],
        cosas: [
          ['Zigurat de ladrillo', 'm', 'es un templo escalonado.'],
          ['Escritura cuneiforme', 'm', 'se hacía con una caña en barro.'],
          ['Pirámide de Guiza', 'e', 'es la tumba de un faraón.'],
          ['Momias', 'e', 'creían en otra vida.'],
          ['Partenón', 'g', 'está dedicado a Atenea.'],
          ['Juegos Olímpicos', 'g', 'empezaron en Olimpia en 776 a. C.'],
          ['Acueducto', 'r', 'llevaba agua a las ciudades.'],
          ['Código de Hammurabi', 'm', 'es una de las leyes escritas más antiguas.'],
          ['Coliseo', 'r', 'cabían unas 50.000 personas.'],
          ['Tragedias de Sófocles', 'g', 'el teatro nació allí.'],
        ],
      },
      {
        nombre: 'En el mapa',
        tipo: 'senala',
        mapa: [-12, 49, 52, 21],
        ayuda: [
          ['Roma', 'en Italia'],
          ['Atenas', 'en Grecia'],
          ['Babilonia', 'entre los dos ríos'],
          ['Menfis y Tebas', 'junto al Nilo'],
        ],
        puntos: [
          ['Roma', 12.5, 41.9, 'capital del Imperio.'],
          ['Atenas', 23.7, 38, 'la polis de la democracia.'],
          ['Babilonia', 44.4, 32.5, 'junto al Éufrates.'],
          ['Tebas', 32.6, 25.7, 'cerca están las tumbas del Valle de los Reyes.'],
          ['Alejandría', 29.9, 31.2, 'la fundó Alejandro Magno.'],
          ['Cartago', 10.3, 36.9, 'la gran rival de Roma.'],
          ['Emérita Augusta', -6.3, 38.9, 'hoy es Mérida.'],
        ],
        mision: [
          'Sitúa siete ciudades de la Antigüedad.',
          'Todas menos una están cerca del Mediterráneo.',
          'El Mediterráneo era una carretera: comunicaba a todos.',
        ],
      },
      {
        nombre: 'Orden en el tiempo',
        tipo: 'ordena',
        pide: 'De lo más antiguo a lo más reciente.',
        mision: [
          'Ordena siete hechos de la Antigüedad.',
          'Antes de Cristo, los números grandes son más antiguos.',
          'Entre las pirámides y Cleopatra pasó más tiempo que entre Cleopatra y nosotros.',
        ],
        cosas: [
          ['Primeras tablillas con escritura', 'Hacia el 3300 a. C.'],
          ['Gran Pirámide', 'Hacia el 2560 a. C.'],
          ['Código de Hammurabi', 'Hacia el 1750 a. C.'],
          ['Democracia en Atenas', 'Reformas de Clístenes, 508 a. C.'],
          ['Imperio de Alejandro', '336 a 323 a. C.'],
          ['Augusto, primer emperador', '27 a. C.'],
          ['Caída del Imperio romano de Occidente', '476 d. C.'],
        ],
      },
    ],
  },
};
