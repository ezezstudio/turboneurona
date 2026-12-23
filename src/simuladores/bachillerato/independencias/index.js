import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La descolonización',
  curso: '1.º',
  texto: 'Sitúa y ordena el fin de los imperios coloniales.',
  cursos: {
    1: [
      'Entre 1945 y 1975, casi todas las colonias de Asia y África se hicieron independientes. En 1945 había unos 50 Estados en la ONU; hoy son 193.',
      'Las potencias europeas habían quedado débiles después de la guerra. Estados Unidos y la URSS estaban, por motivos distintos, en contra de los viejos imperios. Y crecieron los movimientos nacionalistas.',
      'Unas independencias se negociaron y otras costaron guerras largas, como Indochina, Argelia o Angola. Las fronteras heredadas, trazadas sin contar con los pueblos, y la dependencia económica dejaron muchos conflictos.',
    ],
    mas1: [
      ['El año de África', 'En 1960 se independizaron 17 países africanos.'],
      [
        'Neocolonialismo',
        'Un país puede ser independiente y seguir atado: vende materias primas baratas, compra productos caros y debe dinero.',
      ],
      [
        'España',
        'Guinea Ecuatorial fue independiente en 1968. España dejó el Sáhara Occidental en 1975-76, y su situación sigue sin resolverse.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'En el mapa',
        tipo: 'senala',
        mapa: [-20, 40, 125, -36],
        puntos: [
          [
            'India y Pakistán, 1947',
            78,
            22,
            'Eran del Reino Unido. La partición causó cientos de miles de muertos y millones de desplazados.',
          ],
          [
            'Indonesia, 1945-1949',
            110,
            -4,
            'Proclamó su independencia en 1945, y los Países Bajos la reconocieron en 1949.',
          ],
          ['Vietnam, 1954', 106, 16, 'Francia se fue tras la derrota de Dien Bien Phu, y el país quedó dividido.'],
          ['Ghana, 1957', -1, 8, 'Fue de los primeros países del África negra, con Nkrumah.'],
          ['Argelia, 1962', 3, 28, 'Después de ocho años de guerra con Francia.'],
          ['Congo, 1960', 23, -3, 'Era de Bélgica. Lumumba fue asesinado a los pocos meses.'],
          ['Angola, 1975', 17, -12, 'Portugal se retiró después de la Revolución de los Claveles.'],
          ['Kenia, 1963', 38, 0, 'Antes hubo una dura represión británica del movimiento mau mau.'],
        ],
        mision: [
          'Señala los ocho países.',
          'Los de Asia fueron los primeros.',
          'Dos olas: Asia entre 1945 y 1954 y África sobre todo desde 1957.',
        ],
      },
      {
        nombre: 'El orden',
        tipo: 'ordena',
        cosas: [
          ['Independencia de la India', '1947'],
          ['Derrota francesa en Dien Bien Phu', '1954'],
          ['Conferencia de Bandung', '1955'],
          ['Independencia de Ghana', '1957'],
          ['El «año de África»', '1960'],
          ['Independencia de Argelia', '1962'],
          ['Independencia de Angola y Mozambique', '1975'],
          ['Primeras elecciones sin apartheid en Sudáfrica', '1994'],
        ],
        mision: [
          'Ordena los ocho hechos.',
          'Asia, luego el norte y el centro de África, y por último las colonias portuguesas.',
          'Portugal, una dictadura hasta 1974, fue de las últimas potencias en marcharse.',
        ],
      },
      {
        nombre: 'Negociar o luchar',
        tipo: 'clasifica',
        cajas: [
          ['ne', 'Sobre todo negociada'],
          ['gu', 'Con una guerra larga'],
        ],
        cosas: [
          ['Ghana', 'ne', 'El Reino Unido la preparó con elecciones.'],
          ['Argelia', 'gu', 'De 1954 a 1962. Vivía allí cerca de un millón de europeos.'],
          ['Vietnam', 'gu', 'Contra Francia y, luego, contra Estados Unidos.'],
          ['Senegal', 'ne', 'Con Senghor, dentro de los acuerdos con Francia.'],
          ['Angola', 'gu', 'La guerra contra Portugal empezó en 1961.'],
          ['Marruecos', 'ne', 'En 1956 Francia y España reconocieron su independencia.'],
          ['Indonesia', 'gu', 'Cuatro años contra los Países Bajos.'],
          ['Guinea Ecuatorial', 'ne', 'España aceptó la independencia en 1968, con presión de la ONU.'],
        ],
        mision: [
          'Clasifica los ocho casos.',
          'Donde vivían muchos colonos europeos o había mucho en juego, solió haber guerra.',
          'Incluso las negociadas tuvieron tensión y represión.',
        ],
      },
      {
        nombre: 'Por qué y para qué',
        tipo: 'responde',
        preguntas: [
          {
            p: '¿Qué defendía Gandhi?',
            ops: [
              'La resistencia sin violencia y la desobediencia civil',
              'La guerra de guerrillas',
              'Seguir dentro del Imperio británico',
            ],
            explica: 'La Marcha de la Sal, en 1930, es el mejor ejemplo.',
          },
          {
            p: '¿Qué dice la Carta de las Naciones Unidas que ayudó a la descolonización?',
            ops: [
              'Reconoce la libre determinación de los pueblos',
              'Prohíbe los ejércitos',
              'Obliga a tener una misma moneda',
            ],
            explica: 'En 1960, la resolución 1514 lo dijo de forma mucho más clara.',
          },
          {
            p: '¿Por qué hay tantas fronteras rectas en África?',
            ops: [
              'Las trazaron las potencias en un mapa',
              'Siguen ríos muy rectos',
              'Las eligieron los pueblos africanos',
            ],
            explica: 'Muchas vienen del reparto de finales del siglo XIX.',
          },
          {
            p: 'Un país independiente vende cacao y compra tractores a la antigua metrópoli, que decide los precios. ¿Cómo se llama?',
            ops: ['Neocolonialismo', 'Autarquía', 'Federalismo'],
            explica: 'La dependencia económica siguió después de la política.',
          },
        ],
        mision: [
          'Contesta a las cuatro sin fallos pendientes.',
          'Piensa en las causas y en lo que vino después.',
          'Una bandera nueva no resuelve por sí sola la economía ni las fronteras.',
        ],
      },
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.figura(
      [
        [56, 14],
        [92, 12],
        [104, 34],
        [92, 50],
        [84, 80],
        [74, 80],
        [68, 52],
        [48, 44],
        [46, 26],
      ],
      '#65a30d',
    );
    d.segmento(114, 80, 114, 16, '#475569', 3);
    d.figura(
      [
        [115, 16],
        [148, 20],
        [115, 38],
      ],
      '#dc2626',
    );
  }),
};
