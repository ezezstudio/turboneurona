import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, camino, texto, flecha, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Cinética química',
  curso: '2.º',
  texto: 'Cambia la energía de activación, la temperatura y el orden.',
  simulador: true,
  cursos: {
    2: [
      'La velocidad de una reacción se escribe v = k·[A]ⁿ. El exponente n, el orden, no sale de la ecuación ajustada: se mide en el laboratorio.',
      'Para reaccionar, las moléculas tienen que chocar con energía suficiente, la de activación, Eₐ, y con buena orientación. La ecuación de Arrhenius lo resume: k = A·e^(−Eₐ : RT).',
      'Un catalizador ofrece otro camino con menos energía de activación. Acelera la reacción directa y la inversa, no se gasta y no cambia ni ΔH ni el equilibrio.',
    ],
    mas2: [
      [
        'Diez grados más',
        'Con una energía de activación de unos 50 kJ/mol, subir 10 °C casi dobla la velocidad. Por eso la nevera conserva los alimentos.',
      ],
      [
        'El tiempo de semirreacción',
        'En las reacciones de primer orden es constante: ln 2 : k. Es lo que pasa en la desintegración radiactiva.',
      ],
      ['El catalizador del coche', 'Lleva platino, paladio y rodio, y convierte gases tóxicos en otros menos dañinos.'],
    ],
  },
  lab: {
    pestana: 'La reacción',
    inicio: { n: 1, c: 1, T: 300, Ea: 60, k: 0, t: 0, va: false },
    muestra: { t: 30 },
    mandos: [
      {
        id: 'n',
        nombre: 'Orden',
        opciones: [
          [0, 'Cero'],
          [1, 'Uno'],
          [2, 'Dos'],
        ],
      },
      ['c', 'Concentración inicial', 0.2, 2, 0.1, 'mol/L'],
      ['T', 'Temperatura', 280, 400, 5, 'K'],
      ['Ea', 'Energía de activación', 40, 90, 1, 'kJ/mol'],
      {
        id: 'k',
        nombre: 'Catalizador',
        opciones: [
          [0, 'Sin él'],
          [1, 'Con él'],
        ],
      },
      {
        boton: 'Empezar',
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          E.t = 0;
          E.va = true;
        },
      },
    ],
    anima(E, dt) {
      if (E.va) {
        E.t += dt * 12;
        if (E.t >= 100) {
          E.t = 100;
          E.va = false;
        }
      }
    },
    calcula(E) {
      const ea = E.Ea * (E.k ? 0.8 : 1),
        K = 6e8 * Math.exp((-ea * 1000) / 8.314 / E.T),
        C = t => (E.n === 0 ? Math.max(0, E.c - K * t) : E.n === 1 ? E.c * Math.exp(-K * t) : E.c / (1 + E.c * K * t)),
        m = E.n === 0 ? E.c / 2 / K : E.n === 1 ? Math.LN2 / K : 1 / K / E.c;
      return { ea, ka: K, C, m, v: K * E.c ** E.n, q: C(E.t), f: Math.exp((-ea * 1000) / 8.314 / E.T) };
    },
    etiqueta: s => `Tiempo de semirreacción de ${numero(s.m, 1)} segundos`,
    dibuja(s) {
      const M = Math.ceil(s.c * 2) / 2,
        Y = e => 210 - e * 1.5,
        H = s.ea,
        cur = (e, c, g) =>
          camino(`M590 ${Y(0)}H640C700 ${Y(0)} 700 ${Y(e)} 750 ${Y(e)}S800 ${Y(-30)} 860 ${Y(-30)}H920`, 'none', {
            trazo: c,
            g: 5,
            guion: g,
          });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          x: 70,
          y: 30,
          w: 440,
          h: 330,
          ejeX: [0, 100, 20, 'segundos'],
          ejeY: [0, M, M / 4, '[A] (mol/L)'],
          curvas: [{ f: s.C, color: AZUL, g: 5 }],
          puntos: [...(s.m <= 100 ? [[s.m, s.c / 2, VERDE]] : []), [s.t, s.q, ROJO]],
        }) +
        (s.k ? cur(s.Ea, '#94a3b8', true) : '') +
        cur(H, NARANJA) +
        flecha(750, Y(0), 750, Y(H) + 8, ROJO, 3) +
        texto(`Eₐ = ${numero(H, 0)}`, 800, Y(H / 2) + 4, 21, ROJO, 'start') +
        texto('A', 610, Y(0) - 12, 24) +
        texto('B', 900, Y(-30) + 28, 24) +
        texto('semirreacción', 760, 330, 21, VERDE) +
        texto(s.m > 9999 ? 'más de 2 horas' : `${numero(s.m, s.m < 10 ? 2 : 0)} s`, 760, 370, 34, VERDE) +
        texto(
          `moléculas con energía: 1 de cada ${(1 / s.f).toExponential(0).replace(/(\d)e\+(\d+)/, (_, a, b) => `${a}·10${b.replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`)}`,
          480,
          456,
          22,
          GRIS,
        )
      );
    },
    nota: 'Reacción inventada, con un factor de frecuencia de 6·10⁸ y ΔH = −30 kJ/mol. El catalizador baja un 20 % la energía de activación.',
    panel: s => ({
      datos: [
        ['Constante, k', numero(s.ka, 5)],
        ['Velocidad inicial', `${numero(s.v, 5)} mol/(L·s)`],
        ['Queda', `${numero((s.q / s.c) * 100, 0)} %`],
      ],
    }),
    misiones: [
      [
        'Consigue que la mitad reaccione en menos de 10 segundos sin catalizador y sin cambiar la energía de activación.',
        'Calienta.',
        'La k crece de forma exponencial con la temperatura.',
        s => !s.k && s.Ea === 60 && s.m < 10,
      ],
      [
        'Consíguelo a 300 K usando el catalizador.',
        'Puede que baste con ponerlo.',
        'Más rápido sin gastar en calor: por eso los usa la industria y también tu cuerpo.',
        s => s.k === 1 && s.T === 300 && s.Ea === 60 && s.m < 10,
      ],
      [
        'Comprueba que, en orden uno, la semirreacción no depende de la concentración: pon 2 mol/L.',
        'Compara el tiempo verde antes y después.',
        'Es siempre ln 2 : k.',
        s => s.n === 1 && s.c === 2,
      ],
      [
        'Encuentra el orden en el que, con más concentración, la mitad tarda menos.',
        'Prueba los tres con 2 mol/L.',
        'Orden dos: t = 1 : (k·[A]₀).',
        s => s.n === 2 && s.c === 2,
      ],
    ],
  },
};
