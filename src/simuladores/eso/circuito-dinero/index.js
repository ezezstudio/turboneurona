import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { AZUL, GRIS, MORADO, NARANJA, ROJO, VERDE, linea, rect, rotulo, texto, flecha } from '../../../motor/trazos.js';

const INICIO = 1000;
/* Reparto del dinero de un mes, en millones de euros */
function reparto({ renta, imp, aho, pre, gas }) {
  const impuestos = (renta * imp) / 100,
    libre = renta - impuestos,
    ahorro = (libre * aho) / 100,
    consumo = libre - ahorro,
    inversion = (ahorro * pre) / 100;
  return { impuestos, ahorro, consumo, inversion, proxima: consumo + inversion + gas };
}
const redondo = v => Math.round(v * 10) / 10;
function pasa(E) {
  E.renta = redondo(reparto(E).proxima);
  E.deuda = redondo(E.deuda + E.gas - (E.antes * E.imp) / 100);
  E.antes = E.renta;
  E.mes++;
  E.hist = [...E.hist, E.renta].slice(-25);
}

export default {
  titulo: 'El circuito del dinero',
  curso: '4.º',
  texto: 'Mueve el dinero entre familias, empresas, Estado y bancos, y mira si la economía crece.',
  simulador: true,
  cursos: {
    4: [
      'En la economía hay tres agentes. Las familias trabajan y consumen. Las empresas producen y pagan salarios. El Estado cobra impuestos, da servicios y ayuda a quien lo necesita.',
      'El dinero da vueltas: el gasto de unos es el ingreso de otros. Los salarios de este mes salen de lo que se vendió el anterior. Es el flujo circular de la renta.',
      'Hay salidas del circuito, el ahorro y los impuestos, y entradas, la inversión y el gasto público. Si entra más de lo que sale, la renta crece. Si sale más, baja.',
      'Los bancos convierten el ahorro en préstamos. Si no prestan, ese dinero se queda parado.',
    ],
    mas4: [
      [
        'El otro sentido',
        'Por cada euro que va en una dirección, algo va en la contraria: trabajo a cambio de salario, productos a cambio de dinero, hospitales y carreteras a cambio de impuestos.',
      ],
      [
        'La paradoja del ahorro',
        'Ahorrar es bueno para una familia. Si todas ahorran más a la vez y nadie invierte, las empresas venden menos, bajan los salarios y al final se ahorra menos.',
      ],
      [
        'Lo que falta',
        'El modelo no tiene comercio con otros países ni cuenta los precios. En la realidad, si se gasta más de lo que se puede producir, suben los precios.',
      ],
    ],
  },
  dibujo: lamina('#dcfce7', d => {
    d.traza('M46 26Q80 4 114 26', null, '#15803d', 5);
    d.figura(
      [
        [120, 32],
        [104, 28],
        [116, 16],
      ],
      '#15803d',
    );
    d.traza('M114 64Q80 86 46 64', null, '#d97706', 5);
    d.figura(
      [
        [40, 58],
        [56, 62],
        [44, 74],
      ],
      '#d97706',
    );
    d.figura(
      [
        [12, 46],
        [32, 28],
        [52, 46],
      ],
      '#dc2626',
    );
    d.caja(18, 45, 28, 20, '#fff', { trazo: '#dc2626', g: 2 });
    d.caja(106, 44, 40, 21, '#0369a1');
    d.caja(134, 30, 8, 16, '#0369a1');
    d.circulo(80, 45, 13, '#facc15', { trazo: '#a16207', g: 2.5 });
    d.texto('€', 80, 46, 15, '#a16207');
  }),
  lab: {
    pestana: 'El circuito',
    inicio: { imp: 20, aho: 10, pre: 100, gas: 200, renta: INICIO, antes: INICIO, deuda: 0, mes: 0, hist: [INICIO] },
    muestra: { mes: 6, hist: [1000, 1020, 1034, 1044, 1052, 1057, 1060], renta: 1060, gas: 220 },
    mandos: [
      ['aho', 'Las familias ahorran', 0, 40, 5, '%'],
      ['pre', 'Los bancos prestan', 0, 100, 10, '%'],
      ['imp', 'Impuestos', 0, 40, 5, '%'],
      ['gas', 'Gasto del Estado', 0, 500, 20, 'M€'],
      { boton: 'Pasa un mes', icono: 'pi pi-play', principal: true, hace: pasa },
      {
        boton: 'Pasa un año',
        icono: 'pi pi-forward',
        hace: E => {
          for (let i = 0; i < 12; i++) pasa(E);
        },
      },
      {
        boton: 'Volver al principio',
        icono: 'pi pi-refresh',
        no: s => !s.mes,
        hace: E => Object.assign(E, { renta: INICIO, antes: INICIO, deuda: 0, mes: 0, hist: [INICIO] }),
      },
    ],
    calcula(E) {
      const f = reparto(E);
      return {
        ...f,
        sale: f.ahorro + f.impuestos,
        entra: f.inversion + E.gas,
        saldo: f.impuestos - E.gas,
        cambio: f.proxima - E.renta,
      };
    },
    etiqueta: s => `La renta de este mes es de ${numero(s.renta)} millones. Las familias consumen ${numero(s.consumo)}`,
    dibuja(s) {
      const g = v => 3 + Math.min(22, v / 40),
        M = v => `${numero(v)} M€`,
        caja = (x, y, t, color) => rect(x - 92, y - 34, 184, 68, color, { r: 12 }) + texto(t, x, y + 8, 24, '#fff');
      const alto = Math.max(1200, ...s.hist) * 1.05;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        flecha(700, 78, 262, 78, VERDE, g(s.renta)) +
        flecha(260, 130, 698, 130, AZUL, g(s.consumo)) +
        flecha(120, 142, 120, 268, ROJO, g(s.impuestos)) +
        flecha(206, 142, 392, 262, NARANJA, g(s.ahorro)) +
        (s.inversion ? flecha(570, 262, 754, 142, NARANJA, g(s.inversion)) : '') +
        (s.gas
          ? linea(
              [
                [120, 338],
                [120, 366],
                [850, 366],
                [850, 160],
              ],
              ROJO,
              g(s.gas),
            ) + flecha(850, 170, 850, 142, ROJO, g(s.gas))
          : '') +
        caja(166, 104, 'Familias', '#be185d') +
        caja(794, 104, 'Empresas', AZUL) +
        caja(166, 304, 'Estado', '#b91c1c') +
        caja(480, 292, 'Bancos', MORADO) +
        rotulo(`salarios y rentas: ${M(s.renta)}`, 480, 58, 19, VERDE) +
        rotulo(`consumo: ${M(s.consumo)}`, 480, 162, 19, AZUL) +
        rotulo(`impuestos: ${M(s.impuestos)}`, 232, 238, 19, ROJO) +
        rotulo(`ahorro: ${M(s.ahorro)}`, 420, 204, 19, NARANJA) +
        rotulo(`inversión: ${M(s.inversion)}`, 750, 236, 19, NARANJA) +
        rotulo(`gasto público: ${M(s.gas)}`, 640, 354, 19, ROJO) +
        rect(60, 392, 840, 80, '#fff', { trazo: '#cbd5e1', g: 1.5 }) +
        linea(
          (s.hist.length > 1 ? s.hist : [s.renta, s.renta]).map((v, i) => [70 + i * 34, 468 - (v / alto) * 70]),
          VERDE,
          4,
        ) +
        texto('Renta de cada mes', 890, 412, 17, GRIS, 'end')
      );
    },
    nota: 'Los bancos prestan una parte de lo que se ahorra. Cifras inventadas, en millones de euros al mes. El grosor de las flechas sigue a la cantidad.',
    dice: s =>
      Math.abs(s.cambio) < 1
        ? 'Entra tanto como sale: la renta se mantiene.'
        : s.cambio > 0
          ? `Entra más de lo que sale: el mes que viene habrá ${numero(s.cambio)} M€ más.`
          : `Sale más de lo que entra: el mes que viene habrá ${numero(-s.cambio)} M€ menos.`,
    panel: s => ({
      cifra: ['Renta de este mes', `${numero(s.renta)} M€`],
      datos: [
        ['Mes', s.mes],
        ['Sale: ahorro e impuestos', `${numero(s.sale)} M€`],
        ['Entra: inversión y gasto', `${numero(s.entra)} M€`],
        [s.saldo < -0.5 ? 'Déficit del mes' : 'Superávit del mes', `${numero(Math.abs(s.saldo))} M€`],
        ['Deuda acumulada', `${numero(Math.max(0, s.deuda))} M€`],
      ],
    }),
    misiones: [
      [
        'Haz que la renta pase de 1.200 M€.',
        'Tiene que entrar más dinero del que sale. Deja pasar los meses.',
        'La economía crece. Mira también cuánto debe el Estado.',
        s => s.renta > 1200,
      ],
      [
        'Provoca una recesión: que la renta baje de 800 M€ sin tocar los impuestos ni el gasto.',
        '¿Y si el ahorro se queda parado en los bancos?',
        'Es la paradoja del ahorro: guardar todos a la vez, sin invertir, empobrece a todos.',
        s => s.renta < 800 && s.imp === 20 && s.gas === 200,
      ],
      [
        'Llega a una renta estable con las cuentas del Estado cuadradas, y con impuestos del 30 % o más.',
        'El gasto público tiene que ser igual a lo que se recauda, y los bancos, prestar todo.',
        'Más impuestos no hunden la economía si ese dinero vuelve al circuito.',
        s => s.mes > 0 && s.imp >= 30 && Math.abs(s.saldo) < 12 && Math.abs(s.cambio) < 12,
      ],
      [
        'Baja los impuestos al 10 % o menos y mantén el gasto en 200 M€. ¿Qué pasa con la deuda al cabo de un año?',
        'Pulsa «Pasa un año».',
        'La renta sube, pero lo que no se recauda se pide prestado, y habrá que devolverlo.',
        s => s.imp <= 10 && s.gas >= 200 && s.mes >= 12 && s.deuda > 500,
      ],
    ],
  },
};
