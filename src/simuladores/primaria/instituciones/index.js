import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Quién decide qué',
  curso: '5.º y 6.º',
  texto: 'Averigua de qué se ocupan en España el ayuntamiento, la comunidad y el Estado.',
  cursos: {
    5: [
      'En España, las decisiones se reparten. El ayuntamiento se ocupa del municipio; la comunidad autónoma, de colegios y hospitales; el Estado, de lo que afecta a todo el país.',
      'A todos se les elige votando, directa o indirectamente.',
    ],
    6: [
      'La Constitución de 1978 es la ley más importante. Dice que hay tres poderes separados: el legislativo hace las leyes, el ejecutivo gobierna y el judicial juzga.',
      'España es una monarquía parlamentaria: el rey es el jefe del Estado, pero no gobierna. Gobierna el presidente, elegido por el Congreso.',
    ],
    mas6: [
      [
        'Las Cortes Generales',
        'Tienen dos cámaras: el Congreso de los Diputados, con 350, y el Senado. Se vota al menos cada cuatro años.',
      ],
      [
        'En Europa',
        'España forma parte de la Unión Europea desde 1986. Algunas normas se deciden allí, entre todos los países.',
      ],
    ],
  },
  dibujo: lamina('#e0e7ff', d => {
    d.figura(
      [
        [36, 34],
        [80, 14],
        [124, 34],
      ],
      '#475569',
    );
    d.caja(40, 34, 80, 6, '#64748b');
    for (let i = 0; i < 5; i++) d.caja(46 + i * 15, 42, 7, 28, '#94a3b8');
    d.caja(36, 71, 88, 7, '#475569');
  }),
  taller: {
    pestana: 'Datos',
    retos: [
      {
        nombre: '¿A quién se lo pido?',
        tipo: 'clasifica',
        ayuda: [
          ['Ayuntamiento', 'lo de tu pueblo o barrio'],
          ['Comunidad', 'educación y sanidad'],
          ['Estado', 'lo que es de todo el país'],
        ],
        cajas: [
          ['a', 'Ayuntamiento'],
          ['c', 'Comunidad'],
          ['e', 'Estado'],
        ],
        mision: [
          'Di quién se ocupa de cada cosa.',
          'Pregúntate si afecta a tu barrio, a tu comunidad o a toda España.',
          'Repartir el trabajo acerca las decisiones a la gente.',
        ],
        cosas: [
          ['Arreglar una farola', 'a', 'las calles son cosa del municipio.'],
          ['Recoger la basura', 'a', 'es un servicio municipal.'],
          ['Los hospitales', 'c', 'la sanidad la gestiona cada comunidad.'],
          ['Los colegios públicos', 'c', 'la comunidad organiza la educación, con leyes comunes para todos.'],
          ['El Ejército', 'e', 'defiende a todo el país.'],
          ['Los embajadores', 'e', 'representan a España en otros países.'],
          ['La biblioteca del barrio', 'a', 'suele ser municipal.'],
          ['El DNI', 'e', 'es igual en toda España.'],
        ],
      },
      {
        nombre: 'Los tres poderes',
        tipo: 'clasifica',
        cajas: [
          ['l', 'Legislativo', 'hace las leyes'],
          ['e', 'Ejecutivo', 'gobierna'],
          ['j', 'Judicial', 'juzga'],
        ],
        mision: [
          'Pon a cada uno en su poder.',
          'Lee lo que hace cada poder en su caja.',
          'Están separados para que nadie mande demasiado.',
        ],
        cosas: [
          ['Congreso de los Diputados', 'l', 'debate y vota las leyes.'],
          ['Senado', 'l', 'es la segunda cámara de las Cortes.'],
          ['Presidenta o presidente del Gobierno', 'e', 'dirige el Gobierno.'],
          ['Ministras y ministros', 'e', 'cada uno lleva un tema.'],
          ['Juezas y jueces', 'j', 'deciden si se ha cumplido la ley.'],
          ['Tribunal Supremo', 'j', 'es el tribunal más alto, salvo en asuntos de la Constitución.'],
        ],
      },
      {
        nombre: 'Verdadero o falso',
        tipo: 'responde',
        ayuda: [
          ['Mayoría de edad', '18 años'],
          ['Elecciones generales', 'como mucho, cada 4 años'],
          ['Constitución', '1978'],
        ],
        mision: [
          'Aclara cuatro ideas sobre cómo se gobierna España.',
          'Lee los datos antes de contestar.',
          'Conocer las reglas ayuda a participar.',
        ],
        preguntas: [
          {
            p: 'El rey elige las leyes que le gustan.',
            ops: ['Falso', 'Verdadero'],
            explica: 'Firma las leyes que aprueban las Cortes, pero no decide su contenido.',
          },
          {
            p: 'A la presidencia del Gobierno la elige el Congreso.',
            ops: ['Verdadero', 'Falso'],
            explica: 'La gente vota a los diputados, y ellos eligen al presidente o a la presidenta.',
          },
          {
            p: 'La ley es igual para todas las personas.',
            ops: ['Verdadero', 'Falso'],
            explica: 'Lo dice el artículo 14 de la Constitución.',
          },
          {
            p: 'La Constitución no se puede cambiar nunca.',
            ops: ['Falso', 'Verdadero'],
            explica: 'Se puede, con muchos votos de acuerdo. Ya se ha reformado varias veces.',
          },
        ],
      },
    ],
  },
};
