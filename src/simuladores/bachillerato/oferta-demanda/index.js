import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  poli,
  linea,
  texto,
  grafica,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Oferta y demanda',
  curso: '1.º',
  texto: 'Mueve las curvas, pon impuestos y busca el equilibrio.',
  simulador: true,
  cursos: {
    1: [
      'La demanda dice cuánto se quiere comprar a cada precio: si sube el precio, baja. La oferta, cuánto se quiere vender: si sube el precio, sube. Donde se cruzan está el equilibrio.',
      'Si cambia el precio del propio bien, te mueves por la curva. Si cambia otra cosa, como la renta, la moda o los costes, se desplaza la curva entera.',
      'Un precio máximo por debajo del equilibrio crea escasez. Un precio mínimo por encima, excedente. Un impuesto separa lo que paga el comprador de lo que cobra el vendedor, y hay ventas que dejan de hacerse.',
    ],
    mas1: [
      [
        '¿Quién paga el impuesto?',
        'No depende de a quién se lo cobre la ley, sino de quién puede reaccionar menos al precio. Si los compradores no pueden dejar de comprar, lo pagan ellos casi entero.',
      ],
      [
        'El excedente',
        'El del consumidor es la diferencia entre lo que estaba dispuesto a pagar y lo que paga. El del productor, entre lo que cobra y lo mínimo que habría aceptado.',
      ],
    ],
  },
  lab: {
    pestana: 'El mercado',
    inicio: { d: 0, o: 0, m: 'li', p: 5, t: 2 },
    muestra: { m: 'im', t: 3 },
    titular: {
      id: 'm',
      nombre: 'Intervención',
      opciones: [
        ['li', 'Ninguna'],
        ['mx', 'Precio máximo'],
        ['mn', 'Precio mínimo'],
        ['im', 'Impuesto'],
      ],
    },
    mandos: [
      ['d', 'La demanda se desplaza', -40, 40, 5, ''],
      ['o', 'La oferta se desplaza', -40, 40, 5, ''],
      ['p', 'Precio fijado', 1, 11, 0.5, '€', s => s.m === 'mx' || s.m === 'mn'],
      ['t', 'Impuesto por unidad', 0, 6, 0.5, '€', s => s.m === 'im'],
    ],
    calcula(E) {
      const qd = p => Math.max(0, 120 + E.d - 10 * p),
        qo = p => Math.max(0, 10 * p + E.o),
        pe = (120 + E.d - E.o) / 20,
        qe = qd(pe),
        fija = E.m === 'mx' ? E.p < pe : E.m === 'mn' ? E.p > pe : false;
      let pc = pe,
        pv = pe,
        q = qe;
      if (fija) {
        pc = pv = E.p;
        q = Math.min(qd(E.p), qo(E.p));
      }
      if (E.m === 'im') {
        pc = pe + E.t / 2;
        pv = pe - E.t / 2;
        q = qd(pc);
      }
      return {
        pe,
        qe,
        qd,
        qo,
        fija,
        pc,
        pv,
        q,
        falta: fija ? qd(E.p) - qo(E.p) : 0,
        rec: E.m === 'im' ? E.t * q : 0,
        irr: (qe - q) ** 2 / 20,
      };
    },
    etiqueta: s => `Se venden ${numero(s.q, 0)} unidades a ${numero(s.pc, 2)} euros`,
    dibuja(s) {
      const g = grafica({
          x: 70,
          y: 20,
          w: 560,
          h: 400,
          ejeX: [0, 160, 20, 'unidades'],
          ejeY: [0, 16, 2, 'precio (€)'],
          curvas: [
            {
              pts: [
                [0, (120 + s.d) / 10],
                [Math.min(160, 120 + s.d), Math.max(0, (s.d - 40) / 10)],
              ],
              color: AZUL,
              g: 5,
            },
            {
              pts: [
                [Math.max(0, s.o), Math.max(0, -s.o / 10)],
                [160, (160 - s.o) / 10],
              ],
              color: NARANJA,
              g: 5,
            },
          ],
        }),
        X = g.X,
        Y = g.Y;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        (s.m === 'im' && s.t
          ? poli(
              [
                [X(0), Y(s.pc)],
                [X(s.q), Y(s.pc)],
                [X(s.q), Y(s.pv)],
                [X(0), Y(s.pv)],
              ],
              VERDE,
              { op: 0.3 },
            ) +
            poli(
              [
                [X(s.q), Y(s.pc)],
                [X(s.qe), Y(s.pe)],
                [X(s.q), Y(s.pv)],
              ],
              ROJO,
              { op: 0.4 },
            )
          : '') +
        (s.m === 'mx' || s.m === 'mn' ? segmento(X(0), Y(s.p), X(160), Y(s.p), ROJO, 3, { guion: true }) : '') +
        (s.fija ? segmento(X(s.qd(s.p)), Y(s.p), X(s.qo(s.p)), Y(s.p), ROJO, 9) : '') +
        circ(X(s.qe), Y(s.pe), 8, '#fff', { trazo: TINTA, g: 3 }) +
        linea(
          [
            [X(0), Y(s.pc)],
            [X(s.q), Y(s.pc)],
            [X(s.q), Y(0)],
          ],
          GRIS,
          2,
          { guion: true },
        ) +
        circ(X(s.q), Y(s.pc), 8, VERDE) +
        texto('paga el comprador', 800, 70, 21, GRIS) +
        texto(`${numero(s.pc, 2)} €`, 800, 112, 36, AZUL) +
        texto('cobra el vendedor', 800, 170, 21, GRIS) +
        texto(`${numero(s.pv, 2)} €`, 800, 212, 36, NARANJA) +
        texto('se venden', 800, 270, 21, GRIS) +
        texto(numero(s.q, 0), 800, 312, 36) +
        texto(
          s.falta > 0
            ? `faltan ${numero(s.falta, 0)}`
            : s.falta < 0
              ? `sobran ${numero(-s.falta, 0)}`
              : s.m === 'im'
                ? `recauda ${numero(s.rec, 0)} €`
                : 'en equilibrio',
          800,
          384,
          27,
          s.falta ? ROJO : VERDE,
        )
      );
    },
    nota: 'Azul, demanda; naranja, oferta. Con impuesto: verde, lo que se recauda; rojo, el valor de las ventas que ya no se hacen.',
    dice: s =>
      (s.m === 'mx' || s.m === 'mn') && !s.fija ? 'A ese precio la norma no cambia nada: el mercado ya la cumple.' : '',
    panel: s => ({
      datos: [
        ['Precio de equilibrio', `${numero(s.pe, 2)} €`],
        ['Cantidad de equilibrio', numero(s.qe, 0)],
        ...(s.m === 'im' ? [['Pérdida de eficiencia', `${numero(s.irr, 1)} €`]] : []),
      ],
    }),
    misiones: [
      [
        'Una mala cosecha: haz que suba el precio y baje la cantidad, sin intervención.',
        '¿Qué curva se mueve cuando se produce menos?',
        'La oferta, hacia la izquierda.',
        s => s.m === 'li' && s.o < 0 && s.pe > 6 && s.qe < 60,
      ],
      [
        'El producto se pone de moda: que suban a la vez el precio y la cantidad.',
        'Mueve la otra curva.',
        'La demanda, hacia la derecha.',
        s => s.m === 'li' && s.pe > 6 && s.qe > 60,
      ],
      [
        'Pon un precio máximo que deje sin producto a 40 compradores o más.',
        'Por debajo del equilibrio.',
        'Hay escasez: colas, listas de espera o mercado negro.',
        s => s.m === 'mx' && s.falta >= 40,
      ],
      [
        'Encuentra el impuesto que más recauda.',
        'No es el más alto de todos: mira cuánto se vende. Con las curvas del principio, compara varios.',
        'Con 6 € se recauda el máximo de este mando, pero se vende la mitad. Con más de 6 volvería a bajar.',
        s => s.m === 'im' && s.t === 6 && !s.d && !s.o,
      ],
    ],
  },
};
