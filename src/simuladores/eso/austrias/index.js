import { lamina } from '../../../motor/dibujo.js';

const M = [
  ['caja', 'Tesoro', 50],
  ['paz', 'Paz en los reinos', 55],
  ['fama', 'Poder en Europa', 50],
];
const OK = m => m.caja >= 35 && m.paz >= 40 && m.fama >= 40;

export default {
  titulo: 'El imperio de los Austrias',
  curso: '2.º',
  texto: 'Reparte la plata del rey y comprueba lo caro que es gobernar medio mundo.',
  cursos: {
    2: [
      'Carlos I heredó en 1516 Castilla y Aragón con sus territorios de América e Italia, y en 1519 fue elegido emperador del Sacro Imperio. Su hijo, Felipe II, no fue emperador, pero sumó Portugal en 1580.',
      'Era una monarquía compuesta: un solo rey y muchos reinos, cada uno con sus leyes, sus Cortes, su moneda y sus impuestos. El rey gobernaba con consejos y enviaba virreyes.',
      'La plata de América llegaba cada año en flotas, pero salía enseguida para pagar soldados y deudas. La mayor parte del dinero venía de los impuestos de Castilla. Felipe II tuvo que suspender pagos varias veces.',
    ],
    mas2: [
      [
        'Los asientos',
        'Eran préstamos de banqueros, primero alemanes y luego genoveses, que se devolvían con la plata que aún no había llegado.',
      ],
      [
        'Austrias mayores y menores',
        'Carlos I y Felipe II, en el siglo XVI, son los mayores. Felipe III, Felipe IV y Carlos II, en el XVII, los menores: dejaron el gobierno en manos de validos.',
      ],
      [
        'La subida de precios',
        'La plata que entraba en Europa ayudó a que todo subiera. A lo largo del siglo XVI los precios se multiplicaron más o menos por cuatro en Castilla.',
      ],
    ],
  },
  dibujo: lamina('#1e3a8a', d => {
    for (const [x, y] of [
      [50, 70],
      [80, 70],
      [110, 70],
      [65, 58],
      [95, 58],
      [80, 46],
    ]) {
      d.circulo(x, y, 14, '#e2e8f0', { trazo: '#64748b', g: 2.5 });
      d.segmento(x, y - 7, x, y + 7, '#64748b', 2.5);
      d.segmento(x - 7, y, x + 7, y, '#64748b', 2.5);
    }
    d.figura(
      [
        [56, 30],
        [52, 10],
        [68, 18],
        [80, 5],
        [92, 18],
        [108, 10],
        [104, 30],
      ],
      '#facc15',
      '#b45309',
      2,
    );
  }),
  taller: {
    pestana: 'El imperio',
    retos: [
      {
        nombre: 'La plata del rey',
        tipo: 'decide',
        pide: 'Eres Felipe II y acaba de llegar la flota. Decide en qué se gasta.',
        medidores: M,
        meta: OK,
        fin: m =>
          OK(m)
            ? 'El reinado sigue adelante, con deudas, pero en pie.'
            : m.caja < 35
              ? 'No queda dinero: hay que suspender pagos, como en 1557, 1575 y 1596.'
              : m.paz < 40
                ? 'Hay revueltas en varios reinos a la vez.'
                : 'Los rivales te han perdido el respeto.',
        texto: 'Los pasos se inspiran en hechos reales, pero los números de los medidores son inventados.',
        pasos: [
          {
            texto: 'Los banqueros genoveses piden que les devuelvas lo prestado.',
            ops: [
              [
                'Pago con la plata de la flota',
                { caja: -10, fama: 10 },
                'Te volverán a prestar. Pero la plata sale de Sevilla casi sin tocar el suelo.',
              ],
              ['Suspendo los pagos', { caja: 15, fama: -20 }, 'Alivio hoy. Mañana los préstamos serán más caros.'],
            ],
          },
          {
            texto: 'Los Países Bajos se rebelan: no quieren más impuestos, y muchos son protestantes.',
            ops: [
              ['Envío a los tercios', { caja: -25, fama: 10, paz: -10 }, 'Empieza una guerra que durará ochenta años.'],
              [
                'Negocio y bajo los impuestos',
                { caja: -5, paz: 15, fama: -10 },
                'Hay calma por ahora. En la corte te llaman débil.',
              ],
            ],
          },
          {
            texto: 'El Imperio otomano avanza por el Mediterráneo.',
            ops: [
              [
                'Formo una liga con Venecia y el papa',
                { caja: -15, fama: 25 },
                'Así se ganó la batalla de Lepanto en 1571, repartiendo el gasto.',
              ],
              ['Refuerzo solo las costas', { caja: -5, paz: -5 }, 'Es barato, pero los ataques a la costa siguen.'],
            ],
          },
          {
            texto: 'Hace falta más dinero. ¿De dónde lo sacas?',
            ops: [
              ['Subo los impuestos en Castilla', { caja: 25, paz: -20 }, 'Castilla paga más que nadie, y se agota.'],
              [
                'Pido ayuda a las Cortes de cada reino',
                { caja: 10, paz: 5 },
                'Tardan, discuten y dan menos, pero respetas sus leyes.',
              ],
              ['Pido otro préstamo', { caja: 15, fama: -5 }, 'Lo pagarás con la flota del año que viene.'],
            ],
          },
          {
            texto: 'Tus consejeros proponen invadir Inglaterra con una gran armada.',
            ops: [
              [
                'La preparo',
                { caja: -30, fama: -15 },
                'En 1588 la expedición fracasó, y muchos barcos se perdieron en las tormentas.',
              ],
              ['Mejor barcos que protejan las flotas', { caja: -10, fama: 5, paz: 5 }, 'La plata llega más segura.'],
            ],
          },
        ],
        mision: [
          'Termina con Tesoro en 35 o más, y Paz y Poder en 40 o más.',
          'No puedes pagar todas las guerras. Reparte el gasto con otros.',
          'Ganar batallas no bastaba: había que poder pagarlas.',
        ],
      },
      {
        nombre: 'Los cinco reyes',
        tipo: 'ordena',
        pide: 'Toca los reinados y los hechos en orden.',
        ayuda: [
          ['Siglo XVI', 'Carlos I y Felipe II'],
          ['Siglo XVII', 'Felipe III, Felipe IV y Carlos II'],
        ],
        cosas: [
          ['Carlos I llega al trono', '1516.'],
          ['Guerra de las Comunidades', '1520 a 1522. Ciudades castellanas contra el rey.'],
          ['Empieza a reinar Felipe II', '1556, cuando abdica su padre.'],
          ['Felipe II, rey de Portugal', '1580. Aceptado por las Cortes portuguesas en 1581.'],
          ['Expulsión de los moriscos', '1609, con Felipe III.'],
          ['Se rebelan Cataluña y Portugal', '1640, con Felipe IV. Portugal se separa.'],
          ['Muere Carlos II sin hijos', '1700. Empieza la lucha por la sucesión.'],
        ],
        mision: [
          'Ordena casi dos siglos de los Austrias.',
          'Los tres Felipes van por su número.',
          'Del emperador al rey sin herederos: del auge a la crisis.',
        ],
      },
      {
        nombre: 'Un rey, muchos reinos',
        tipo: 'senala',
        pide: 'Busca en el mapa los territorios europeos de Felipe II hacia 1581.',
        mapa: [-12, 54, 22, 34],
        puntos: [
          ['Castilla', -4.2, 40.6, 'era el reino que más hombres e impuestos aportaba.'],
          ['Aragón', -0.6, 41.5, 'era una corona formada por varios reinos, con sus propias Cortes.'],
          ['Portugal', -8, 39.8, 'llegó en 1580, con Brasil y sus puertos de África y Asia.'],
          ['Países Bajos', 4.6, 51.3, 'eran ricos, comerciantes y rebeldes desde 1568.'],
          ['Franco Condado', 6, 47.2, 'estaba en el camino de los soldados hacia Flandes.'],
          ['Milán', 9.2, 45.5, 'era la llave del norte de Italia.'],
          ['Nápoles', 14.6, 40.9, 'lo gobernaba un virrey.'],
          ['Sicilia', 14, 37.5, 'daba trigo y defendía el Mediterráneo.'],
        ],
        mision: [
          'Localiza los ocho territorios.',
          'Milán, Nápoles y Sicilia están en Italia, de norte a sur.',
          'Para ir de Milán a Flandes por tierra había que cruzar media Europa: era el Camino Español.',
        ],
      },
      {
        nombre: '¿Quién se ocupa?',
        tipo: 'clasifica',
        pide: '¿A quién le toca cada tarea?',
        cajas: [
          ['c', 'Consejos'],
          ['v', 'Virreyes'],
          ['o', 'Cortes'],
          ['b', 'Banqueros'],
        ],
        cosas: [
          ['Aconsejar al rey sobre América', 'c', 'el Consejo de Indias.'],
          ['Preparar las decisiones de guerra y paz', 'c', 'el Consejo de Estado.'],
          ['Gobernar Nápoles en nombre del rey', 'v', 'el rey no podía estar en todas partes.'],
          ['Gobernar Nueva España', 'v', 'había virreyes en México y en Lima.'],
          ['Aprobar nuevos impuestos', 'o', 'cada reino tenía las suyas.'],
          ['Presentar quejas al rey', 'o', 'antes de dar dinero, pedían cosas a cambio.'],
          ['Adelantar dinero para pagar al ejército', 'b', 'con contratos llamados asientos.'],
          ['Llevar monedas de Génova a Flandes', 'b', 'y cobraban un interés por ello.'],
        ],
        mision: [
          'Reparte ocho tareas de gobierno.',
          'Los virreyes están lejos del rey. Los consejos, a su lado.',
          'Gobernar tantos reinos exigía mucho papel y mucho tiempo: una carta a Lima tardaba meses.',
        ],
      },
    ],
  },
};
