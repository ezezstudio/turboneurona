import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { AZUL, CLARO, GRIS, NARANJA, ROJO, TINTA, VERDE, rect, segmento, serie, texto } from '../../../motor/trazos.js';

const E0 = { u: 100, p: 10 };
const PRECIO = 25;
/* Ficha de almacén: existencias iniciales, compra, venta, compra y venta. «lotes» es lo que queda, [unidades, precio] */
function ficha({ met, c1, p1, v1, c2, p2, v2 }) {
  let lotes = [[E0.u, E0.p]],
    coste = 0,
    falta = 0;
  const filas = [];
  const total = () => lotes.reduce((a, [u, p]) => a + u * p, 0),
    unidades = () => lotes.reduce((a, [u]) => a + u, 0);
  const apunta = (t, mov, valor) => filas.push([t, mov, valor, unidades(), total()]);
  const compra = (t, u, p) => {
    if (!u) return;
    if (met === 'pmp') {
      const n = unidades() + u;
      lotes = [[n, (total() + u * p) / n]];
    } else lotes.push([u, p]);
    apunta(t, u, u * p);
  };
  const vende = (t, u) => {
    if (!u) return;
    let queda = u,
      sale = 0;
    while (queda > 0 && lotes.length) {
      const q = Math.min(queda, lotes[0][0]);
      sale += q * lotes[0][1];
      queda -= q;
      lotes[0][0] -= q;
      if (!lotes[0][0]) lotes.shift();
    }
    falta += queda;
    coste += sale;
    apunta(t, -(u - queda), -sale);
  };
  apunta('Inicio', 0, 0);
  compra('Compra 1', c1, p1);
  vende('Venta 1', v1);
  compra('Compra 2', c2, p2);
  vende('Venta 2', v2);
  const vendidas = v1 + v2 - falta;
  return {
    filas,
    coste,
    falta,
    vendidas,
    quedan: unidades(),
    valor: total(),
    lotes,
    margen: vendidas * PRECIO - coste,
  };
}
const eu = v => `${numero(v, 2)} €`;

