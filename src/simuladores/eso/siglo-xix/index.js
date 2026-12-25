import { cartel } from '../../../motor/dibujo.js';

export default {
  titulo: 'España, de 1700 a 1898',
  curso: '3.º',
  texto: 'Ordena dos siglos de reyes, constituciones y guerras.',
  cursos: {
    3: [
      'En 1700 murió Carlos II sin hijos y, tras una guerra, reinaron los Borbones. En 1808 Napoleón invadió España. Mientras se luchaba, las Cortes de Cádiz aprobaron la Constitución de 1812.',
      'El siglo XIX fue una pelea entre absolutistas y liberales, con guerras carlistas, pronunciamientos y varias constituciones. Terminó con la pérdida de Cuba, Puerto Rico y Filipinas en 1898.',
    ],
    mas3: [
      [
        'La Pepa',
        'La Constitución de Cádiz se aprobó el 19 de marzo, día de San José. Decía que la soberanía era de la nación, no del rey.',
      ],
      [
        'Las desamortizaciones',
        'El Estado vendió tierras de la Iglesia y de los municipios, con Mendizábal en 1836 y con Madoz en 1855.',
      ],
    ],
  },
  dibujo: cartel(
    '#fef3c7',
    [
      ['1808', '#b91c1c'],
      ['1812', '#0369a1'],
      ['1868', '#7c3aed'],
      ['1898', '#475569'],
    ],
    '#d97706',
  ),
  taller: {
    pestana: 'Claves',
    retos: [
      {
        nombre: 'De 1700 a 1833',
        tipo: 'ordena',
        mision: [
          'Ordena el final del Antiguo Régimen en España.',
          'Fernando VII va después de la guerra contra Napoleón.',
          'En treinta años se pasó de súbditos a, sobre el papel, ciudadanos.',
        ],
        cosas: [
          ['Guerra de Sucesión', '1701 a 1714. Ganan los Borbones.'],
          ['Reinado de Carlos III', '1759 a 1788. Hace reformas ilustradas.'],
          ['Levantamiento del 2 de mayo', '1808.'],
          ['Constitución de Cádiz', '1812.'],
          ['Fernando VII vuelve y la anula', '1814.'],
          ['Trienio Liberal', '1820 a 1823, tras el pronunciamiento de Riego.'],
          ['Muere Fernando VII', '1833. Empieza la primera guerra carlista.'],
        ],
      },
      {
        nombre: 'De Isabel II a 1898',
        tipo: 'ordena',
        mision: [
          'Ordena el resto del siglo.',
          'Reina, revolución, rey italiano, república y vuelta de los Borbones.',
          'En solo siete años, de 1868 a 1875, hubo de todo.',
        ],
        cosas: [
          ['Desamortización de Mendizábal', '1836.'],
          ['Isabel II, mayor de edad', '1843, con 13 años.'],
          ['La Gloriosa: se va Isabel II', '1868.'],
          ['Reina Amadeo de Saboya', '1871 a 1873.'],
          ['Primera República', '1873. Tuvo cuatro presidentes en once meses.'],
          ['Restauración: Alfonso XII', 'Empieza a finales de 1874.'],
          ['Constitución de 1876', 'Es la que más había durado hasta entonces.'],
          ['Se pierden Cuba, Puerto Rico y Filipinas', '1898.'],
        ],
      },
      {
        nombre: '¿Absolutista o liberal?',
        tipo: 'clasifica',
        cajas: [
          ['a', 'Absolutista'],
          ['l', 'Liberal'],
        ],
        mision: [
          'Di quién defendería cada idea.',
          '¿De quién es el poder: del rey o de la nación?',
          'La pelea entre estas dos ideas llenó medio siglo.',
        ],
        cosas: [
          ['El rey recibe su poder de Dios', 'a', 'solo responde ante él.'],
          ['Una Constitución limita al rey', 'l', 'es la idea de Cádiz.'],
          ['Hay que mantener los estamentos', 'a', 'cada uno en su sitio.'],
          ['Todos iguales ante la ley', 'l', 'se acaban los privilegios.'],
          ['Libertad de imprenta', 'l', 'para poder criticar.'],
          ['Apoyo a don Carlos', 'a', 'el carlismo defendía la tradición.'],
          ['La soberanía es de la nación', 'l', 'artículo 3 de la Constitución de 1812.'],
        ],
      },
      {
        nombre: 'Lee la época',
        tipo: 'responde',
        mision: [
          'Interpreta cuatro textos.',
          'Busca la palabra que delata la idea.',
          'Un texto dice también lo que su autor teme.',
        ],
        preguntas: [
          {
            cita: '«La soberanía reside esencialmente en la Nación.»',
            p: '¿De dónde es?',
            ops: ['De la Constitución de 1812', 'De un decreto de Fernando VII de 1814', 'De una proclama carlista'],
            explica: 'Es su artículo 3.',
          },
          {
            cita: 'Un ministro vende en subasta las tierras de los conventos.',
            p: '¿Qué es?',
            ops: ['Una desamortización', 'Un pronunciamiento', 'Una guerra carlista'],
            explica: 'El dinero era para pagar la deuda y la guerra. Las compró sobre todo gente rica.',
          },
          {
            cita: 'Un general se subleva con unas tropas y lee un manifiesto para cambiar el Gobierno.',
            p: '¿Cómo se llama?',
            ops: ['Pronunciamiento', 'Desamortización', 'Referéndum'],
            explica: 'Fue la forma más habitual de cambiar de gobierno en el siglo XIX español.',
          },
          {
            cita: 'Dos partidos se turnan y las elecciones ya están pactadas.',
            p: '¿De qué época es?',
            ops: ['La Restauración', 'El Trienio Liberal', 'La Primera República'],
            explica: 'Lo organizaron Cánovas y Sagasta.',
          },
        ],
      },
    ],
  },
};
