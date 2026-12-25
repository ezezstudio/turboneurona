import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const PR = [100, 112, 128, 145, 166, 190, 216, 175, 128, 98, 70, 48, 36, 30, 27];

export default {
  titulo: 'El crac de 1929',
  curso: '4.º',
  texto: 'Compra acciones a crédito y mira qué pasa cuando bajan.',
  cursos: {
    4: [
      'En los años veinte, mucha gente en Estados Unidos compraba acciones con dinero prestado. Mientras subían, ganaba. Los precios se alejaron del valor real de las empresas: era una burbuja.',
      'En octubre de 1929 todos quisieron vender a la vez. Los precios se hundieron, los bancos quebraron y empezó la Gran Depresión. En 1933, uno de cada cuatro trabajadores estadounidenses estaba sin trabajo.',
    ],
    mas4: [
      [
        'Comprar a crédito',
        'Si pones 100 y te prestan 900, con una bajada del 10 % ya lo has perdido todo. Y sigues debiendo los 900.',
      ],
      ['El New Deal', 'Desde 1933, Roosevelt usó dinero público para dar trabajo y puso reglas a los bancos.'],
      [
        'Llegó a Europa',
        'Estados Unidos retiró sus préstamos. En Alemania, el desempleo ayudó a que Hitler ganara votos.',
      ],
    ],
  },
  lab: {
    pestana: 'Tu dinero',
    inicio: { d: 0, p: 0, m: 0, acc: 0, deu: 0, ent: 0, liq: 1000, ya: false },
    muestra: { m: 9 },
    mandos: [
      ['p', 'Por cada dólar tuyo, prestados', 0, 9, 1, '$', s => !s.acc],
      {
        boton: 'Comprar con todo',
        icono: 'pi pi-plus',
        principal: true,
        si: s => !s.acc,
        no: s => s.neto <= 0 || s.m >= 14,
        hace: E => {
          E.ent = E.m;
          E.deu = E.liq * E.p;
          E.acc = (E.liq * (1 + E.p)) / PR[E.m];
          E.liq = 0;
        },
      },
      {
        boton: 'Vender todo',
        icono: 'pi pi-minus',
        si: s => !!s.acc,
        hace: E => {
          E.liq = E.acc * PR[E.m] - E.deu;
          E.acc = 0;
          E.deu = 0;
          E.ya = true;
        },
      },
      {
        boton: 'Pasar tres meses',
        icono: 'pi pi-forward',
        no: s => s.m >= 14,
        hace: E => {
          E.m++;
        },
      },
    ],
    calcula(E) {
      const neto = E.liq + E.acc * PR[E.m] - E.deu;
      return { neto, precio: PR[E.m], valor: E.acc * PR[E.m] };
    },
    etiqueta: s => `La acción vale ${s.precio} dólares y tú tienes ${numero(s.neto, 0)}`,
    dibuja(s) {
      const f = ['1928', '', '', '', '1929', '', '', '', '1930', '', '', '', '1931', '', ''];
      const g = grafica({
        x: 80,
        w: 560,
        h: 360,
        ejeX: [0, 14, 1, ''],
        ejeY: [0, 240, 40, 'precio ($)'],
        sinNumeros: true,
        curvas: [{ pts: PR.slice(0, s.m + 1).map((v, i) => [i, v]), color: s.m > 6 ? ROJO : VERDE }],
        puntos: [[s.m, s.precio, AZUL]],
      });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        [0, 80, 160, 240].map(v => texto(v, 70, g.Y(v) + 6, 18, GRIS, 'end')).join('') +
        f.map((t, i) => (t ? texto(t, g.X(i), 418, 19, GRIS) : '')).join('') +
        (s.acc
          ? segmento(g.X(s.ent), 30, g.X(s.ent), 390, NARANJA, 3, { guion: true }) +
            texto('compraste', g.X(s.ent) + 6, 50, 18, NARANJA, 'start')
          : '') +
        texto('Tuyo de verdad', 800, 90, 24, GRIS) +
        texto(`${numero(s.neto, 0)} $`, 800, 145, 50, s.neto < 0 ? ROJO : s.neto > 1000 ? VERDE : TINTA) +
        (s.acc
          ? texto(`Acciones: ${numero(s.valor, 0)} $`, 800, 220, 22) +
            texto(`Debes: ${numero(s.deu, 0)} $`, 800, 255, 22, s.deu ? ROJO : TINTA)
          : texto('Sin acciones', 800, 220, 22)) +
        (s.neto <= 0 ? texto('Arruinado', 800, 330, 36, ROJO) : '')
      );
    },
    nota: 'Precios simplificados, con la forma que siguió la Bolsa de Nueva York entre 1928 y 1931. Empiezas con 1.000 dólares y no se cobran intereses.',
    dice: s =>
      s.m === 14
        ? 'Fin. Pulsa «Empezar de nuevo» para probar otra cosa.'
        : s.neto <= 0
          ? 'Debes más de lo que tienes. El banco también pierde.'
          : s.m < 6
            ? 'Todo sube. En la peluquería te recomiendan acciones.'
            : s.m === 6
              ? 'Récord histórico. ¿Seguirá subiendo?'
              : 'Todo el mundo quiere vender y nadie quiere comprar.',
    panel: s => ({
      cifra: ['Tu dinero', `${numero(s.neto, 0)} $`],
      datos: [
        ['Precio de la acción', `${s.precio} $`],
        ['Deuda', `${numero(s.deu, 0)} $`],
      ],
      texto: 'El préstamo multiplica lo que ganas y también lo que pierdes.',
    }),
    misiones: [
      [
        'Sin pedir prestado, gana dinero: vende con más de 1.500 dólares.',
        'Compra pronto y vende antes de otoño de 1929.',
        'Con la Bolsa subiendo, parecía fácil.',
        s => s.ya && !s.acc && s.p === 0 && s.liq > 1500,
      ],
      [
        'Gana mucho más usando préstamos: vende con más de 5.000.',
        'Pide prestado al comprar y vende arriba.',
        'Por eso tanta gente lo hacía.',
        s => s.ya && !s.acc && s.liq > 5000,
      ],
      [
        'Compra en lo más alto con 3 dólares prestados o más por cada uno tuyo y mira qué pasa.',
        'Avanza hasta el récord antes de comprar.',
        'Con una bajada del 19 % ya casi no queda nada tuyo. Después, solo deudas.',
        s => s.acc && s.ent === 6 && s.p >= 3 && s.neto < 0,
      ],
      [
        'Compra en lo más alto sin préstamo y aguanta hasta el final.',
        'Compra con cero prestado y pasa el tiempo.',
        'Pierdes casi nueve de cada diez dólares, pero no debes nada.',
        s => s.acc && s.ent === 6 && s.p === 0 && s.m === 14,
      ],
    ],
  },
};
