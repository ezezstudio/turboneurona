import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Movimientos literarios',
  curso: '1.º y 2.º',
  texto: 'Sitúa autores y obras, de las jarchas a la actualidad.',
  cursos: {
    1: [
      'De la Edad Media al siglo XIX. Primero la lírica popular (jarchas, cantigas, villancicos) y los cantares de gesta; después, el mester de clerecía, «El conde Lucanor» y «La Celestina», que abre la puerta al Renacimiento.',
      'El Siglo de Oro reúne a Garcilaso, los místicos, el «Lazarillo», Cervantes, Lope, Góngora, Quevedo, sor Juana y Calderón.',
      'La Ilustración prefiere la razón y el ensayo. El Romanticismo, la libertad y el sentimiento. El Realismo mira a la sociedad de su tiempo.',
    ],
    2: [
      'Del siglo XX a hoy. El modernismo busca la belleza y la musicalidad; la generación del 98 se pregunta por España; el novecentismo y las vanguardias renuevan las formas, y la generación del 27 une vanguardia y tradición.',
      'Después de la guerra, la literatura pasa por el tremendismo, la poesía desarraigada, el realismo social y, desde 1962, la experimentación con «Tiempo de silencio».',
      'En Hispanoamérica, el «boom» de los sesenta lleva al mundo a García Márquez, Cortázar, Vargas Llosa y Fuentes. Desde 1975 conviven muchas tendencias.',
    ],
    mas1: [['Mujeres del Siglo de Oro', 'María de Zayas, Teresa de Jesús, Ana Caro o sor Juana Inés de la Cruz.']],
    mas2: [
      [
        'Las Sinsombrero',
        'Ernestina de Champourcín, Concha Méndez, María Teresa León, Rosa Chacel o María Zambrano compartieron generación con los poetas del 27.',
      ],
      [
        'Premios Nobel en español',
        'Echegaray, Benavente, Gabriela Mistral, Juan Ramón Jiménez, Asturias, Aleixandre, Neruda, García Márquez, Cela, Paz y Vargas Llosa.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'De las jarchas a Galdós',
        tipo: 'ordena',
        cosas: [
          ['Jarchas', 'Desde el siglo XI'],
          ['«Cantar de mio Cid»', 'Hacia 1200'],
          ['«Libro de buen amor»', 'Siglo XIV'],
          ['«La Celestina»', '1499'],
          ['«Lazarillo de Tormes»', '1554'],
          ['Primera parte del «Quijote»', '1605'],
          ['«La vida es sueño»', '1635'],
          ['«Cartas marruecas»', '1789'],
          ['«Don Juan Tenorio»', '1844'],
          ['«Fortunata y Jacinta»', '1886-1887'],
        ],
        mision: [
          'Ordena las diez obras.',
          'La novela picaresca va antes que Cervantes, y Calderón, después.',
          'Ocho siglos de literatura en una sola línea.',
        ],
      },
      {
        nombre: 'Siglo XX',
        tipo: 'clasifica',
        cajas: [
          ['mo', 'Modernismo y 98'],
          ['27', 'Generación del 27'],
          ['po', 'Posguerra y realismo social'],
          ['bo', '«Boom» hispanoamericano'],
        ],
        cosas: [
          ['«Luces de bohemia», de Valle-Inclán', 'mo', 'De 1920: inventa el esperpento.'],
          ['«Romancero gitano», de Lorca', '27', 'De 1928.'],
          ['«Nada», de Carmen Laforet', 'po', 'Ganó el primer Premio Nadal, el de 1944.'],
          ['«Cien años de soledad»', 'bo', 'García Márquez, 1967: realismo mágico.'],
          ['«Campos de Castilla», de Machado', 'mo', 'De 1912.'],
          ['«Rayuela», de Cortázar', 'bo', 'De 1963: se puede leer en más de un orden.'],
          ['«La colmena», de Cela', 'po', 'De 1951: cientos de personajes en el Madrid de la posguerra.'],
          ['«Poeta en Nueva York», de Lorca', '27', 'Surrealismo. Se publicó en 1940, después de su muerte.'],
          ['«Historia de una escalera», de Buero Vallejo', 'po', 'Se estrenó en 1949.'],
          ['«La voz a ti debida», de Salinas', '27', 'Poesía amorosa, de 1933.'],
        ],
        mision: [
          'Clasifica las diez obras.',
          'Piensa en la fecha y en el tema: España, vanguardia, dureza o magia.',
          'Movimiento, fecha y rasgo: con eso se sitúa cualquier texto.',
        ],
      },
      {
        nombre: 'Por el estilo',
        tipo: 'clasifica',
        pide: '¿A qué movimiento corresponde cada rasgo?',
        cajas: [
          ['re', 'Renacimiento'],
          ['ba', 'Barroco'],
          ['ro', 'Romanticismo'],
          ['ra', 'Realismo'],
          ['va', 'Vanguardias'],
        ],
        cosas: [
          ['Endecasílabos, naturaleza idealizada, amor platónico y mitos', 're', 'Garcilaso.'],
          ['Hipérbatos, contrastes, desengaño y paso del tiempo', 'ba', 'Culteranismo y conceptismo.'],
          ['Cementerios, tormentas, un yo rebelde y mezcla de géneros', 'ro', 'Espronceda, Zorrilla.'],
          ['Narrador que lo sabe todo, ambientes detallados y clase media', 'ra', 'Galdós, Clarín, Pardo Bazán.'],
          ['Versos que forman un dibujo, sin puntuación', 'va', 'Caligramas y ultraísmo.'],
          [
            '«Carpe diem»: aprovecha la juventud, dicho con serenidad',
            're',
            'En el Barroco, el mismo tema se vuelve amargo.',
          ],
          ['Asociaciones libres, como en un sueño', 'va', 'Surrealismo.'],
          ['Sátira cruel y juegos de palabras con doble sentido', 'ba', 'Quevedo.'],
        ],
        mision: [
          'Clasifica los ocho rasgos.',
          'Fíjate en el tono: equilibrio, exageración, rebeldía, observación o juego.',
          'Cada movimiento contesta al que había antes.',
        ],
      },
      {
        nombre: 'Lee y sitúa',
        tipo: 'responde',
        preguntas: [
          {
            cita: 'Érase un hombre a una nariz pegado',
            p: '¿De quién es este verso y qué figura usa?',
            ops: ['Quevedo, hipérbole', 'Garcilaso, epíteto', 'Bécquer, paralelismo'],
            explica: 'Exagera hasta darle la vuelta: el hombre va pegado a la nariz.',
          },
          {
            cita: 'Verde que te quiero verde',
            p: '¿De qué obra es?',
            ops: ['«Romancero gitano»', '«Rimas»', '«Soledades»'],
            explica: 'Es el «Romance sonámbulo», de Lorca.',
          },
          {
            p: 'Un personaje va a hablar con su autor porque no quiere morir. ¿Qué obra es?',
            ops: ['«Niebla», de Unamuno', '«Nada», de Laforet', '«La Regenta», de Clarín'],
            explica: 'Unamuno la llamó «nivola».',
          },
          {
            p: 'Una mujer se siente ahogada en una ciudad de provincias, entre un cura y un seductor. ¿Qué obra es?',
            ops: ['«La Regenta», de Clarín', '«Bodas de sangre», de Lorca', '«Los pazos de Ulloa», de Pardo Bazán'],
            explica: 'Vetusta es Oviedo con otro nombre.',
          },
        ],
        mision: [
          'Contesta a las cuatro sin fallos pendientes.',
          'Busca el rasgo que solo tiene uno.',
          'Un verso o un argumento bastan para reconocer una época.',
        ],
      },
    ],
  },
  dibujo: lamina('#fce7f3', d => {
    ['#7f1d1d', '#1e3a8a', '#166534', '#92400e', '#581c87', '#0e7490'].forEach((c, i) => {
      const h = 44 + ((i * 13) % 22);
      d.caja(26 + i * 18, 78 - h, 15, h, c, { r: 2 });
      d.caja(26 + i * 18, 84 - h, 15, 3, '#fde68a');
    });
    d.caja(14, 78, 132, 5, '#78350f');
  }),
};
