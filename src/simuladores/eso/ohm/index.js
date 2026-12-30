import { TINTA, AZUL, rect, circ, linea, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const bombilla = (x, y, i, n) =>
  circ(x, y, 34 + Math.min(26, i * 40), '#fde047', { op: Math.min(0.7, i * 1.2) }) +
  circ(x, y, 26, i > 0.02 ? '#fef08a' : '#fff', { trazo: TINTA, g: 4 }) +
  segmento(x - 18, y - 18, x + 18, y + 18, TINTA, 3) +
  segmento(x - 18, y + 18, x + 18, y - 18, TINTA, 3) +
  texto(n, x, y - 40, 20);

export default {
  titulo: 'La ley de Ohm',
  curso: '3.º',
  texto: 'Cambia la pila y las resistencias y mide la corriente.',
  simulador: true,
  cursos: {
    3: [
      'La pila empuja a los electrones: eso es el voltaje, en voltios. La corriente que pasa se llama intensidad, en amperios. La resistencia, en ohmios, es lo que cuesta pasar. La ley de Ohm las une: V = I·R.',
      'En serie, las resistencias se suman y por todas pasa la misma corriente. En paralelo, cada una recibe todo el voltaje y la corriente se reparte.',
    ],
    mas3: [
      ['Potencia', 'P = V·I, en vatios. Una estufa de 2.000 W a 230 V pide casi 9 amperios.'],
      [
        'Seguridad',
        'Si se unen los dos cables sin nada en medio, la resistencia es casi cero y la corriente se dispara: es un cortocircuito. El interruptor automático de casa la corta.',
      ],
    ],
  },
  lab: {
    pestana: 'Las medidas',
    inicio: { t: 'uno', V: 3, a: 10, b: 10, k: 0 },
    muestra: { V: 12, t: 'par' },
    continuo: true,
    titular: {
      id: 't',
      nombre: 'Montaje',
      opciones: [
        ['uno', 'Una bombilla'],
        ['ser', 'Dos en serie'],
        ['par', 'Dos en paralelo'],
      ],
    },
    mandos: [
      ['V', 'Pila', 0, 12, 1.5, 'V'],
      ['a', 'Resistencia A', 5, 100, 5, 'Ω'],
      ['b', 'Resistencia B', 5, 100, 5, 'Ω', s => s.t !== 'uno'],
    ],
    calcula(E) {
      const R = E.t === 'uno' ? E.a : E.t === 'ser' ? E.a + E.b : (E.a * E.b) / (E.a + E.b),
        I = E.V / R;
      return { R, I, ia: E.t === 'par' ? E.V / E.a : I, ib: E.t === 'par' ? E.V / E.b : E.t === 'ser' ? I : 0 };
    },
    anima(E, dt) {
      E.k +=
        dt * Math.min(2, E.V / (E.t === 'uno' ? E.a : E.t === 'ser' ? E.a + E.b : (E.a * E.b) / (E.a + E.b))) * 260;
    },
    etiqueta: s => `Circuito con ${numero(s.I * 1000, 0)} miliamperios`,
    dibuja(s) {
      const c = [
          [120, 400],
          [120, 110],
          [620, 110],
          [620, 400],
          [120, 400],
        ],
        L = c.slice(1).map((p, i) => Math.hypot(p[0] - c[i][0], p[1] - c[i][1])),
        T = L.reduce((a, b) => a + b),
        punto = d => {
          d = ((d % T) + T) % T;
          for (let i = 0; i < 4; i++) {
            if (d <= L[i])
              return [c[i][0] + ((c[i + 1][0] - c[i][0]) * d) / L[i], c[i][1] + ((c[i + 1][1] - c[i][1]) * d) / L[i]];
            d -= L[i];
          }
          return c[0];
        };
      const p = Math.min(1, (s.ia ** 2 * s.a) / 3),
        q = Math.min(1, (s.ib ** 2 * s.b) / 3);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        linea(c, TINTA, 5) +
        (s.t === 'par'
          ? linea(
              [
                [230, 110],
                [230, 230],
                [510, 230],
                [510, 110],
              ],
              TINTA,
              5,
            )
          : '') +
        (s.I
          ? serie(18, i => {
              const [x, y] = punto(s.k + (i * T) / 18);
              return circ(x, y, 7, AZUL);
            })
          : '') +
        rect(86, 230, 68, 60, '#f8fafc') +
        segmento(84, 240, 156, 240, TINTA, 5) +
        segmento(100, 262, 140, 262, TINTA, 9) +
        segmento(84, 284, 156, 284, TINTA, 5) +
        texto(`${numero(s.V, 1)} V`, 66, 270, 24, TINTA, 'end') +
        (s.t === 'ser'
          ? bombilla(260, 110, p, `A: ${s.a} Ω`) + bombilla(480, 110, q, `B: ${s.b} Ω`)
          : bombilla(370, 110, p, `A: ${s.a} Ω`)) +
        (s.t === 'par' ? bombilla(370, 230, q, `B: ${s.b} Ω`) : '') +
        circ(620, 270, 36, '#fff', { trazo: AZUL, g: 5 }) +
        texto('A', 620, 281, 32, AZUL) +
        texto(`${numero(s.I, 3)} A`, 810, 225, 40, AZUL) +
        texto(`R total: ${numero(s.R, 1)} Ω`, 810, 275, 24) +
        texto(`Potencia: ${numero(s.V * s.I, 2)} W`, 810, 315, 24)
      );
    },
    nota: 'Los puntos azules muestran el sentido de los electrones, del polo negativo al positivo, y su rapidez relativa.',
    panel: s => ({
      cifra: ['Intensidad', `${numero(s.I, 3)} A`],
      datos: [
        ['Resistencia total', `${numero(s.R, 1)} Ω`],
        ['Por A', `${numero(s.ia, 3)} A`],
        ...(s.t === 'uno' ? [] : [['Por B', `${numero(s.ib, 3)} A`]]),
        ['Voltaje en A', `${numero(s.ia * s.a, 1)} V`],
      ],
      texto: 'I = V : R',
    }),
    misiones: [
      [
        'Con una bombilla, consigue 0,5 amperios justos.',
        'Divide el voltaje entre la resistencia.',
        'Hay varias parejas: 5 V no está, pero 7,5 V con 15 Ω, sí.',
        s => s.t === 'uno' && Math.abs(s.I - 0.5) < 0.001,
      ],
      [
        'Pon dos bombillas en serie y reparte el voltaje: que A se lleve el doble que B.',
        'La corriente es la misma. Mira las resistencias.',
        'La de más resistencia se queda con más voltaje.',
        s => s.t === 'ser' && s.V > 0 && s.a === 2 * s.b,
      ],
      [
        'Con dos resistencias de 20 Ω, consigue una resistencia total de 10 Ω.',
        'Una de las formas de conectarlas baja la resistencia.',
        'En paralelo hay dos caminos: cuesta menos pasar.',
        s => s.t === 'par' && s.a === 20 && s.b === 20,
      ],
      [
        'Provoca una corriente de más de 4 amperios.',
        'Voltaje máximo y resistencias mínimas en paralelo.',
        'Conectar demasiados aparatos a una regleta hace justo esto: la calienta.',
        s => s.I > 4,
      ],
    ],
  },
};