export default {
  titulo: 'Valorar el almacén: PMP y FIFO',
  curso: '2.º',
  texto: 'Rellena la ficha de almacén con dos métodos y compara el beneficio que sale.',
  cursos: {
    2: [
      'Si compras lo mismo a precios distintos, ¿cuánto cuesta lo que vendes? Depende del método. El Plan General de Contabilidad español admite dos: precio medio ponderado (PMP) y FIFO.',
      'PMP = valor total de las existencias : unidades totales. Se recalcula después de cada compra, y todas las salidas llevan ese precio.',
      'FIFO (first in, first out): lo primero que entra es lo primero que sale. Lo que queda en el almacén está valorado a los precios más recientes.',
      'Si los precios suben, FIFO da un coste de ventas menor, un beneficio mayor y unas existencias finales más altas que el PMP. Si bajan, al revés.',
    ],
    mas2: [
      [
        '¿Y el LIFO?',
        'Valora las salidas al último precio. No lo admiten ni el Plan General de Contabilidad español ni las normas internacionales, aunque sí se usa en Estados Unidos.',
      ],
      [
        'Costes de tener almacén',
        'Hay costes de pedido, de almacenamiento y de rotura de stock: lo que se pierde por no tener género. El modelo de Wilson busca el tamaño de pedido que los hace mínimos.',
      ],
      ['Los datos', 'El género es ficticio. Se empieza con 100 unidades a 10 € y todas las ventas son a 25 €.'],
    ],
  },
  dibujo: lamina('#ffedd5', d => {
    for (const [x, y, c] of [
      [20, 52, '#0369a1'],
      [54, 52, '#0369a1'],
      [88, 52, '#d97706'],
      [37, 22, '#d97706'],
      [71, 22, '#15803d'],
    ]) {
      d.caja(x, y, 30, 27, c, { r: 2 });
      d.segmento(x + 15, y, x + 15, y + 27, 'rgba(255,255,255,.5)', 4);
    }
    d.segmento(126, 66, 144, 66, '#dc2626', 5);
    d.figura(
      [
        [154, 66],
        [142, 57],
        [142, 75],
      ],
      '#dc2626',
    );
    d.segmento(10, 81, 150, 81, '#475569', 4);
  }),
  lab: {
    pestana: 'La ficha',
    inicio: { met: 'pmp', c1: 100, p1: 12, v1: 120, c2: 100, p2: 12, v2: 60 },
    muestra: { met: 'fifo', p2: 16 },
    titular: {
      id: 'met',
      nombre: 'Método',
      opciones: [
        ['pmp', 'PMP'],
        ['fifo', 'FIFO'],
      ],
    },
    mandos: [
      ['c1', 'Compra 1', 0, 300, 20, 'unidades'],
      ['p1', 'A un precio de', 4, 20, 1, '€'],
      ['v1', 'Venta 1', 0, 300, 20, 'unidades'],
      ['c2', 'Compra 2', 0, 300, 20, 'unidades'],
      ['p2', 'A un precio de', 4, 20, 1, '€'],
      ['v2', 'Venta 2', 0, 300, 20, 'unidades'],
    ],
    calcula(E) {
      const este = ficha(E),
        otro = ficha({ ...E, met: E.met === 'pmp' ? 'fifo' : 'pmp' });
      return { ...este, otro, dif: este.margen - otro.margen };
    },
    etiqueta: s =>
      `Ficha de almacén por ${s.met === 'pmp' ? 'precio medio ponderado' : 'FIFO'}. Quedan ${s.quedan} unidades, que valen ${numero(s.valor, 2)} euros`,
    dibuja(s) {
      const col = [150, 372, 560, 720, 900],
        color = p => [VERDE, AZUL, NARANJA][[E0.p, s.p1, s.p2].indexOf(p)] ?? '#7c3aed';
      let x = 60;
      const ancho = Math.min(2.8, 840 / Math.max(1, s.quedan));
      return (
        rect(0, 0, 960, 480, '#fff') +
        rect(20, 16, 920, 48, '#e2e8f0', { r: 6 }) +
        ['Operación', 'Unidades', 'Importe', 'Quedan', 'Valor']
          .map((t, i) => texto(t, col[i], 47, 20, TINTA, i ? 'end' : 'middle'))
          .join('') +
        s.filas
          .map(([t, u, v, q, total], i) => {
            const y = 96 + i * 46;
            return (
              texto(t, col[0], y, 21) +
              texto(u ? `${u > 0 ? '+' : '−'}${numero(Math.abs(u))}` : '', col[1], y, 21, u < 0 ? ROJO : VERDE, 'end') +
              texto(v ? eu(v).replace('-', '−') : '', col[2], y, 21, v < 0 ? ROJO : VERDE, 'end') +
              texto(numero(q), col[3], y, 21, TINTA, 'end') +
              texto(eu(total), col[4], y, 21, TINTA, 'end') +
              segmento(20, y + 15, 940, y + 15, '#e2e8f0', 1.5)
            );
          })
          .join('') +
        texto('Lo que queda en el almacén', 60, 366, 20, GRIS, 'start') +
        (s.quedan ? '' : rect(60, 384, 840, 52, 'none', { trazo: CLARO, g: 3, guion: '9 8' })) +
        s.lotes
          .map(([u, p]) => {
            const w = u * ancho,
              q =
                rect(x, 384, w, 52, s.met === 'pmp' ? '#7c3aed' : color(p), { trazo: '#fff', g: 2 }) +
                (w > 120 ? texto(`${numero(u)} a ${eu(p)}`, x + w / 2, 417, 20, '#fff') : '');
            x += w;
            return q;
          })
          .join('') +
        serie(1, () =>
          s.falta ? texto(`Han faltado ${s.falta} unidades: rotura de stock`, 60, 464, 20, ROJO, 'start') : '',
        )
      );
    },
    nota: 'Se empieza con 100 unidades a 10 €. Cada unidad se vende a 25 €.',
    dice: s =>
      s.falta
        ? 'Se ha pedido más de lo que había: hay ventas perdidas.'
        : Math.abs(s.dif) < 0.005
          ? 'Con estos datos, los dos métodos dan lo mismo.'
          : `${s.met === 'pmp' ? 'El PMP' : 'FIFO'} da ${eu(Math.abs(s.dif))} ${s.dif > 0 ? 'más' : 'menos'} de margen que el otro método.`,
    panel: s => ({
      cifra: ['Margen bruto', eu(s.margen)],
      datos: [
        ['Ventas', `${numero(s.vendidas)} × ${PRECIO} € = ${eu(s.vendidas * PRECIO)}`],
        ['Coste de lo vendido', eu(s.coste)],
        ['Existencias finales', `${numero(s.quedan)} unidades`],
        ['Su valor', eu(s.valor)],
        ['Margen con el otro método', eu(s.otro.margen)],
      ],
    }),
    misiones: [
      [
        'Consigue un precio medio de 14 € justo después de la primera compra, con PMP.',
        '(100 × 10 + unidades × precio) : unidades totales. Deja la primera venta a cero para verlo mejor.',
        'Es una media ponderada: pesa más lo que hay en mayor cantidad.',
        s => s.met === 'pmp' && s.c1 > 0 && Math.abs((E0.u * E0.p + s.c1 * s.p1) / (E0.u + s.c1) - 14) < 1e-9,
      ],
      [
        'Con precios que suben, haz que FIFO dé al menos 100 € más de margen que PMP.',
        'Compra cada vez más caro y vende después de cada compra.',
        'FIFO saca primero lo barato: el coste baja y el beneficio contable sube.',
        s => s.met === 'fifo' && s.p1 > E0.p && s.p2 >= s.p1 && s.c2 > 0 && s.dif >= 100 && !s.falta,
      ],
      [
        'Ahora con precios que bajan: que gane el PMP.',
        'Las dos compras, por debajo de 10 €.',
        'Es el efecto contrario. El método no cambia el dinero que entra, solo cómo se reparte entre años.',
        s => s.met === 'pmp' && s.p1 < E0.p && s.p2 <= s.p1 && s.c1 > 0 && s.c2 > 0 && s.dif > 0 && !s.falta,
      ],
      [
        'Provoca una rotura de stock.',
        'Vende más de lo que tienes.',
        'Se pierde la venta, y quizá al cliente. Por eso existe el stock de seguridad.',
        s => s.falta > 0,
      ],
      [
        'Vende todo el almacén, al menos 300 unidades y con precios distintos. ¿Qué método gana?',
        'Las ventas tienen que sumar 100 más las compras.',
        'Si no queda nada, los dos coinciden: el coste total es el mismo.',
        s =>
          !s.quedan &&
          !s.falta &&
          s.vendidas >= 300 &&
          s.p1 !== s.p2 &&
          s.c1 > 0 &&
          s.c2 > 0 &&
          Math.abs(s.dif) < 0.005,
      ],
    ],
  },
};
