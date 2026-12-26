import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'De tus tatarabuelos a hoy',
  curso: '6.º',
  texto: 'Dos siglos de historia de España a través de una familia y de sus cosas.',
  cursos: {
    6: [
      'El siglo XIX y el XX parecen lejanos, pero en ellos vivió tu familia. Si cuentas unos 25 o 30 años por generación, tus tatarabuelos nacieron hacia 1900.',
      'En el siglo XIX España tuvo su primera Constitución, perdió casi todas sus colonias de América y vio llegar el tren y las fábricas.',
      'En el siglo XX hubo una República, una guerra civil entre 1936 y 1939, y una dictadura hasta 1975. Desde 1978, España es una democracia.',
    ],
    mas6: [
      [
        'Fuentes',
        'Una foto, una carta o lo que cuenta una persona mayor también son fuentes de la historia. Pregunta en casa, con permiso, y apunta el año.',
      ],
      [
        'El voto',
        'Las españolas votaron por primera vez en unas elecciones generales en 1933. Durante la dictadura nadie pudo elegir al Gobierno.',
      ],
      [
        'Muchas familias se mudaron',
        'Entre 1950 y 1975 millones de personas dejaron el campo por la ciudad o por otro país de Europa. Antes, muchas habían ido a América.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    [
      [12, '#d6c3a5', '#78716c'],
      [61, '#e7e5e4', '#44403c'],
      [110, '#bae6fd', '#f97316'],
    ].forEach(([x, fondo, ropa]) => {
      d.caja(x, 18, 40, 52, '#fff', { trazo: '#92400e', g: 3 });
      d.caja(x + 4, 22, 32, 44, fondo);
      d.circulo(x + 20, 39, 8, '#fcd9b6');
      d.traza(`M${x + 7} 66Q${x + 7} 50 ${x + 20} 50Q${x + 33} 50 ${x + 33} 66Z`, ropa);
    });
  }),
  taller: {
    pestana: 'La historia',
    retos: [
      {
        nombre: 'El siglo XIX',
        tipo: 'ordena',
        pide: 'Toca los hechos del más antiguo al más reciente.',
        ayuda: [
          ['Empieza con', 'la invasión de Napoleón'],
          ['Acaba con', 'la pérdida de Cuba'],
        ],
        cosas: [
          ['Napoleón invade España', '1808. Empieza la guerra de la Independencia.'],
          ['Primera Constitución española', '1812, en Cádiz. La llamaron «la Pepa».'],
          ['Casi toda América es ya independiente', 'Hacia 1825. Quedan Cuba y Puerto Rico.'],
          ['Primer tren de la península', '1848, de Barcelona a Mataró.'],
          ['Primera República', '1873. Duró menos de dos años.'],
          ['España pierde Cuba, Puerto Rico y Filipinas', '1898, tras una guerra con Estados Unidos.'],
        ],
        mision: [
          'Ordena seis hechos del siglo XIX.',
          'La Constitución se escribió durante la guerra contra Napoleón.',
          'Fue un siglo de muchos cambios de gobierno.',
        ],
      },
      {
        nombre: 'El siglo XX',
        tipo: 'ordena',
        pide: 'Toca los hechos del más antiguo al más reciente.',
        ayuda: [
          ['1936 a 1939', 'guerra civil'],
          ['Hasta 1975', 'dictadura'],
          ['Desde 1978', 'Constitución actual'],
        ],
        cosas: [
          ['Segunda República', '1931. El rey se marcha y se elige un nuevo gobierno.'],
          ['Las mujeres votan en unas elecciones generales', '1933.'],
          ['Empieza la guerra civil', '1936. Durará casi tres años.'],
          ['Franco gobierna como dictador', 'De 1939 a 1975. No hay elecciones libres.'],
          ['Se aprueba la Constitución actual', '1978, en un referéndum.'],
          ['España entra en la Comunidad Europea', '1986, a la vez que Portugal.'],
          ['Se paga con euros', '2002. Ya es el siglo XXI.'],
        ],
        mision: [
          'Ordena siete hechos del siglo XX y el comienzo del XXI.',
          'Las mujeres votaron antes de la guerra.',
          'Tus abuelos han vivido varios de estos momentos. ¡Pregúntales!',
        ],
      },
      {
        nombre: '¿De quién era?',
        tipo: 'clasifica',
        pide: '¿Quién lo usaba cuando tenía tu edad?',
        cajas: [
          ['t', 'Tatarabuelos', 'hacia 1910'],
          ['a', 'Abuelos', 'hacia 1970'],
          ['h', 'Tú', 'ahora'],
        ],
        ayuda: [
          ['1910', 'muchas casas, sin luz ni agua'],
          ['1970', 'la tele, en blanco y negro'],
          ['Ahora', 'internet'],
        ],
        cosas: [
          ['Lámpara de aceite', 't', 'la electricidad llegaba a muy pocas casas.'],
          ['Ir a por agua a la fuente', 't', 'casi nadie tenía grifo.'],
          ['Dejar la escuela a los diez años para trabajar', 't', 'era muy corriente, sobre todo en el campo.'],
          ['Televisión en blanco y negro', 'a', 'solo había dos canales.'],
          ['Teléfono con cable y rueda', 'a', 'uno para toda la casa.'],
          ['Cintas de casete', 'a', 'para escuchar y grabar música.'],
          ['Videollamada', 'h', 'necesita internet.'],
          ['Pagar con euros', 'h', 'antes se pagaba con pesetas.'],
        ],
        mision: [
          'Reparte ocho cosas entre tres épocas.',
          'Piensa si hace falta electricidad, y después si hace falta internet.',
          'En cien años ha cambiado más la vida diaria que en los mil anteriores.',
        ],
      },
      {
        nombre: 'Una vida, muchos cambios',
        tipo: 'responde',
        pide: 'Lee lo que cuenta cada persona de una familia inventada.',
        ayuda: [['Truco', 'Busca la pista y compárala con las fechas de las otras actividades.']],
        preguntas: [
          {
            cita: 'Ayer se fue el rey. En la plaza han cambiado la bandera y todos hablan de la República.',
            p: '¿En qué año lo escribe la tatarabuela Rosa?',
            ops: ['1931', '1898', '1978'],
            explica: 'La Segunda República empezó en abril de 1931.',
          },
          {
            cita: 'En la cartilla pone cuánto pan nos toca. Mi padre no ha vuelto del frente.',
            p: '¿De cuándo habla el bisabuelo Julián?',
            ops: ['De después de la guerra civil', 'Del siglo XVIII', 'De los años noventa'],
            explica: 'En los años cuarenta la comida estaba racionada: se daba una cantidad fija por persona.',
          },
          {
            cita: 'Mis padres vendieron la casa del pueblo. Ahora vivimos en un piso y papá trabaja en una fábrica de coches.',
            p: '¿Qué cuenta la abuela Carmen?',
            ops: ['El paso del campo a la ciudad', 'La llegada del primer tren', 'La guerra contra Napoleón'],
            explica: 'Pasó en muchísimas familias entre 1950 y 1975.',
          },
          {
            cita: 'Hoy han votado mis padres. Mi madre dice que en su vida había votado algo así.',
            p: '¿Qué votaban en diciembre de 1978?',
            ops: ['La Constitución', 'La entrada en Europa', 'La primera República'],
            explica: 'Fue un referéndum: había que contestar sí o no.',
          },
        ],
        mision: [
          'Averigua de qué momento habla cada familiar.',
          'Rey que se va, comida racionada, mudanza, votación.',
          'Así trabajan los historiadores: buscan pistas y las comparan con lo que ya saben.',
        ],
      },
    ],
  },
};
