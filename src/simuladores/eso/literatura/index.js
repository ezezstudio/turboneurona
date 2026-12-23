import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La literatura en su época',
  curso: '3.º y 4.º',
  texto: 'Ordena obras y movimientos, de la Edad Media al siglo XX.',
  cursos: {
    3: [
      'La literatura medieval empieza con poemas que cantaban los juglares, como el Cantar de mio Cid. El Renacimiento trae el soneto y la naturaleza idealizada. El Barroco, el desengaño, el contraste y el teatro de Lope y Calderón.',
      'El Quijote, de Cervantes, se publicó en dos partes: 1605 y 1615.',
    ],
    4: [
      'Después vienen la Ilustración, con la razón y la enseñanza; el Romanticismo, con la libertad y el sentimiento; el Realismo, que retrata la sociedad; y, en el siglo XX, el Modernismo, el 98, el 14, el 27 y la posguerra.',
    ],
    mas3: [
      [
        'Autoras que hay que conocer',
        'Teresa de Jesús, María de Zayas y sor Juana Inés de la Cruz escribieron cuando casi nadie esperaba que lo hicieran.',
      ],
    ],
    mas4: [
      [
        'Las Sinsombrero',
        'Es el nombre que se da hoy a las artistas del 27, como María Teresa León, Concha Méndez o Ernestina de Champourcin.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    const c = ['#7f1d1d', '#0369a1', '#15803d', '#7c3aed', '#d97706', '#475569', '#be185d'];
    for (let i = 0; i < 7; i++) {
      const h = 46 + ((i * 7) % 16);
      d.caja(18 + i * 18, 76 - h, 15, h, c[i], { r: 1.5 });
      d.caja(20 + i * 18, 84 - h, 11, 3, '#fde68a');
    }
    d.caja(10, 76, 140, 5, '#78350f');
  }),
  taller: {
    pestana: 'Las obras',
    retos: [
      {
        nombre: 'De la Edad Media al Barroco',
        tipo: 'ordena',
        mision: [
          'Ordena siete obras.',
          'Primero lo anónimo y oral; al final, los corrales de comedias.',
          'Del siglo XII al XVII, la lengua cambió mucho, pero todavía se entiende.',
        ],
        cosas: [
          ['Cantar de mio Cid', 'Hacia 1200. Anónimo.'],
          ['Libro de buen amor', '1330 y 1343. Arcipreste de Hita.'],
          ['Coplas a la muerte de su padre', 'Hacia 1477. Jorge Manrique.'],
          ['La Celestina', '1499. Fernando de Rojas.'],
          ['Lazarillo de Tormes', '1554. Anónimo.'],
          ['El Quijote, primera parte', '1605. Cervantes.'],
          ['La vida es sueño', '1635. Calderón de la Barca.'],
        ],
      },
      {
        nombre: 'Del siglo XVIII al XX',
        tipo: 'ordena',
        mision: [
          'Ordena otras siete.',
          'Ilustración, Romanticismo, Realismo, Modernismo, 27, posguerra.',
          'Cada movimiento reacciona contra el anterior.',
        ],
        cosas: [
          ['El sí de las niñas', '1806. Moratín, neoclásico.'],
          ['Rimas y leyendas', 'Se reúnen en 1871. Bécquer.'],
          ['Fortunata y Jacinta', '1887. Galdós, realista.'],
          ['Azul…', '1888. Rubén Darío, modernista.'],
          ['Campos de Castilla', '1912. Antonio Machado.'],
          ['Romancero gitano', '1928. García Lorca.'],
          ['Nada', '1945. Carmen Laforet.'],
        ],
      },
      {
        nombre: '¿De qué movimiento?',
        tipo: 'clasifica',
        cajas: [
          ['r', 'Renacimiento'],
          ['b', 'Barroco'],
          ['o', 'Romanticismo'],
          ['e', 'Realismo'],
        ],
        mision: [
          'Clasifica rasgos y autores.',
          'Armonía, contraste, sentimiento u observación.',
          'Conociendo la época, un texto desconocido asusta menos.',
        ],
        cosas: [
          ['La naturaleza es bella y tranquila', 'r', 'es el lugar ideal, el locus amoenus.'],
          ['El tiempo lo destruye todo', 'b', 'es el desengaño.'],
          ['Noche, tumbas y tormentas', 'o', 'el paisaje refleja el alma.'],
          ['Garcilaso de la Vega', 'r', 'adaptó los versos italianos.'],
          ['Una novela describe un barrio con todo detalle', 'e', 'el autor observa y toma notas.'],
          ['Quevedo y Góngora', 'b', 'rivales y maestros del exceso.'],
          ['Espronceda', 'o', 'escribió la «Canción del pirata».'],
          ['Emilia Pardo Bazán', 'e', 'escribió Los pazos de Ulloa.'],
          ['Rosalía de Castro', 'o', 'escribió en gallego y en castellano.'],
        ],
      },
      {
        nombre: '¿Quién habla?',
        tipo: 'responde',
        mision: [
          'Reconoce la obra por una frase.',
          'Fíjate en el tema y en la forma de hablar.',
          'Son comienzos y versos que conoce medio mundo.',
        ],
        preguntas: [
          {
            cita: '«En un lugar de la Mancha, de cuyo nombre no quiero acordarme…»',
            p: '¿De qué obra es?',
            ops: ['El Quijote', 'Lazarillo de Tormes', 'La Celestina'],
            explica: 'Es su comienzo.',
          },
          {
            cita: '«¿Qué es la vida? Un frenesí. / ¿Qué es la vida? Una ilusión…»',
            p: '¿Y esta?',
            ops: ['La vida es sueño', 'Coplas de Manrique', 'Campos de Castilla'],
            explica: 'Lo dice Segismundo.',
          },
          {
            cita: '«Con diez cañones por banda, / viento en popa, a toda vela…»',
            p: '¿Y esta?',
            ops: ['Canción del pirata', 'Cantar de mio Cid', 'Romancero gitano'],
            explica: 'Espronceda canta a la libertad.',
          },
          {
            cita: 'Un ciego golpea la cabeza de su criado contra un toro de piedra.',
            p: '¿Qué libro es?',
            ops: ['Lazarillo de Tormes', 'El Quijote', 'Libro de buen amor'],
            explica: 'Pasa en el puente de Salamanca. El niño aprende a no fiarse.',
          },
        ],
      },
    ],
  },
};
