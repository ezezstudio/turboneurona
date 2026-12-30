import { GRIS, rect, circ, camino, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Relatividad especial',
  curso: '2.º',
  texto: 'Viaja cerca de la velocidad de la luz y compara relojes.',
  simulador: true,
  cursos: {
    2: [
      'Einstein partió de dos ideas: las leyes de la física son iguales para todos los que se mueven a velocidad constante, y la luz va a la misma velocidad, c, para todos.',
      'La consecuencia es que el tiempo y la longitud dependen de quién mide. Un reloj en movimiento va más lento: Δt = γ·Δt₀. Un objeto en movimiento se ve más corto: L = L₀ : γ. El factor es γ = 1 : √(1 − v²/c²).',
      'La masa es una forma de energía: E₀ = m·c². La energía total es γ·m·c², y se haría infinita al llegar a c: por eso nada con masa la alcanza.',
    ],
    mas2: [
      [
        'El GPS',
        'Los relojes de los satélites se corrigen cada día unos 38 microsegundos, por la relatividad especial y la general. Sin eso, el error crecería unos 10 km al día.',
      ],
      [
        'Los muones',
        'Se crean a 15 km de altura y viven 2 microsegundos. Deberían recorrer 660 metros, pero llegan al suelo: para nosotros, su reloj va más lento.',
      ],
      [
        'La paradoja de los gemelos',
        'El que viaja vuelve más joven. No es una contradicción: solo él da la vuelta y cambia de sistema de referencia.',
      ],
    ],
  },
  lab: {
    pestana: 'El viaje',
    inicio: { v: 50, d: 4.2, t: 0 },
    muestra: { v: 80, t: 0.5 },
    mandos: [
      ['v', 'Velocidad de la nave', 0, 99.9, 0.1, '% de c'],
      {
        id: 'd',
        nombre: 'Destino',
        opciones: [
          [4.2, 'Próxima Centauri'],
          [40, 'TRAPPIST-1'],
          [600, 'Betelgeuse'],
        ],
      },
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * 0.12) % 1;
    },
    calcula(E) {
      const b = E.v / 100,
        g = 1 / Math.sqrt(1 - b * b),
        T = b ? E.d / b : null;
      return { be: b, g, T, T0: T === null ? null : T / g, L: E.d / g, x: E.v ? E.t : 0 };
    },
    etiqueta: s => `Factor gamma ${numero(s.g, 2)}`,
    dibuja(s) {
      const w = 170 / s.g,
        x = 110 + (670 - 0) * s.x,
        a = v => numero(v, v < 10 ? 2 : v < 100 ? 1 : 0),
        rel = (X, t, c, r) =>
          circ(X, 370, 56, '#fff', { trazo: c, g: 6 }) +
          serie(12, i => {
            const q = (i * Math.PI) / 6;
            return segmento(
              X + 44 * Math.sin(q),
              370 - 44 * Math.cos(q),
              X + 50 * Math.sin(q),
              370 - 50 * Math.cos(q),
              GRIS,
              3,
            );
          }) +
          segmento(X, 370, X + 38 * Math.sin(t * 2 * Math.PI), 370 - 38 * Math.cos(t * 2 * Math.PI), c, 5) +
          texto(r, X, 458, 22, '#fff');
      return (
        rect(0, 0, 960, 480, '#0f172a') +
        serie(70, i => circ((i * 197) % 960, (i * 113) % 300, 1.4, '#cbd5e1')) +
        circ(50, 150, 42, '#0284c7') +
        camino('M22 130q20 -20 40 0t20 22', 'none', { trazo: '#4ade80', g: 9 }) +
        circ(905, 150, 34, s.d === 600 ? '#fb923c' : '#ef4444') +
        segmento(96, 220, 866, 220, '#64748b', 2, { guion: true }) +
        texto(`${numero(s.d, 1)} años luz, medidos desde la Tierra`, 480, 250, 22, '#cbd5e1') +
        camino(`M${x - w / 2} 126h${w * 0.7}q${w * 0.3} 24 0 48h${-w * 0.7}q${w * 0.1} -24 0 -48Z`, '#e2e8f0', {
          trazo: '#fff',
        }) +
        serie(3, i => circ(x - w * 0.22 + i * w * 0.22, 150, Math.max(2, 9 / Math.sqrt(s.g)), '#0369a1')) +
        rel(150, (s.x * 6) % 1, '#38bdf8', 'reloj de la Tierra') +
        rel(420, ((s.x * 6) / s.g) % 1, '#fb923c', 'reloj de la nave') +
        texto('γ', 640, 372, 40, '#fde047') +
        texto(numero(s.g, 2), 640, 418, 36, '#fff') +
        (s.T
          ? texto(`en la Tierra: ${a(s.T)} años`, 830, 350, 22, '#7dd3fc') +
            texto(`en la nave: ${a(s.T0)} años`, 830, 390, 22, '#fdba74')
          : texto('la nave está parada', 830, 370, 22, '#fff'))
      );
    },
    nota: 'La nave viaja a velocidad constante: no se cuentan el arranque ni la frenada. Distancias aproximadas.',
    panel: s => ({
      cifra: ['Factor γ', numero(s.g, 3)],
      datos: [
        ['Dura para la Tierra', s.T ? `${numero(s.T, 1)} años` : '—'],
        ['Dura para la nave', s.T ? `${numero(s.T0, 1)} años` : '—'],
        ['Distancia para la nave', `${numero(s.L, 2)} años luz`],
        ['La nave se ve al', `${numero(100 / s.g, 0)} % de su largo`],
      ],
    }),
    misiones: [
      [
        'Encuentra la velocidad con la que la nave se ve a la mitad de su longitud (γ entre 1,99 y 2,01).',
        'Está por encima del 80 % de c.',
        '86,6 % de c.',
        s => s.g > 1.99 && s.g < 2.01,
      ],
      [
        'Ve a 1.080.000 km/h, unas diez veces más rápido que la Tierra alrededor del Sol: el 0,1 % de c.',
        'Casi al principio.',
        'γ vale 1,0000005: en la vida diaria no se nota nada.',
        s => s.v === 0.1,
      ],
      [
        'Llega a TRAPPIST-1, a 40 años luz, envejeciendo menos de 10 años.',
        'Los 40 años luz tienen que verse más cortos.',
        'Desde un 97,1 % de c. En la Tierra habrán pasado 41 años.',
        s => s.d === 40 && s.T0 && s.T0 < 10,
      ],
      [
        'Llega a Betelgeuse en menos de 30 años de los tuyos.',
        'Aprieta al máximo.',
        'Para ti, unos 27 años. En la Tierra, seis siglos.',
        s => s.d === 600 && s.T0 && s.T0 < 30,
      ],
    ],
  },
};
