import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'El punto muerto',
  curso: '4.º',
  texto: 'Pon precio a un producto y averigua cuándo empiezas a ganar.',
  simulador: true,
  cursos: {
    4: [
      'Un negocio tiene costes fijos, que se pagan aunque no vendas nada, y variables, que crecen con lo que produces. El ingreso es el precio por las unidades vendidas.',
      'El punto muerto, o umbral de rentabilidad, es cuántas unidades hay que vender para no perder ni ganar: costes fijos : (precio − coste variable).',
    ],
    mas4: [
      [
        'El precio no es libre',
        'Si lo subes, ganas más con cada una, pero vendes menos. En este simulador, cada euro de más quita clientes.',
      ],
      ['Margen', 'La diferencia entre el precio y el coste variable. Si es negativo, cuanto más vendas, más pierdes.'],
    ],
  },
  lab: {
    pestana: 'El negocio',
    inicio: { f: 600, v: 4, p: 5, pub: 0 },
    muestra: { p: 10 },
    mandos: [
      ['f', 'Costes fijos al mes', 100, 2000, 50, '€'],
      ['v', 'Coste de cada camiseta', 1, 12, 0.5, '€'],
      ['p', 'Precio de venta', 1, 25, 0.5, '€'],
      ['pub', 'Publicidad al mes', 0, 500, 50, '€'],
    ],
    calcula(E) {
      const F = E.f + E.pub,
        m = E.p - E.v,
        n = Math.max(0, Math.round((260 - 10 * E.p) * (1 + 0.5 * (1 - Math.exp(-E.pub / 200))))),
        b = n * m - F;
      return { F, m, n, b, mu: m > 0 ? Math.ceil(F / m) : null, ing: n * E.p, cos: F + n * E.v };
    },
    etiqueta: s => `Vendes ${s.n} camisetas y ${s.b >= 0 ? 'ganas' : 'pierdes'} ${numero(Math.abs(s.b), 0)} euros`,
    dibuja(s) {
      const X = Math.min(400, Math.max(100, Math.ceil((Math.max(s.n, s.mu ?? 0) * 1.2) / 50) * 50)),
        M0 = Math.max(s.p, s.v) * X + s.F,
        p = 10 ** Math.floor(Math.log10(M0)),
        paso = M0 / p > 5 ? p * 2 : M0 / p > 2 ? p : p / 2,
        M = Math.ceil(M0 / paso) * paso;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          x: 100,
          w: 540,
          ejeX: [0, X, X / 5, 'camisetas'],
          ejeY: [0, M, paso, '€'],
          curvas: [
            { f: x => s.p * x, color: VERDE },
            { f: x => s.F + s.v * x, color: ROJO },
            {
              pts: [
                [0, s.F],
                [X, s.F],
              ],
              color: GRIS,
              guion: true,
              g: 3,
            },
          ],
          puntos: [...(s.mu && s.mu <= X ? [[s.mu, s.mu * s.p, NARANJA, 'punto muerto']] : []), [s.n, s.ing, AZUL]],
        }) +
        texto('ingresos', 120, 50, 21, VERDE, 'start') +
        texto('costes', 250, 50, 21, ROJO, 'start') +
        texto('Vendes', 800, 80, 22, GRIS) +
        texto(`${s.n}`, 800, 128, 44, AZUL) +
        texto('Necesitas', 800, 190, 22, GRIS) +
        texto(s.mu ? `${numero(s.mu, 0)}` : 'imposible', 800, 236, 38, NARANJA) +
        texto(s.b >= 0 ? 'Ganas' : 'Pierdes', 800, 310, 22, GRIS) +
        texto(`${numero(Math.abs(s.b), 0)} €`, 800, 360, 46, s.b >= 0 ? VERDE : ROJO)
      );
    },
    nota: 'Vendes camisetas pintadas a mano. La demanda es inventada: a más precio, menos ventas; la publicidad ayuda, cada vez menos.',
    dice: s =>
      s.m <= 0
        ? 'Pierdes con cada camiseta que vendes.'
        : s.b < 0
          ? 'No llegas al punto muerto.'
          : 'Pasas del punto muerto: ganas dinero.',
    panel: s => ({
      cifra: [s.b >= 0 ? 'Beneficio' : 'Pérdida', `${numero(Math.abs(s.b), 0)} €`],
      datos: [
        ['Margen por camiseta', `${s.m < 0 ? '−' : ''}${numero(Math.abs(s.m), 2)} €`],
        ['Ingresos', `${numero(s.ing, 0)} €`],
        ['Costes', `${numero(s.cos, 0)} €`],
      ],
    }),
    misiones: [
      [
        'Gana dinero sin tocar los costes: solo el precio.',
        'Sube el precio, pero sin pasarte.',
        'El margen crece más deprisa de lo que caen las ventas… hasta cierto punto.',
        s => s.f === 600 && s.v === 4 && !s.pub && s.b > 0,
      ],
      [
        'Encuentra el precio que da más beneficio con esos mismos costes.',
        'Prueba a los dos lados de 15.',
        'Con 15 €: 110 camisetas a 11 € de margen. Más caro o más barato, ganas menos.',
        s => s.f === 600 && s.v === 4 && !s.pub && s.b >= 610,
      ],
      [
        'Encuentra un caso en el que, cuanto más vendes, más pierdes.',
        'Vende por debajo de lo que te cuesta.',
        'El margen es negativo: no hay punto muerto.',
        s => s.m < 0,
      ],
      [
        'Con 600 € de costes fijos y 4 € por camiseta, gana más de 780 €.',
        'Prueba con publicidad, pero no toda.',
        'La publicidad es un gasto que puede traer más de lo que cuesta.',
        s => s.f === 600 && s.v === 4 && s.b > 780,
      ],
    ],
  },
};
