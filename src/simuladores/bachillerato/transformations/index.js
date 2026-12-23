import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Sentence transformations',
  curso: '1.º y 2.º',
  texto: 'Di lo mismo en inglés con otra estructura.',
  cursos: {
    1: [
      'En este ejercicio, muy usado en exámenes, hay que decir lo mismo con otra estructura. No basta con que suene bien: tiene que significar igual.',
      'Los cambios más frecuentes: activa y pasiva, estilo directo e indirecto, condicionales, comparativos y verbos modales.',
      'Al pasar a estilo indirecto, el tiempo da un paso atrás: am → was, will → would, did → had done.',
    ],
    2: [
      'Más estructuras: wish e if only, inversión («Never have I seen…»), used to y be used to, have something done, It is said that…, unless, despite y although.',
      'Con although va una oración; con despite, un nombre o un verbo en -ing.',
      'Wish + pasado habla del presente; wish + past perfect, del pasado.',
    ],
    mas1: [['Cuenta las palabras', 'Muchos exámenes ponen un máximo, y las contracciones cuentan como dos.']],
    mas2: [
      ['Third conditional', 'If + past perfect, would have + participio: lo que ya no puede cambiar.'],
      ['La inversión', 'Detrás de never, rarely, not only o hardly al principio, el auxiliar va delante del sujeto.'],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Pasiva e indirecto',
        tipo: 'compone',
        pide: 'Di lo mismo empezando como se indica.',
        frases: [
          {
            pide: '“I will help you,” she told me.  →  She told me…',
            piezas: ['She told me', 'she', 'would', 'help', 'me'],
            sobran: ['will', 'you'],
            explica: 'Will pasa a would, y you, a me.',
          },
          {
            pide: 'They are repairing the road.  →  The road…',
            piezas: ['The road', 'is', 'being', 'repaired'],
            sobran: ['been', 'are'],
            explica: 'Presente continuo en pasiva: is being + participio.',
          },
          {
            pide: '“Where do you live?” he asked.  →  He asked me…',
            piezas: ['He asked me', 'where', 'I', 'lived'],
            sobran: ['did', 'do'],
            explica: 'En la pregunta indirecta no hay auxiliar ni cambio de orden.',
          },
          {
            pide: 'People say that he is a genius.  →  He…',
            piezas: ['He', 'is said', 'to be', 'a genius'],
            sobran: ['says', 'being'],
            explica: 'Pasiva impersonal: is said to.',
          },
        ],
        mision: [
          'Transforma las cuatro frases.',
          'Decide primero el tiempo del verbo nuevo.',
          'La misma idea, con otro sujeto.',
        ],
      },
      {
        nombre: 'Condiciones y deseos',
        tipo: 'compone',
        frases: [
          {
            pide: 'I don’t have a car, so I can’t drive you.  →  If…',
            piezas: ['If', 'I had a car,', 'I could', 'drive you'],
            sobran: ['I have a car,', 'I can'],
            explica: 'Situación irreal en el presente: segundo condicional.',
          },
          {
            pide: 'She didn’t study, so she failed.  →  If…',
            piezas: ['If', 'she had studied,', 'she wouldn’t have', 'failed'],
            sobran: ['she studied,', 'she wouldn’t'],
            explica: 'Irreal en el pasado: tercer condicional.',
          },
          {
            pide: 'I regret telling him.  →  I wish…',
            piezas: ['I wish', 'I', 'hadn’t', 'told him'],
            sobran: ['didn’t', 'tell him'],
            explica: 'Lamentar algo pasado: wish + past perfect.',
          },
          {
            pide: 'You can’t go in if you don’t have a ticket.  →  You can’t go in unless…',
            piezas: ['You can’t go in', 'unless', 'you have', 'a ticket'],
            sobran: ['you don’t have', 'if'],
            explica: 'Unless ya lleva la negación.',
          },
        ],
        mision: [
          'Transforma las cuatro frases.',
          '¿Habla de ahora o de algo que ya pasó?',
          'Los tiempos se mueven hacia atrás para decir que no es real.',
        ],
      },
      {
        nombre: 'Matices',
        tipo: 'compone',
        frases: [
          {
            pide: 'Although it was raining, we went out.  →  Despite…',
            piezas: ['Despite', 'the rain,', 'we', 'went out'],
            sobran: ['it rained,', 'of'],
            explica: 'Despite + nombre. Con «of» sería in spite of.',
          },
          {
            pide: 'I’ve never read a better book.  →  It’s…',
            piezas: ['It’s', 'the best', 'book', 'I’ve ever', 'read'],
            sobran: ['the better', 'I’ve never'],
            explica: 'Superlativo con ever.',
          },
          {
            pide: 'A mechanic repaired my car.  →  I had…',
            piezas: ['I had', 'my car', 'repaired'],
            sobran: ['repair', 'been'],
            explica: 'Have something done: lo hace otra persona por ti.',
          },
          {
            pide: 'I had never seen such a mess.  →  Never…',
            piezas: ['Never', 'had', 'I', 'seen', 'such a mess'],
            sobran: ['did', 'have'],
            explica: 'Con Never delante, el auxiliar va antes que el sujeto.',
          },
          {
            pide: 'It’s possible that she missed the bus.  →  She…',
            piezas: ['She', 'might', 'have', 'missed', 'the bus'],
            sobran: ['must', 'has'],
            explica: 'Suposición sobre el pasado: might have + participio.',
          },
        ],
        mision: [
          'Transforma las cinco frases.',
          'Busca la estructura que «pide» el comienzo.',
          'Son las que más aparecen en las pruebas de acceso.',
        ],
      },
      {
        nombre: 'Same or different?',
        tipo: 'clasifica',
        pide: '¿Las dos frases quieren decir lo mismo?',
        cajas: [
          ['s', 'Same meaning'],
          ['d', 'Different meaning'],
        ],
        cosas: [
          ['I used to smoke. / I’m used to smoking.', 'd', 'La primera: antes fumaba. La segunda: estoy acostumbrado.'],
          [
            'He started working here in 2010. / He has worked here since 2010.',
            's',
            'Sigue trabajando aquí en la segunda, y se entiende igual en la primera.',
          ],
          ['You mustn’t tell her. / You don’t have to tell her.', 'd', 'Prohibido frente a no hace falta.'],
          ['She stopped to talk. / She stopped talking.', 'd', 'Paró para hablar, o dejó de hablar.'],
          ['It isn’t warm enough. / It’s too cold.', 's', 'Enough y too se cambian al dar la vuelta al adjetivo.'],
          ['Hardly anyone came. / Almost nobody came.', 's', 'Hardly quiere decir «apenas».'],
          [
            'I remembered to lock the door. / I remember locking the door.',
            'd',
            'Me acordé de cerrarla, o recuerdo haberla cerrado.',
          ],
        ],
        mision: [
          'Separa las siete parejas.',
          'Tradúcelas las dos antes de decidir.',
          'Una palabra pequeña cambia todo el significado.',
        ],
      },
    ],
  },
  dibujo: lamina('#ede9fe', d => {
    d.caja(10, 26, 58, 38, '#7c3aed', { r: 6 });
    d.texto('active', 39, 46, 15, '#fff');
    d.caja(92, 26, 58, 38, '#f59e0b', { r: 6 });
    d.texto('passive', 121, 46, 14, '#1c1917');
    d.segmento(71, 45, 85, 45, '#1c1917', 4);
    d.figura(
      [
        [83, 38],
        [91, 45],
        [83, 52],
      ],
      '#1c1917',
    );
  }),
};
