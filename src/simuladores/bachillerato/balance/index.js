import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { GRIS, ROJO, TINTA, rect, segmento, texto } from '../../../motor/trazos.js';

const K = v => `${numero(v)} mil €`;
const ESTADO = {
  t: ['Equilibrio total', 'No hay deudas. Es muy seguro, pero quizá la empresa renuncia a crecer.'],
  n: ['Equilibrio financiero normal', 'El activo corriente cubre las deudas a corto plazo y sobra un margen.'],
  s: [
    'Desequilibrio a corto plazo',
    'Vence más deuda de la que se puede pagar pronto. Puede acabar en suspensión de pagos.',
  ],
  q: [
    'Desequilibrio a largo plazo',
    'Se debe más de lo que se tiene: patrimonio neto negativo. Es la quiebra técnica.',
  ],
};

export default {
  titulo: 'El balance de una empresa',
  curso: '2.º',
  texto: 'Compra, cobra y pide préstamos, y mira si la empresa puede pagar lo que debe.',
  simulador: true,
  cursos: {
    2: [
      'El balance es una foto del patrimonio en un momento dado. A la izquierda, el activo: en qué se ha invertido. A la derecha, el patrimonio neto y el pasivo: de dónde ha salido el dinero. Siempre suman lo mismo.',
      'El activo no corriente se queda más de un año (locales, máquinas). El corriente se renueva dentro del año: existencias, clientes y tesorería. El pasivo se separa igual, según cuándo vence.',
      'Fondo de maniobra = activo corriente − pasivo corriente. Si es positivo, una parte del activo corriente se paga con dinero a largo plazo, y hay margen.',
      'Ratios frecuentes: liquidez general = AC : PC; tesorería = (AC − existencias) : PC; garantía = activo : pasivo; endeudamiento = pasivo : (PN + pasivo).',
    ],
    mas2: [
      [
        'Valores de referencia',
        'Los libros recomiendan una liquidez de 1,5 a 2 y un endeudamiento de 0,4 a 0,6. Dependen del sector: un supermercado cobra al contado y paga a 60 días, y puede vivir con un fondo de maniobra negativo.',
      ],
      [
        'Partida doble',
        'Cada operación cambia al menos dos partidas. Comprar una máquina al contado no cambia el total. Comprarla con un préstamo lo aumenta a los dos lados.',
      ],
      [
        'Balance y resultados',
        'El balance es una foto; la cuenta de pérdidas y ganancias, la película del año. El beneficio que no se reparte acaba en el patrimonio neto, como reservas.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.caja(24, 10, 54, 38, '#0369a1');
    d.caja(24, 50, 54, 30, '#38bdf8');
    d.caja(82, 10, 54, 28, '#15803d');
    d.caja(82, 40, 54, 20, '#d97706');
    d.caja(82, 62, 54, 18, '#dc2626');
  }),
  lab: {
    pestana: 'El balance',
    inicio: { nc: 100, ex: 40, cl: 30, te: 20, lp: 60, cp: 50, hechas: '' },
    muestra: { nc: 120, ex: 40, cl: 40, te: 30, lp: 60, cp: 50 },
    mandos: [
      ['nc', 'Activo no corriente', 0, 200, 10, 'mil €'],
      ['ex', 'Existencias', 0, 100, 10, 'mil €'],
      ['cl', 'Clientes que deben', 0, 100, 10, 'mil €'],
      ['te', 'Tesorería', 0, 100, 10, 'mil €'],
      ['lp', 'Deudas a largo plazo', 0, 200, 10, 'mil €'],
      ['cp', 'Deudas a corto plazo', 0, 200, 10, 'mil €'],
      ...[
        [
          'Cobrar 10 de clientes',
          s => s.cl < 10 || s.te > 90,
          E => {
            E.cl -= 10;
            E.te += 10;
          },
        ],
        [
          'Pagar 10 a proveedores',
          s => s.te < 10 || s.cp < 10,
          E => {
            E.te -= 10;
            E.cp -= 10;
          },
        ],
        [
          'Pasar 10 de deuda a largo plazo',
          s => s.cp < 10 || s.lp > 190,
          E => {
            E.cp -= 10;
            E.lp += 10;
            E.hechas = 'r';
          },
        ],
        [
          'Vender al contado 10 de género por 20',
          s => s.ex < 10 || s.te > 80,
          E => {
            E.ex -= 10;
            E.te += 20;
          },
        ],
      ].map(([boton, no, hace]) => ({ boton, icono: 'pi pi-pencil', no, hace })),
    ],
    calcula({ nc, ex, cl, te, lp, cp }) {
      const ac = ex + cl + te,
        activo = nc + ac,
        pasivo = lp + cp,
        pn = activo - pasivo,
        fm = ac - cp;
      return {
        ac,
        activo,
        pasivo,
        pn,
        fm,
        liquidez: cp ? ac / cp : null,
        caja: cp ? (cl + te) / cp : null,
        garantia: pasivo ? activo / pasivo : null,
        deuda: activo ? pasivo / activo : 0,
        estado: pn < 0 ? 'q' : fm < 0 ? 's' : pasivo === 0 ? 't' : 'n',
      };
    },
    etiqueta: s =>
      `Un balance con ${s.activo} mil euros de activo, ${s.pasivo} mil de pasivo y ${s.pn} mil de patrimonio neto`,
    dibuja(s) {
      const total = Math.max(s.activo, s.pasivo, 10),
        k = 390 / total,
        pila = (x, partes) => {
          let y = 60;
          return partes
            .filter(p => p[1] > 0)
            .map(([t, v, color, tinta = '#fff']) => {
              const h = v * k,
                q =
                  rect(x, y, 276, h, color, { trazo: '#fff', g: 3 }) +
                  (h > 24 ? texto(`${t}: ${numero(v)}`, x + 138, y + h / 2 + 7, 19, tinta) : '');
              y += h;
              return q;
            })
            .join('');
        };
      const ry = v => 60 + v * k;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto('Activo', 268, 40, 24) +
        texto('Patrimonio neto y pasivo', 566, 40, 24) +
        pila(130, [
          ['No corriente', s.nc, '#075985'],
          ['Existencias', s.ex, '#0284c7'],
          ['Clientes', s.cl, '#38bdf8', TINTA],
          ['Tesorería', s.te, '#bae6fd', TINTA],
          ['Falta', Math.max(0, -s.pn), '#fecaca', ROJO],
        ]) +
        pila(420, [
          ['Patrimonio', Math.max(0, s.pn), '#15803d'],
          ['Deuda larga', s.lp, '#b45309'],
          ['Deuda corta', s.cp, '#dc2626'],
        ]) +
        /* Fondo de maniobra: lo que hay entre los dos cortes, solo si la empresa no está en quiebra */
        (s.pn >= 0 && s.fm
          ? segmento(700, ry(s.nc), 760, ry(s.nc), TINTA, 3) +
            segmento(700, ry(s.pn + s.lp), 760, ry(s.pn + s.lp), TINTA, 3) +
            rect(712, Math.min(ry(s.nc), ry(s.pn + s.lp)), 36, Math.abs(s.fm) * k, s.fm > 0 ? '#86efac' : '#fca5a5') +
            texto('Fondo de', 860, 236, 20, GRIS) +
            texto('maniobra', 860, 262, 20, GRIS) +
            texto(`${s.fm > 0 ? '+' : '−'}${numero(Math.abs(s.fm))}`, 860, 296, 26, s.fm > 0 ? '#15803d' : ROJO)
          : '')
      );
    },
    nota: 'En miles de euros. El patrimonio neto es lo que queda al restar las deudas al activo.',
    dice: s => ESTADO[s.estado][1],
    panel: s => ({
      lema: ESTADO[s.estado][0],
      cifra: ['Fondo de maniobra', K(s.fm)],
      datos: [
        ['Activo = PN + pasivo', `${numero(s.activo)} = ${numero(s.pn)} + ${numero(s.pasivo)}`],
        ['Liquidez general', s.liquidez === null ? 'sin deuda corta' : numero(s.liquidez, 2)],
        ['Tesorería', s.caja === null ? 'sin deuda corta' : numero(s.caja, 2)],
        ['Garantía', s.garantia === null ? 'sin deudas' : numero(s.garantia, 2)],
        ['Endeudamiento', numero(s.deuda, 2)],
      ],
    }),
    misiones: [
      [
        'Consigue una liquidez general entre 1,5 y 2 con menos deuda a corto plazo que al empezar.',
        'Paga a proveedores y fíjate en qué dos partidas cambian.',
        'Pagar reduce a la vez el activo y el pasivo corrientes, y mejora la ratio si era mayor que 1.',
        s => s.cp < 50 && s.liquidez >= 1.5 && s.liquidez <= 2 + 1e-9,
      ],
      [
        'Lleva la empresa a una posible suspensión de pagos, con patrimonio neto positivo.',
        'El pasivo corriente tiene que ser mayor que el activo corriente.',
        'Puede tener muchos locales y no poder pagar una factura el viernes.',
        s => s.estado === 's',
      ],
      [
        'Arréglalo sin que cambie el total del activo: renegocia la deuda.',
        'Pasa deuda de corto a largo plazo con el botón hasta que el fondo de maniobra sea de 20 o más.',
        'Se debe lo mismo, pero hay tiempo para pagarlo.',
        s => s.hechas === 'r' && s.estado === 'n' && s.fm >= 20 && s.lp > 60,
      ],
      [
        'Llega a la quiebra técnica.',
        'Las deudas tienen que superar a todo el activo.',
        'Aunque lo vendiera todo, no podría pagar. La ratio de garantía baja de 1.',
        s => s.estado === 'q',
      ],
      [
        'Diseña una empresa con endeudamiento entre 0,4 y 0,6, liquidez entre 1,5 y 2 y un activo de al menos 300.',
        'Empieza por el activo. Después, reparte la deuda sobre todo a largo plazo.',
        'Es un balance que un banco miraría con buenos ojos.',
        s => s.activo >= 300 && s.deuda >= 0.4 && s.deuda <= 0.6 && s.liquidez >= 1.5 && s.liquidez <= 2,
      ],
    ],
  },
};
