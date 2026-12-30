import { GRIS, AZUL, VERDE, ROJO, rect, circ, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const B = {
  pan: ['Pan', 0.25, 1.5, 100],
  gas: ['Gasolina', 0.4, 1.6, 80],
  ten: ['Zapatillas de una marca', 2.2, 80, 60],
  via: ['Viaje de vacaciones', 1.6, 600, 40],
  sal: ['Sal', 0.1, 0.6, 50],
};

export default {
  titulo: 'Elasticidad',
  curso: '1.º',
  texto: 'Sube el precio y mira si ingresas más o menos.',
  simulador: true,
  cursos: {
    1: [
      'La elasticidad-precio mide cuánto cambia la cantidad demandada cuando cambia el precio: Ed = −(variación % de la cantidad) : (variación % del precio).',
      'Si es mayor que 1, la demanda es elástica: reacciona mucho. Si es menor que 1, inelástica: reacciona poco. Depende de si hay sustitutos, de si es necesario, de cuánto pesa en el presupuesto y del tiempo.',
      'Los ingresos son precio × cantidad. Con demanda inelástica, subir el precio los aumenta. Con elástica, los reduce.',
    ],
    mas1: [
      [
        'Otras elasticidades',
        'La elasticidad-renta distingue los bienes de lujo (más de 1), los normales y los inferiores (negativa). La cruzada, los sustitutivos y los complementarios.',
      ],
      ['Impuestos', 'El tabaco y la gasolina llevan impuestos altos en parte por esto: se siguen comprando.'],
    ],
  },
  lab: {
    pestana: 'El producto',
    inicio: { b: 'pan', v: 0 },
    muestra: { b: 'ten', v: 25 },
    mandos: [
      { id: 'b', nombre: 'Producto', opciones: Object.entries(B).map(([k, v]) => [k, v[0]]) },
      ['v', 'Cambio del precio', -50, 80, 5, '%'],
    ],
    calcula(E) {
      const [, e, p, q] = B[E.b],
        P = p * (1 + E.v / 100),
        Q = q * (1 + E.v / 100) ** -e,
        vq = (Q / q - 1) * 100;
      return { e, p0: p, q0: q, P, Q, vq, I: P * Q, I0: p * q, vi: ((P * Q) / p / q - 1) * 100 };
    },
    etiqueta: s => `Los ingresos cambian un ${numero(s.vi, 0)} %`,
    dibuja(s) {
      const f = v => `${v < 0 ? '−' : '+'}${numero(Math.abs(v), 0)} %`,
        g = grafica({
          x: 60,
          y: 30,
          w: 460,
          h: 370,
          ejeX: [0, 250, 50, 'cantidad (% de la de antes)'],
          ejeY: [0, 200, 50, 'precio (% del de antes)'],
          curvas: [
            {
              pts: Array.from({ length: 131 }, (_, i) => 50 + i * 1.15)
                .map(v => [100 * (v / 100) ** -s.e, v])
                .filter(q => q[0] <= 250),
              color: AZUL,
              g: 5,
            },
          ],
        }),
        pc = 100 + s.v,
        qc = 100 + s.vq,
        b = (x, h, c, t, v) =>
          rect(x, 330 - h * 1.1, 100, h * 1.1, c) +
          texto(t, x + 50, 362, 20, GRIS) +
          texto(v, x + 50, 320 - h * 1.1, 22, c);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        rect(g.X(0), g.Y(100), g.X(100) - g.X(0), g.Y(0) - g.Y(100), '#94a3b8', { op: 0.25 }) +
        rect(g.X(0), g.Y(pc), g.X(Math.min(250, qc)) - g.X(0), g.Y(0) - g.Y(pc), s.vi >= 0 ? VERDE : ROJO, {
          op: 0.3,
        }) +
        circ(g.X(100), g.Y(100), 8, GRIS) +
        circ(g.X(Math.min(250, qc)), g.Y(pc), 10, ROJO) +
        texto(B[s.b][0], 755, 50, 29) +
        b(620, 100, '#94a3b8', 'ingresos antes', '100 %') +
        b(780, Math.min(210, 100 + s.vi), s.vi >= 0 ? VERDE : ROJO, 'ahora', f(s.vi)) +
        texto(`precio ${f(s.v)}   cantidad ${f(s.vq)}`, 755, 420, 24)
      );
    },
    nota: 'El rectángulo es el ingreso: precio por cantidad. Elasticidades orientativas, iguales en toda la curva.',
    panel: s => ({
      cifra: ['Elasticidad', s.v ? numero(s.e, 2) : 'cambia el precio'],
      datos: [
        ['Precio', `${numero(s.P, 2)} €`],
        ['Se venden', numero(s.Q, 0)],
        ['Ingresos', `${numero(s.I, 0)} €`],
      ],
      texto: !s.v
        ? ''
        : s.e < 1
          ? 'Demanda inelástica: la cantidad cambia menos que el precio.'
          : 'Demanda elástica: la cantidad cambia más que el precio.',
    }),
    misiones: [
      [
        'Sube los ingresos de la panadería.',
        '¿La gente deja de comprar pan si sube un poco?',
        'Con demanda inelástica, sube el precio y suben los ingresos.',
        s => s.b === 'pan' && s.vi > 5,
      ],
      [
        'Sube los ingresos de la marca de zapatillas al menos un 20 %.',
        'Hay otras marcas. ¿Subir o bajar?',
        'Con demanda elástica, conviene bajar. Pero ojo: ingresos no son beneficios.',
        s => s.b === 'ten' && s.vi >= 20,
      ],
      [
        'Encuentra el producto con la demanda más inelástica y dobla casi su precio: un 80 %.',
        'Algo barato, necesario y sin sustitutos.',
        'La sal: apenas se deja de comprar.',
        s => s.b === 'sal' && s.v === 80,
      ],
      [
        'Una agencia sube un 25 % sus viajes. Comprueba cómo cambian sus ingresos.',
        'Pon ese cambio.',
        'Pierde cerca de un 13 %: mucha gente elige otra cosa.',
        s => s.b === 'via' && s.v === 25,
      ],
    ],
  },
};
