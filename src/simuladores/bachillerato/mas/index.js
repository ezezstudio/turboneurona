import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  circ,
  linea,
  texto,
  flecha,
  muelle,
  grafica,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Movimiento armónico simple',
  curso: '2.º',
  texto: 'Suelta un muelle y sigue posición, velocidad y energía.',
  simulador: true,
  cursos: {
    1: [
      'Un muelle estirado tira con una fuerza F = −k·x: proporcional a lo que se separa y siempre hacia el centro. El movimiento que sale es armónico simple: x = A·cos(ωt).',
      'El periodo del muelle es T = 2π√(m : k) y no depende de la amplitud. El del péndulo, para ángulos pequeños, es T = 2π√(L : g), y no depende de la masa.',
      'La energía va y viene: ½kx² es potencial y ½mv², cinética. La suma, ½kA², es constante si no hay rozamiento.',
    ],
    2: [
      'La velocidad es v = −Aω·sen(ωt), máxima en el centro: Aω. La aceleración, a = −ω²x, es máxima en los extremos.',
      'Con rozamiento, la amplitud baja de forma exponencial: movimiento amortiguado. Si se empuja con la frecuencia propia del sistema, aparece la resonancia.',
      'Un muelle que vibra puede generar una onda: y(x, t) = A·sen(ωt − kx).',
    ],
    mas1: [
      [
        'Un reloj',
        'Un péndulo de un metro tarda casi exactamente dos segundos en ir y volver. Durante siglos fue la mejor forma de medir el tiempo.',
      ],
    ],
    mas2: [
      [
        'Medir la masa sin gravedad',
        'En la estación espacial, los astronautas se pesan sentados en un muelle: del periodo sale su masa.',
      ],
    ],
  },
  lab: {
    pestana: 'El oscilador',
    inicio: { q: 'mu', m: 1, k: 20, A: 0.2, L: 1, g: 9.8, b: 0, t: 0 },
    muestra: { t: 0.35 },
    titular: {
      id: 'q',
      nombre: 'Oscilador',
      opciones: [
        ['mu', 'Muelle'],
        ['pe', 'Péndulo'],
      ],
    },
    mandos: [
      ['m', 'Masa', 0.1, 5, 0.1, 'kg'],
      ['k', 'Constante del muelle, k', 5, 200, 5, 'N/m', s => s.q === 'mu'],
      ['A', 'Amplitud', 0.05, 0.3, 0.05, 'm'],
      ['L', 'Longitud del hilo', 0.1, 3, 0.05, 'm', s => s.q === 'pe'],
      {
        id: 'g',
        nombre: 'Lugar',
        opciones: [
          [9.8, 'Tierra'],
          [1.62, 'Luna'],
          [24.8, 'Júpiter'],
        ],
        si: s => s.q === 'pe',
      },
      ['b', 'Rozamiento', 0, 0.5, 0.05, ''],
      {
        boton: 'Soltar de nuevo',
        icono: 'pi pi-refresh',
        hace: E => {
          E.t = 0;
        },
      },
    ],
    continuo: true,
    anima(E, dt) {
      E.t += dt;
    },
    calcula(E) {
      const w = Math.sqrt(E.q === 'mu' ? E.k / E.m : E.g / E.L),
        am = E.A * Math.exp(-E.b * E.t),
        x = am * Math.cos(w * E.t),
        v = -am * w * Math.sin(w * E.t),
        K = E.m * w * w;
      return {
        w,
        T: (2 * Math.PI) / w,
        xx: x,
        vv: v,
        am,
        Ep: (K * x * x) / 2,
        Ec: (E.m * v * v) / 2,
        E0: (K * E.A ** 2) / 2,
        vm: E.A * w,
        amx: E.A * w * w,
      };
    },
    etiqueta: s => `Periodo de ${numero(s.T, 2)} segundos`,
    dibuja(s) {
      let d;
      if (s.q === 'mu') {
        const x = 250 + s.xx * 380,
          l = 40 + s.m * 8;
        d =
          rect(20, 90, 16, 130, GRIS) +
          rect(20, 218, 440, 8, GRIS) +
          muelle(36, 218 - l / 2, x - l / 2, 218 - l / 2, TINTA, 11, 28) +
          rect(x - l / 2, 218 - l, l, l, AZUL, { r: 4 }) +
          segmento(250, 232, 250, 250, VERDE, 3) +
          (Math.abs(s.xx) > 0.005 ? flecha(x, 218 - l - 16, x - s.xx * 260, 218 - l - 16, ROJO, 5) : '');
      } else {
        const L = 40 + s.L * 72,
          a = Math.asin(Math.max(-1, Math.min(1, s.xx / Math.max(s.L, 0.35)))),
          P = [240 + L * Math.sin(a), 26 + L * Math.cos(a)];
        d =
          rect(170, 14, 140, 12, GRIS) +
          segmento(240, 26, 240, 26 + L, '#cbd5e1', 2, { guion: true }) +
          linea([[240, 26], P], TINTA, 3) +
          circ(P[0], P[1], 12 + s.m * 3, AZUL);
      }
      const M = s.E0 || 1,
        b = (y, v, c, t) => texto(t, 40, y + 20, 20, c, 'start') + rect(170, y, (280 * v) / M, 26, c),
        t0 = Math.max(0, s.t - 6);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        d +
        b(330, s.Ep, NARANJA, 'potencial') +
        b(366, s.Ec, VERDE, 'cinética') +
        b(402, s.Ep + s.Ec, MORADO, 'total') +
        grafica({
          x: 560,
          y: 30,
          w: 370,
          h: 300,
          ejeX: [0, 6, 1, 'segundos'],
          ejeY: [-0.3, 0.3, 0.1, 'x (m)'],
          curvas: [
            { f: u => s.A * Math.exp(-s.b * (u + t0)) * Math.cos(s.w * (u + t0)), color: AZUL, g: 4 },
            ...(s.b ? [{ f: u => s.A * Math.exp(-s.b * (u + t0)), color: ROJO, guion: true, g: 2.5 }] : []),
          ],
          puntos: [[Math.min(6, s.t), s.xx, ROJO]],
        }) +
        texto(`T = ${numero(s.T, 2)} s`, 745, 430, 38)
      );
    },
    nota: s =>
      s.q === 'mu'
        ? 'La flecha roja es la fuerza del muelle, siempre hacia el centro. El rozamiento no cambia el periodo en este modelo.'
        : 'Se usa la fórmula de los ángulos pequeños: con hilos muy cortos, el dibujo limita el ángulo.',
    panel: s => ({
      cifra: ['Periodo', `${numero(s.T, 2)} s`],
      datos: [
        ['Frecuencia', `${numero(1 / s.T, 2)} Hz`],
        ['ω', `${numero(s.w, 2)} rad/s`],
        ['Velocidad máxima', `${numero(s.vm, 2)} m/s`],
        ['Aceleración máxima', `${numero(s.amx, 2)} m/s²`],
        ['Energía al soltar', `${numero(s.E0, 3)} J`],
      ],
    }),
    misiones: [
      [
        'Con el muelle, dobla el periodo del principio (1,40 s) cambiando solo la masa.',
        'La masa va dentro de una raíz.',
        'Hace falta cuatro veces más masa.',
        s => s.q === 'mu' && s.m === 4 && s.k === 20,
      ],
      [
        'Cambia solo la amplitud y mira el periodo.',
        'Pon otra amplitud con todo lo demás como al principio.',
        'No cambia: recorre más, pero va más deprisa.',
        s => s.q === 'mu' && s.m === 1 && s.k === 20 && s.A !== 0.2,
      ],
      [
        'Construye un péndulo que tarde 2 segundos en ir y volver en la Tierra.',
        'L = g·T² : 4π².',
        'Casi un metro justo.',
        s => s.q === 'pe' && s.g === 9.8 && Math.abs(s.T - 2) < 0.03,
      ],
      [
        'Lleva ese péndulo de un metro a la Luna.',
        'Cambia solo el lugar.',
        'Tarda casi 5 segundos: √6 veces más.',
        s => s.q === 'pe' && s.g === 1.62 && s.L === 1,
      ],
      [
        'Añade rozamiento y espera hasta que quede menos de una cuarta parte de la energía.',
        'Mira la barra morada.',
        'La energía no desaparece: pasa a calor.',
        s => s.b > 0 && s.Ep + s.Ec < s.E0 / 4,
      ],
    ],
  },
};
