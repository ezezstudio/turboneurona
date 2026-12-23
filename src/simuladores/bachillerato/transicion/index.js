import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La Transición',
  curso: '2.º',
  texto: 'Ordena el camino de la dictadura a la democracia.',
  cursos: {
    2: [
      'Franco murió el 20 de noviembre de 1975. Dos días después, Juan Carlos I fue proclamado rey. Había tres caminos: seguir igual, reformar desde las leyes de la dictadura o romper con ella.',
      'Con Adolfo Suárez, la Ley para la Reforma Política permitió desmontar el régimen desde dentro. En 1977 se legalizaron los partidos, también el comunista, y el 15 de junio hubo elecciones libres.',
      'La Constitución se aprobó en referéndum el 6 de diciembre de 1978. El golpe del 23 de febrero de 1981 fracasó, y en 1982 ganó el PSOE: la alternancia confirmó la democracia.',
    ],
    mas2: [
      [
        'No fue tranquila',
        'Hubo cientos de muertos por terrorismo (ETA, GRAPO, extrema derecha) y por violencia policial. En enero de 1977 asesinaron a los abogados de Atocha.',
      ],
      [
        'Los Pactos de la Moncloa',
        'En octubre de 1977, con una inflación de más del 20 %, Gobierno y oposición acordaron medidas económicas.',
      ],
      [
        'Un debate vivo',
        'La Ley de Amnistía de 1977 liberó a presos políticos y también impidió juzgar los crímenes de la dictadura. Hoy se sigue discutiendo.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'El camino',
        tipo: 'ordena',
        cosas: [
          ['Muere Franco', '20 de noviembre de 1975'],
          ['Suárez, presidente del Gobierno', 'Julio de 1976'],
          ['Referéndum de la Ley para la Reforma Política', 'Diciembre de 1976'],
          ['Legalización del Partido Comunista', 'Abril de 1977'],
          ['Primeras elecciones libres', '15 de junio de 1977'],
          ['Pactos de la Moncloa', 'Octubre de 1977'],
          ['Referéndum de la Constitución', '6 de diciembre de 1978'],
          ['Intento de golpe de Estado', '23 de febrero de 1981'],
          ['Victoria del PSOE', 'Octubre de 1982'],
          ['Entrada en la Comunidad Europea', '1 de enero de 1986'],
        ],
        mision: [
          'Ordena los diez hechos.',
          'No se podían hacer elecciones creíbles sin legalizar a todos los partidos.',
          'De la dictadura a Europa en diez años.',
        ],
      },
      {
        nombre: 'Tres caminos',
        tipo: 'clasifica',
        pide: '¿Qué postura defiende cada uno en 1976?',
        cajas: [
          ['in', 'Seguir igual', 'el «búnker»'],
          ['re', 'Reforma', 'cambiar desde las leyes'],
          ['ru', 'Ruptura', 'Gobierno provisional y empezar de cero'],
        ],
        cosas: [
          ['«Juramos los principios del Movimiento y hay que cumplirlos»', 'in', 'Son los inmovilistas.'],
          ['«De la ley a la ley, a través de la ley»', 're', 'La fórmula es de Torcuato Fernández-Miranda.'],
          ['«Un Gobierno provisional y Cortes constituyentes ya»', 'ru', 'Lo pedía la oposición unida.'],
          ['La Junta Democrática, con el PCE', 'ru', 'Se formó en 1974, en París.'],
          ['Adolfo Suárez', 're', 'Venía del propio régimen.'],
          ['Blas Piñar y Fuerza Nueva', 'in', 'Extrema derecha.'],
          ['La Plataforma de Convergencia, con el PSOE', 'ru', 'Se unió a la Junta en 1976: la «Platajunta».'],
          ['El rey Juan Carlos I, desde 1976', 're', 'Sustituyó a Arias Navarro por Suárez.'],
        ],
        mision: [
          'Coloca las ocho posturas.',
          'Pregúntate qué hacen con las leyes de la dictadura.',
          'Al final hubo algo intermedio: una «ruptura pactada».',
        ],
      },
      {
        nombre: 'En el lugar de Suárez',
        tipo: 'decide',
        medidores: [
          ['d', 'Democracia', 10],
          ['e', 'Calma en el Ejército', 60],
          ['o', 'Confianza de la oposición', 25],
        ],
        pasos: [
          {
            texto:
              'Otoño de 1976. Las Cortes franquistas tienen que aprobar la reforma. Muchos procuradores perderán su puesto.',
            ops: [
              [
                'Convencerlos uno a uno y presentarla como una ley más',
                { d: 20, e: -5, o: 5 },
                '425 votos a favor. Es el «haraquiri» de las Cortes.',
              ],
              ['Disolverlas por decreto', { d: 10, e: -35, o: 10 }, 'El Ejército lo ve como una traición.'],
              ['Dejar la reforma para más adelante', { o: -20 }, 'Crecen las huelgas y las manifestaciones.'],
            ],
          },
          {
            texto:
              'Enero de 1977. Pistoleros de extrema derecha matan a cinco personas en un despacho de abogados laboralistas de Atocha.',
            ops: [
              [
                'Permitir el entierro y hablar con los comunistas',
                { d: 10, o: 25, e: -5 },
                'Miles de personas desfilan en silencio. Impresiona a todo el país.',
              ],
              ['Declarar el estado de excepción', { d: -15, o: -25, e: 10 }, 'Parece una vuelta a la dictadura.'],
              ['Culpar a los dos extremos y no hacer nada', { o: -15 }, 'La oposición desconfía.'],
            ],
          },
          {
            texto: 'Abril de 1977. ¿Legalizas el Partido Comunista antes de las elecciones?',
            ops: [
              [
                'Sí, en plena Semana Santa',
                { d: 25, o: 25, e: -20 },
                'Dimite el ministro de Marina. El PCE acepta la bandera y la monarquía.',
              ],
              [
                'No, después de votar',
                { d: -10, o: -30, e: 15 },
                'La oposición dice que las elecciones no serán libres.',
              ],
              ['Que lo decida un referéndum', { d: 0, o: -10, e: -5 }, 'Se pierden meses.'],
            ],
          },
          {
            texto: 'Hay que escribir una Constitución.',
            ops: [
              [
                'Una ponencia con partidos de ideas distintas',
                { d: 30, o: 20, e: -5 },
                'Siete ponentes. La palabra clave es «consenso».',
              ],
              [
                'La escribe tu partido, que es el que ha ganado',
                { d: 10, o: -25 },
                'El siguiente Gobierno querrá cambiarla.',
              ],
              ['Mantener las Leyes Fundamentales retocadas', { d: -20, o: -30, e: 15 }, 'No es una democracia.'],
            ],
          },
        ],
        meta: m => m.d >= 80 && m.e > 15 && m.o >= 60,
        fin: m =>
          m.e <= 0
            ? 'El Ejército se levanta antes de tiempo.'
            : m.d >= 80
              ? 'Hay Constitución y elecciones libres.'
              : 'El cambio se ha quedado a medias.',
        mision: [
          'Llega a la democracia sin que se rompa nada.',
          'Cada paso gusta a unos y asusta a otros: vigila los tres medidores.',
          'El ruido de sables no desapareció: en 1981 hubo un intento de golpe.',
        ],
      },
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.figura(
      [
        [36, 46],
        [124, 46],
        [116, 82],
        [44, 82],
      ],
      '#cbd5e1',
    );
    d.caja(64, 44, 32, 5, '#334155');
    d.figura(
      [
        [66, 12],
        [98, 18],
        [92, 46],
        [68, 46],
      ],
      '#fff',
    );
    d.segmento(74, 24, 90, 27, '#94a3b8', 2);
    d.segmento(73, 31, 89, 34, '#94a3b8', 2);
  }),
};
