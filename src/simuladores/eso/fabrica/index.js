import { lamina } from '../../../motor/dibujo.js';

const M = [
    ['caj', 'Caja', 50],
    ['obr', 'Obreros', 50],
    ['pro', 'Producción', 40],
  ],
  OK = m => m.caj >= 45 && m.obr >= 45 && m.pro >= 50;

export default {
  titulo: 'La fábrica de 1840',
  curso: '3.º',
  texto: 'Dirige una fábrica textil y elige entre máquinas, salarios y horas.',
  cursos: {
    3: [
      'La Revolución Industrial empezó en Gran Bretaña hacia 1760. La máquina de vapor movía telares que hacían el trabajo de muchas personas. La gente dejó el campo y llenó las ciudades.',
      'Las jornadas eran de 12 a 16 horas, también para niños y niñas. En respuesta nacieron los sindicatos, el socialismo y las primeras leyes laborales.',
    ],
    mas3: [
      [
        'En España',
        'La fábrica Bonaplata, en Barcelona, fue la primera con vapor, en 1833. La quemaron dos años después. El primer ferrocarril de la península, Barcelona a Mataró, es de 1848.',
      ],
      ['La jornada de ocho horas', 'España la implantó en 1919, después de la huelga de La Canadiense.'],
      ['Luditas', 'Algunos obreros rompían las máquinas porque les quitaban el trabajo y bajaban los salarios.'],
    ],
  },
  dibujo: lamina('#cbd5e1', d => {
    d.figura(
      [
        [14, 78],
        [14, 48],
        [42, 34],
        [42, 48],
        [70, 34],
        [70, 48],
        [98, 34],
        [98, 78],
      ],
      '#b91c1c',
    );
    d.caja(108, 20, 14, 58, '#7f1d1d');
    d.caja(130, 30, 12, 48, '#7f1d1d');
    for (const [x, y, r] of [
      [118, 12, 8],
      [130, 6, 10],
      [140, 20, 7],
    ])
      d.circulo(x, y, r, '#64748b');
    for (let i = 0; i < 4; i++) d.caja(22 + i * 19, 56, 10, 12, '#fde047');
  }),
  taller: {
    pestana: 'La época',
    retos: [
      {
        nombre: 'Dirige la fábrica',
        tipo: 'decide',
        medidores: M,
        meta: OK,
        fin: m =>
          OK(m)
            ? 'La fábrica funciona, y sin que nadie tenga que dejarse la vida.'
            : m.obr < 45
              ? 'Los obreros se declaran en huelga.'
              : m.caj < 45
                ? 'No quedan fondos para seguir.'
                : 'Se produce muy poco y otros venden más barato.',
        mision: [
          'Saca adelante la fábrica sin arruinarte ni arruinar a los obreros.',
          'Cuidar a la gente cuesta dinero, pero una huelga también.',
          'Robert Owen lo demostró en New Lanark: jornadas más cortas y beneficios a la vez.',
        ],
        pasos: [
          {
            texto: 'Manchester, 1840. Te ofrecen telares de vapor.',
            ops: [
              ['Compro los telares', { caj: -20, pro: 30, obr: -10 }, 'Cada uno hace el trabajo de varios tejedores.'],
              ['Sigo con telares manuales', { pro: -10, obr: 5 }, 'La competencia vende la tela a la mitad.'],
            ],
          },
          {
            texto: 'Los demás trabajan 14 horas al día. ¿Y tú?',
            ops: [
              ['Bajo a 10 horas y media', { obr: 25, pro: -5 }, 'Hay menos accidentes y menos errores.'],
              ['14 horas, como todos', { pro: 10, caj: 10, obr: -25 }, 'La gente se duerme junto a las máquinas.'],
            ],
          },
          {
            texto: 'Los niños cobran una cuarta parte y caben debajo del telar.',
            ops: [
              ['No contrato a menores de 12 años', { caj: -10, obr: 15 }, 'Mandas a los pequeños a una escuela.'],
              ['Contrato niños', { caj: 15, obr: -25 }, 'Era legal desde los 9 años y muy común.'],
            ],
          },
          {
            texto: 'Se vende mucho. ¿Qué haces con los beneficios?',
            ops: [
              ['Subo los salarios y arreglo las viviendas', { obr: 15, caj: 5 }, 'Falta menos gente y se van menos.'],
              ['Amplío la fábrica', { pro: 15, caj: 15, obr: -5 }, 'Más telares, más ruido y más polvo.'],
              ['Me los quedo', { caj: 25, obr: -15 }, 'Los obreros lo saben. Se habla de formar una asociación.'],
            ],
          },
        ],
      },
      {
        nombre: 'Causa o consecuencia',
        tipo: 'clasifica',
        cajas: [
          ['a', 'Causa'],
          ['b', 'Consecuencia'],
        ],
        mision: [
          'Separa las causas de la Revolución Industrial de sus consecuencias.',
          '¿Ocurrió antes y la hizo posible, o vino después?',
          'Muchas cosas tuvieron que coincidir en el mismo lugar.',
        ],
        cosas: [
          ['Mucho carbón y hierro en Gran Bretaña', 'a', 'eran la energía y el material.'],
          ['Barrios obreros sin alcantarillado', 'b', 'las ciudades crecieron demasiado deprisa.'],
          ['Más población gracias a mejores cosechas', 'a', 'daba trabajadores y compradores.'],
          ['Nacimiento de los sindicatos', 'b', 'los obreros se unieron para mejorar.'],
          ['Máquina de vapor de Watt', 'a', 'la patentó en 1769.'],
          ['Producción barata y en serie', 'b', 'la ropa dejó de ser un lujo.'],
          ['Dinero del comercio colonial', 'a', 'una parte venía de la trata de personas esclavizadas.'],
          ['Aumento del dióxido de carbono en el aire', 'b', 'se mide el calentamiento desde entonces.'],
        ],
      },
      {
        nombre: 'Voces de la época',
        tipo: 'responde',
        mision: [
          'Di quién podría decir cada frase.',
          'Busca qué defiende y contra qué va.',
          'Las ideas del siglo XIX siguen en muchos debates de hoy.',
        ],
        preguntas: [
          {
            cita: '«Los medios de producción deben ser de todos los trabajadores.»',
            p: '¿Quién habla?',
            ops: ['Un socialista', 'Un liberal', 'Un ludita'],
            explica: 'Marx y Engels publicaron el Manifiesto comunista en 1848.',
          },
          {
            cita: '«El Estado no debe meterse en salarios ni en horarios: el mercado se regula solo.»',
            p: '¿Y aquí?',
            ops: ['Un liberal', 'Un anarquista', 'Un sindicalista'],
            explica: 'Es la idea de Adam Smith llevada al extremo.',
          },
          {
            cita: '«Rompamos las máquinas que nos quitan el pan.»',
            p: '¿Y aquí?',
            ops: ['Un ludita', 'Un socialista', 'Un fabricante'],
            explica: 'El movimiento se extendió entre 1811 y 1816.',
          },
          {
            cita: '«Ni patrón ni Estado: colectividades libres.»',
            p: '¿Y aquí?',
            ops: ['Un anarquista', 'Un liberal', 'Un socialista partidario del Estado'],
            explica: 'Bakunin tuvo muchos seguidores en España.',
          },
        ],
      },
    ],
  },
};
