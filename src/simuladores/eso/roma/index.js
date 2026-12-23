import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'De la aldea al Imperio',
  curso: '1.º',
  texto: 'Ordena la historia de Roma y de Hispania.',
  cursos: {
    1: [
      'Roma pasó por tres formas de gobierno: monarquía (753 a 509 a. C.), república (509 a 27 a. C.) e imperio (desde el 27 a. C.). La parte occidental cayó en el 476.',
      'La conquista de Hispania duró unos dos siglos, del 218 al 19 a. C. Con ella llegaron el latín, las ciudades, las calzadas y el derecho: es la romanización.',
    ],
    mas1: [
      [
        'Una leyenda',
        'Rómulo y Remo son un mito. La arqueología habla de varias aldeas en las colinas que se fueron uniendo.',
      ],
      [
        'En España',
        'Quedan el acueducto de Segovia, el teatro de Mérida, la Torre de Hércules y las murallas de Lugo. En Madrid está Complutum, en Alcalá de Henares.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.caja(0, 74, 160, 16, '#a3e635');
    for (const y of [18, 44])
      for (let i = 0; i < 6; i++) {
        d.traza(
          `M${i * 28 - 4} ${y + 30}V${y}H${i * 28 + 24}V${y + 30}H${i * 28 + 19}V${y + 15}a9 9 0 0 0 -18 0V${y + 30}Z`,
          '#d6a06a',
        );
      }
    d.caja(0, 12, 160, 7, '#b45309');
  }),
  taller: {
    pestana: 'Roma',
    retos: [
      {
        nombre: 'De aldea a imperio',
        tipo: 'ordena',
        mision: [
          'Ordena mil doscientos años de Roma.',
          'Primero reyes, luego república y al final emperadores.',
          'La parte oriental, Bizancio, duró casi mil años más.',
        ],
        cosas: [
          ['Fundación según la leyenda', '753 a. C.'],
          ['Expulsión del último rey', '509 a. C.: nace la república.'],
          ['Aníbal cruza los Alpes', '218 a. C., en la segunda guerra púnica.'],
          ['Asesinato de Julio César', '44 a. C.'],
          ['Augusto, primer emperador', '27 a. C.'],
          ['Trajano: el Imperio más grande', '117 d. C. Había nacido en Hispania.'],
          ['Constantino permite el cristianismo', '313 d. C.'],
          ['Cae el Imperio de Occidente', '476 d. C.'],
        ],
      },
      {
        nombre: 'Hispania',
        tipo: 'ordena',
        mision: [
          'Ordena la historia de la Hispania romana.',
          'Los romanos llegaron para cortar el paso a Cartago.',
          'Pasaron doscientos años entre la llegada y el final de la conquista.',
        ],
        cosas: [
          ['Desembarco en Ampurias', '218 a. C.'],
          ['Muerte de Viriato', '139 a. C. Era el jefe de los lusitanos.'],
          ['Caída de Numancia', '133 a. C., después de un largo asedio.'],
          ['Fundación de Mérida', '25 a. C., para soldados veteranos.'],
          ['Final de las guerras cántabras', '19 a. C.'],
          ['Todos los hispanos libres son ciudadanos', '212 d. C., con Caracalla.'],
          ['Entran suevos, vándalos y alanos', '409 d. C.'],
        ],
      },
      {
        nombre: 'Clases y cargos',
        tipo: 'clasifica',
        cajas: [
          ['c', 'Cargo o institución'],
          ['s', 'Grupo social'],
          ['e', 'Edificio'],
        ],
        mision: [
          'Clasifica palabras romanas.',
          'Piensa si es alguien que manda, un grupo de gente o un lugar.',
          'Muchas siguen vivas en el español.',
        ],
        cosas: [
          ['Senado', 'c', 'reunía a los antiguos magistrados.'],
          ['Cónsul', 'c', 'había dos y mandaban un año.'],
          ['Patricios', 's', 'las familias más antiguas y poderosas.'],
          ['Plebeyos', 's', 'el resto de los ciudadanos.'],
          ['Termas', 'e', 'baños públicos y lugar de reunión.'],
          ['Libertos', 's', 'esclavos que habían conseguido la libertad.'],
          ['Domus', 'e', 'la casa de una familia rica.'],
          ['Tribuno de la plebe', 'c', 'podía vetar leyes.'],
          ['Foro', 'e', 'la plaza central, con templos y tribunales.'],
        ],
      },
    ],
  },
};
