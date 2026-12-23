import { GRIS, rect, circ, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const COSAS = [
  ['goma', 'Goma', 60],
  ['zumo', 'Zumo', 135],
  ['cuento', 'Cuento', 780],
  ['balon', 'Balón', 1250],
];
const euros = c =>
  c % 100 ? (c < 100 ? `${c} cts` : `${numero(Math.floor(c / 100))} € y ${c % 100} cts`) : `${c / 100} €`;
const PIEZAS = [1000, 500, 200, 100, 50, 20, 10, 5];
const pinta = (v, x, y) =>
  v >= 500
    ? rect(x - 62, y - 30, 124, 60, v === 500 ? '#cbd5e1' : '#fca5a5', { trazo: GRIS, g: 2, r: 4 }) +
      texto(`${v / 100} €`, x, y + 9, 26)
    : circ(x, y, v === 200 ? 33 : v === 100 ? 30 : 27, v >= 100 ? '#e2e8f0' : v >= 10 ? '#fcd34d' : '#d6a06a', {
        trazo: v === 200 ? '#ca8a04' : GRIS,
        g: v === 200 ? 6 : 2,
      }) + texto(v >= 100 ? `${v / 100} €` : v, x, y + 8, 21);

export default {
  titulo: 'Monedas y billetes',
  curso: '1.º a 3.º',
  texto: 'Paga justo lo que cuesta cada cosa.',
  cursos: {
    1: ['Las monedas y los billetes valen distinto. Una moneda de 2 euros vale lo mismo que dos de 1 euro.'],
    2: [
      'Un euro son 100 céntimos. Con dos monedas de 50 céntimos tienes un euro.',
      'Se puede pagar lo mismo de muchas maneras.',
    ],
    3: [
      'Un precio como 1,35 € quiere decir 1 euro y 35 céntimos.',
      'Para usar pocas monedas, empieza siempre por la más grande que quepa.',
    ],
    mas3: [
      ['El cambio', 'Si pagas de más, te devuelven la diferencia. Con 2 € para algo de 1,35 €, te dan 65 céntimos.'],
    ],
  },
  lab: {
    pestana: 'La compra',
    inicio: { cosa: 'goma', pago: [] },
    muestra: { pago: [500, 200, 100, 50, 20] },
    titular: { id: 'cosa', nombre: 'Qué compras', opciones: COSAS.map(([id, n]) => [id, n]) },
    mandos: [
      ...PIEZAS.map(v => ({
        boton: v >= 100 ? `Añadir ${v / 100} €` : `Añadir ${v} cts`,
        icono: 'pi pi-plus',
        hace: E => {
          E.pago = [...E.pago, v].sort((a, b) => b - a);
        },
        no: s => s.pago.length >= 18,
      })),
      {
        boton: 'Quitar la última',
        icono: 'pi pi-minus',
        hace: E => {
          E.pago = E.pago.slice(0, -1);
        },
        no: s => !s.pago.length,
      },
      {
        boton: 'Vaciar la mesa',
        icono: 'pi pi-trash',
        hace: E => {
          E.pago = [];
        },
        no: s => !s.pago.length,
      },
    ],
    calcula(E) {
      const precio = COSAS.find(c => c[0] === E.cosa)[2],
        total = E.pago.reduce((a, b) => a + b, 0);
      return { precio, total, justo: precio === total, piezas: E.pago.length };
    },
    etiqueta: s => `Mesa con ${s.piezas} monedas y billetes: ${euros(s.total)}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#ecfdf5') +
      rect(30, 90, 900, 370, '#fff', { r: 6, trazo: '#a7f3d0' }) +
      texto(`Cuesta ${euros(s.precio)}`, 480, 58, 32) +
      s.pago.map((v, i) => pinta(v, 110 + (i % 6) * 148, 150 + Math.floor(i / 6) * 100)).join('') +
      (s.pago.length ? '' : texto('Pon aquí el dinero', 480, 280, 24, GRIS)),
    dice: s =>
      s.justo
        ? '¡Justo! Ni falta ni sobra.'
        : s.total > s.precio
          ? `Te has pasado por ${euros(s.total - s.precio)}.`
          : `Faltan ${euros(s.precio - s.total)}.`,
    panel: s => ({
      cifra: ['Has puesto', euros(s.total)],
      datos: [
        ['Precio', euros(s.precio)],
        ['Monedas y billetes', s.piezas],
      ],
    }),
    misiones: [
      [
        'Paga la goma con el dinero justo.',
        'Busca dos monedas que junten 60 céntimos.',
        '50 y 10 son 60. También valen tres de 20.',
        s => s.cosa === 'goma' && s.justo,
      ],
      [
        'Paga el zumo con 4 monedas.',
        'Empieza por la de 1 euro.',
        '1 €, 20, 10 y 5 céntimos: con las grandes primero usas menos.',
        s => s.cosa === 'zumo' && s.justo && s.piezas === 4,
      ],
      [
        'Paga el cuento sin usar billetes.',
        'Las monedas de 2 euros ayudan mucho.',
        'Un billete se puede cambiar por monedas que valgan lo mismo.',
        s => s.cosa === 'cuento' && s.justo && Math.max(...s.pago) < 500,
      ],
      [
        'Paga el balón con solo 3 piezas.',
        'Una de ellas es un billete de 10 euros.',
        '10 €, 2 € y 50 céntimos hacen 12 euros y medio.',
        s => s.cosa === 'balon' && s.justo && s.piezas === 3,
      ],
    ],
  },
};
