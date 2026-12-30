import {
  TINTA,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  texto,
  flecha,
  grafica,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Circuitos de corriente alterna',
  curso: '2.º',
  texto: 'Ajusta la frecuencia hasta la resonancia.',
  simulador: true,
  cursos: {
    2: [
      'En corriente alterna, la tensión sube y baja como un seno. Una resistencia no la retrasa. Una bobina retrasa la corriente 90°, y un condensador la adelanta 90°.',
      'Las reactancias son X_L = 2πf·L y X_C = 1 : (2πf·C). La impedancia del conjunto en serie es Z = √(R² + (X_L − X_C)²), y la corriente, I = V : Z.',
      'Si X_L = X_C, se anulan: es la resonancia. La corriente es máxima y va en fase con la tensión. Ocurre a f₀ = 1 : (2π√(LC)).',
      'La potencia útil es P = V·I·cos φ. Si cos φ es bajo, circula más corriente de la necesaria.',
    ],
    mas2: [
      [
        'Sintonizar la radio',
        'Al girar el mando se cambia un condensador hasta que el circuito resuena con la frecuencia de la emisora.',
      ],
      [
        'El factor de potencia',
        'Los motores tienen mucha bobina. Las fábricas ponen condensadores para compensarla, porque la compañía cobra la energía reactiva.',
      ],
    ],
  },
  lab: {
    pestana: 'El circuito',
    inicio: { f: 50, R: 50, L: 200, C: 20, V: 230 },
    muestra: { f: 80 },
    mandos: [
      ['f', 'Frecuencia', 5, 200, 1, 'Hz'],
      ['R', 'Resistencia', 10, 200, 5, 'Ω'],
      ['L', 'Bobina', 0, 500, 10, 'mH'],
      ['C', 'Condensador', 5, 200, 5, 'µF'],
    ],
    calcula(E) {
      const Z0 = f => {
          const a = (2 * Math.PI * f * E.L) / 1000,
            b = 1e6 / 2 / Math.PI / f / E.C;
          return [a, b, Math.hypot(E.R, a - b)];
        },
        [xl, xc, Z] = Z0(E.f),
        I = E.V / Z,
        fi = Math.atan2(xl - xc, E.R);
      return {
        Z0,
        xl,
        xc,
        Zt: Z,
        I,
        fi,
        cs: Math.cos(fi),
        P: E.V * I * Math.cos(fi),
        f0: E.L ? 1 / (2 * Math.PI * Math.sqrt(E.L * E.C * 1e-9)) : null,
        k: Math.abs(fi) < 0.035 ? 'Resonancia' : fi > 0 ? 'La corriente va retrasada' : 'La corriente va adelantada',
      };
    },
    etiqueta: s => `Corriente de ${numero(s.I, 2)} amperios. ${s.k}`,
    dibuja(s) {
      const Im = s.V / s.R,
        x0 = 730,
        y0 = 355,
        k = 100 / Math.max(s.R, s.xl, s.xc);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          x: 60,
          y: 30,
          w: 420,
          h: 180,
          ejeX: [0, 40, 10, 'ms'],
          ejeY: [-1, 1, 0.5, ''],
          sinNumeros: false,
          curvas: [
            { f: t => 0.95 * Math.sin((2 * Math.PI * s.f * t) / 1000), color: AZUL, g: 4 },
            {
              f: t => 0.8 * Math.max(0.12, s.I / Im) * Math.sin((2 * Math.PI * s.f * t) / 1000 - s.fi),
              color: ROJO,
              g: 4,
            },
          ],
        }) +
        texto('tensión', 520, 60, 22, AZUL, 'start') +
        texto('corriente', 520, 92, 22, ROJO, 'start') +
        grafica({
          x: 60,
          y: 290,
          w: 420,
          h: 130,
          ejeX: [0, 200, 50, 'frecuencia (Hz)'],
          ejeY: [0, +(Im * 1.1).toPrecision(2), +(Im * 1.1).toPrecision(2) / 2, 'I (A)'],
          curvas: [{ f: f => (f < 2 ? 0 : s.V / s.Z0(f)[2]), color: VERDE, g: 4 }],
          puntos: [[s.f, s.I, ROJO]],
        }) +
        texto(`${numero(s.I, 2)} A`, 800, 80, 46, ROJO) +
        texto(`cos φ = ${numero(s.cs, 2)}`, 800, 124, 26) +
        texto(s.k, 780, 170, 23, s.k === 'Resonancia' ? VERDE : TINTA) +
        flecha(x0, y0, x0 + s.R * k, y0, NARANJA, 5) +
        (s.xl * k > 3 ? flecha(x0, y0, x0, y0 - s.xl * k, MORADO, 5) : '') +
        (s.xc * k > 3 ? flecha(x0, y0, x0, y0 + s.xc * k, '#0891b2', 5) : '') +
        segmento(x0, y0, x0 + s.R * k, y0 - (s.xl - s.xc) * k, TINTA, 5) +
        texto('X_L'.replace('_L', 'ₗ'), x0 - 28, y0 - 50, 23, MORADO) +
        texto('Xc', x0 - 28, y0 + 60, 23, '#0891b2') +
        texto('R', x0 + s.R * k + 18, y0 + 8, 23, NARANJA) +
        texto('Z', x0 + (s.R * k) / 2 + 26, y0 - ((s.xl - s.xc) * k) / 2 + (s.xl > s.xc ? -14 : 32), 25)
      );
    },
    nota: 'Fuente de 230 V eficaces, con los tres elementos en serie. No lo montes en casa: es la tensión de un enchufe.',
    panel: s => ({
      datos: [
        ['Reactancia de la bobina', `${numero(s.xl, 1)} Ω`],
        ['Reactancia del condensador', `${numero(s.xc, 1)} Ω`],
        ['Impedancia', `${numero(s.Zt, 1)} Ω`],
        ['Desfase', `${s.fi < 0 ? '−' : ''}${numero((Math.abs(s.fi) * 180) / Math.PI, 0)}°`],
        ['Potencia', `${numero(s.P, 0)} W`],
      ],
    }),
    misiones: [
      [
        'Con los valores del principio, busca la frecuencia de resonancia.',
        'Sube la frecuencia hasta el pico de la curva verde.',
        'Unos 80 Hz: X_L y X_C se anulan.',
        s => s.L === 200 && s.C === 20 && s.k === 'Resonancia',
      ],
      [
        'Haz que resuene a 50 Hz cambiando solo el condensador.',
        'Hace falta uno mayor. LC = 1 : (2πf)².',
        'Unos 50 µF. Así se corrige el factor de potencia.',
        s => s.f === 50 && s.L === 200 && s.k === 'Resonancia',
      ],
      [
        'Consigue que la corriente vaya retrasada, como en un motor.',
        'Que gane la bobina.',
        'Con X_L mayor que X_C.',
        s => s.fi > 0.3,
      ],
      [
        'En resonancia, consigue más de 10 amperios.',
        'Entonces solo queda la resistencia.',
        'I = V : R. Con menos resistencia, el pico es más alto y estrecho.',
        s => s.k === 'Resonancia' && s.I > 10,
      ],
    ],
  },
};
