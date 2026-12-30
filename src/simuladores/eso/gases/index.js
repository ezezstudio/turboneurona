import {
  TINTA,
  GRIS,
  AZUL,
  ROJO,
  NARANJA,
  rect,
  circ,
  camino,
  linea,
  texto,
  sector,
  serie,
  gira,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const R = 0.082,
  azar = (i, k) => {
    const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
const rebota = (p, a, b) => {
  const l = b - a,
    q = (((p - a) % (2 * l)) + 2 * l) % (2 * l);
  return a + (q > l ? 2 * l - q : q);
};

export default {
  titulo: 'Las leyes de los gases',
  curso: '3.º y 4.º',
  texto: 'Aprieta el émbolo o calienta el gas, y sigue a sus partículas.',
  simulador: true,
  cursos: {
    3: [
      'Un gas está hecho de partículas que se mueven sin parar. La presión son sus choques contra las paredes.',
      'Si aprietas el gas sin cambiar la temperatura, la presión sube: es la ley de Boyle. Si lo calientas sin cambiar el volumen, también sube: es la ley de Gay-Lussac.',
    ],
    4: [
      'La temperatura se pone en kelvin: K = °C + 273. A presión constante, el volumen es proporcional a la temperatura (Charles). A volumen constante, lo es la presión (Gay-Lussac). A temperatura constante, P·V no cambia (Boyle).',
      'Las tres juntas: P₁·V₁/T₁ = P₂·V₂/T₂.',
    ],
    mas3: [
      ['El cero absoluto', 'A −273 °C las partículas tendrían la mínima energía posible. No se puede enfriar más.'],
    ],
    mas4: [
      [
        'Gas ideal',
        'La ecuación completa es PV = nRT. Falla a presiones muy altas o cerca de la temperatura a la que el gas se vuelve líquido.',
      ],
    ],
  },
  lab: {
    pestana: 'El gas',
    inicio: { v: 10, t: 300, n: 1, k: 0 },
    continuo: true,
    mandos: [
      ['v', 'Volumen', 2, 20, 1, 'L'],
      ['t', 'Temperatura', 100, 900, 10, 'K'],
      ['n', 'Cantidad de gas', 0.5, 2, 0.5, 'mol'],
    ],
    calcula: E => ({ p: (E.n * R * E.t) / E.v }),
    anima(E, dt) {
      E.k += dt * Math.sqrt(E.t / 300);
    },
    etiqueta: s => `Un gas a ${numero(s.p, 1)} atmósferas`,
    dibuja(s) {
      const y = 420 - s.v * 17,
        a = Math.min(1, s.p / 25);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(180, y, 300, 420 - y, `hsl(${210 - ((s.t - 100) / 800) * 200} 80% 90%)`) +
        serie(s.n * 24, i =>
          circ(
            rebota(190 + azar(i, 1) * 280 + s.k * (azar(i, 2) - 0.5) * 520, 192, 468),
            rebota(y + azar(i, 3) * 300 + s.k * (azar(i, 4) - 0.5) * 520, y + 9, 410),
            7,
            AZUL,
          ),
        ) +
        linea(
          [
            [180, 50],
            [180, 422],
            [480, 422],
            [480, 50],
          ],
          TINTA,
          7,
        ) +
        rect(184, y - 18, 292, 18, GRIS) +
        rect(318, 20, 24, y - 38, GRIS) +
        (s.t > 320 ? serie(3, i => camino(`M${260 + i * 70} 478q-16 -24 0 -46q16 22 0 46z`, NARANJA)) : '') +
        sector(720, 220, 130, -120, 120, '#fff', { trazo: GRIS, g: 4 }) +
        serie(6, i => {
          const q = ((-120 + i * 48) * Math.PI) / 180;
          return texto(i * 5, 720 + 104 * Math.sin(q), 228 - 104 * Math.cos(q), 20);
        }) +
        gira(-120 + 240 * a, 720, 220, segmento(720, 230, 720, 136, ROJO, 6)) +
        circ(720, 220, 11, TINTA) +
        texto(`${numero(s.p, 2)} atm`, 720, 340, 30) +
        texto(`P·V = ${numero(s.p * s.v, 1)}   P/T = ${numero((s.p / s.t) * 1000, 2)}·10⁻³`, 720, 400, 20, GRIS)
      );
    },
    panel: s => ({
      cifra: ['Presión', `${numero(s.p, 2)} atm`],
      datos: [
        ['Volumen', `${s.v} L`],
        ['Temperatura', `${s.t} K, o ${s.t - 273} °C`],
        ['Cantidad', `${numero(s.n, 1)} mol`],
      ],
      texto: s.p > 10 ? 'Muchos choques contra las paredes: mucha presión.' : 'Pocos choques: poca presión.',
    }),
    misiones: [
      [
        'Boyle: sin calentar el gas, ponlo al doble de presión que al principio.',
        'Empieza con 10 litros. ¿Cuánto volumen hay que quitar?',
        'Mitad de volumen, doble de presión.',
        s => s.t === 300 && s.n === 1 && s.v === 5,
      ],
      [
        'Gay-Lussac: con 10 litros, dobla la presión solo con calor.',
        'Piensa en kelvin.',
        'De 300 K a 600 K: doble temperatura absoluta, doble presión.',
        s => s.v === 10 && s.n === 1 && s.t === 600,
      ],
      [
        'Charles: pasa a 600 K sin cambiar la presión que había al principio.',
        'Deja que el gas se expanda.',
        'Volumen y temperatura crecen a la par: 20 litros.',
        s => s.t === 600 && s.n === 1 && s.v === 20,
      ],
      [
        'Consigue 1 atmósfera, con menos de 3 centésimas de diferencia, usando 2 moles.',
        'Mucho volumen y poca temperatura.',
        'P·V = n·R·T: puedes elegir una magnitud y calcular otra.',
        s => s.n === 2 && Math.abs(s.p - 1) < 0.03,
      ],
      [
        'Haz que el manómetro pase de 60 atmósferas.',
        'Aprieta y calienta a la vez.',
        'Por eso un aerosol no se tira al fuego: puede reventar.',
        s => s.p > 60,
      ],
    ],
  },
};
