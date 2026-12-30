import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, circ, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Máquinas térmicas',
  curso: '2.º',
  texto: 'Cambia los dos focos y calcula el rendimiento máximo.',
  simulador: true,
  cursos: {
    2: [
      'Una máquina térmica toma calor de un foco caliente, Q₁, hace un trabajo, W, y tira el resto a un foco frío, Q₂. Se cumple Q₁ = W + Q₂.',
      'El rendimiento es η = W : Q₁. El segundo principio dice que nunca puede ser del 100 %. El máximo posible lo dio Carnot: η = 1 − T₂ : T₁, con las temperaturas en kelvin.',
      'Si se le da la vuelta y se gasta trabajo, lleva calor del frío al caliente: es un frigorífico o una bomba de calor. Su eficiencia, COP, puede ser mayor que 1, porque no crea calor: lo mueve.',
    ],
    mas2: [
      [
        'Las de verdad',
        'Un motor de gasolina ronda el 25 o 30 %; un diésel, el 40 %; una central de ciclo combinado llega al 60 %.',
      ],
      [
        'Aerotermia',
        'Una bomba de calor da 3 o 4 kWh de calor por cada kWh de electricidad. Una estufa eléctrica da 1.',
      ],
      ['La entropía', 'Mide cómo de repartida está la energía. En todo proceso real, la del universo aumenta.'],
    ],
  },
  lab: {
    pestana: 'La máquina',
    inicio: { q: 'mo', c: 300, f: 27, r: 50, Q: 100, t: 0 },
    muestra: { t: 0.4 },
    titular: {
      id: 'q',
      nombre: 'Funciona como',
      opciones: [
        ['mo', 'Motor'],
        ['fr', 'Frigorífico'],
        ['bo', 'Bomba de calor'],
      ],
    },
    mandos: [
      ['c', 'Foco caliente', 20, 1500, 1, '°C'],
      ['f', 'Foco frío', -40, 60, 1, '°C'],
      ['r', 'Llega a la parte del ideal', 10, 100, 5, '%'],
      ['Q', 'Energía que recibe', 10, 500, 10, 'kJ'],
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * 0.5) % 1;
    },
    calcula(E) {
      const T1 = E.c + 273.15,
        T2 = E.f + 273.15,
        mal = T1 <= T2,
        k = E.r / 100,
        mo = E.q === 'mo',
        id = mal ? 0 : mo ? 1 - T2 / T1 : Math.min(60, (E.q === 'fr' ? T2 : T1) / (T1 - T2)),
        re = E.q === 'bo' ? Math.max(1, id * k) : id * k,
        W = mo ? E.Q * re : E.Q,
        Qf = mo ? E.Q - W : E.q === 'fr' ? W * re : W * (re - 1),
        Qc = mo ? E.Q : Qf + W;
      return { T1, T2, mal, mo, ide: id, re, W: mal ? 0 : W, Qf: mal ? (mo ? E.Q : 0) : Qf, Qc: mal ? E.Q : Qc };
    },
    etiqueta: s =>
      s.mal
        ? 'Sin diferencia de temperatura no funciona'
        : s.mo
          ? `Rendimiento del ${numero(s.re * 100, 0)} %`
          : `Eficiencia de ${numero(s.re, 1)}`,
    dibuja(s) {
      const M = Math.max(s.Qc, s.W, s.Qf, 1),
        g = v => (v / M) * 70 + 3,
        bola = (x0, y0, x1, y1, v, c) =>
          v < 0.5
            ? ''
            : segmento(x0, y0, x1, y1, c, g(v), { op: 0.35 }) +
              serie(3, i => {
                const q = (s.t + i / 3) % 1;
                return circ(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q, Math.max(5, g(v) / 4), c);
              }),
        a = s.mo;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        (s.mal
          ? ''
          : bola(260, a ? 100 : 210, 260, a ? 210 : 100, s.Qc, ROJO) +
            bola(260, a ? 270 : 390, 260, a ? 390 : 270, s.Qf, AZUL) +
            bola(a ? 320 : 540, 240, a ? 540 : 320, 240, s.W, VERDE)) +
        rect(80, 20, 360, 80, '#fecaca', { trazo: ROJO, g: 3, r: 8 }) +
        texto(`Foco caliente: ${s.c < 0 ? '−' : ''}${Math.abs(s.c)} °C`, 260, 69, 26, '#991b1b') +
        rect(80, 390, 360, 76, '#bfdbfe', { trazo: AZUL, g: 3, r: 8 }) +
        texto(`Foco frío: ${s.f < 0 ? '−' : ''}${Math.abs(s.f)} °C`, 260, 437, 26, '#1e3a8a') +
        circ(260, 240, 60, '#fff', { trazo: TINTA, g: 5 }) +
        texto(a ? 'motor' : s.q === 'fr' ? 'frigo' : 'bomba', 260, 248, 24) +
        texto(`${numero(s.Qc, 0)} kJ`, 370, 154, 25, ROJO, 'start') +
        texto(`${numero(s.Qf, 0)} kJ`, 370, 350, 25, AZUL, 'start') +
        texto(`${numero(s.W, 0)} kJ`, 440, 196, 25, VERDE) +
        (s.mal
          ? texto('El foco caliente tiene que', 780, 200, 22, ROJO) + texto('estar más caliente', 780, 230, 22, ROJO)
          : texto(a ? 'rendimiento' : 'eficiencia (COP)', 780, 130, 24, GRIS) +
            texto(a ? `${numero(s.re * 100, 1)} %` : numero(s.re, 2), 780, 196, 58, VERDE) +
            texto(a ? 'máximo de Carnot' : 'máximo ideal', 780, 290, 22, GRIS) +
            texto(a ? `${numero(s.ide * 100, 1)} %` : s.ide >= 60 ? 'más de 60' : numero(s.ide, 2), 780, 332, 36))
      );
    },
    nota: 'La energía que recibe es calor en el motor y electricidad en los otros dos.',
    panel: s => ({
      datos: [
        ['T₁', `${numero(s.T1, 0)} K`],
        ['T₂', `${numero(s.T2, 0)} K`],
        ['Calor en el foco caliente', `${numero(s.Qc, 0)} kJ`],
        ['Calor en el foco frío', `${numero(s.Qf, 0)} kJ`],
        ['Trabajo', `${numero(s.W, 0)} kJ`],
      ],
    }),
    misiones: [
      [
        'Consigue un motor con un rendimiento real de más del 40 %, llegando solo al 60 % del ideal o menos.',
        'Aumenta la diferencia de temperaturas.',
        'Por eso se buscan materiales que aguanten más calor.',
        s => s.mo && !s.mal && s.r <= 60 && s.re > 0.4,
      ],
      [
        'Con una máquina perfecta (100 % del ideal), focos de 300 °C y 27 °C, comprueba el máximo.',
        'Es el límite de Carnot.',
        '47,6 %. Ni la mejor máquina posible convierte todo el calor en trabajo.',
        s => s.mo && s.r === 100 && s.c === 300 && s.f === 27,
      ],
      [
        'Calienta una casa a 21 °C con 7 °C en la calle y consigue más de 4 kJ de calor por cada uno de electricidad, con una cuarta parte del ideal o menos.',
        'Usa la bomba de calor.',
        'COP de más de 4: la mayor parte del calor viene de la calle.',
        s => s.q === 'bo' && s.c === 21 && s.f === 7 && s.r <= 25 && s.re > 4,
      ],
      [
        'Haz lo mismo cuando hiela: −10 °C en la calle. Mira cómo baja la eficiencia.',
        'Cambia solo el foco frío.',
        'Cuanto más salto de temperatura, más trabajo cuesta.',
        s => s.q === 'bo' && s.c === 21 && s.f === -10,
      ],
    ],
  },
};
