import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, circ, texto, flecha, gira } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = { sec: ['Asfalto seco', 0.8], moj: ['Asfalto mojado', 0.5], hie: ['Hielo', 0.1] };

export default {
  titulo: 'Movimiento circular',
  curso: '1.º',
  texto: 'Toma una curva y calcula la aceleración y el rozamiento que hacen falta.',
  simulador: true,
  cursos: {
    1: [
      'En un movimiento circular uniforme, la velocidad no cambia de valor, pero sí de dirección. Eso es una aceleración, la centrípeta, que apunta al centro: aₙ = v² : R = ω²·R.',
      'Hace falta una fuerza hacia el centro. En una curva plana la da el rozamiento de las ruedas, que como mucho vale μ·m·g. Por eso v máxima = √(μ·g·R): la masa no influye.',
      'Si la velocidad pasa de ahí, el coche no sale hacia fuera: sigue casi recto, por la tangente.',
    ],
    mas1: [
      [
        'El peralte',
        'Si la curva está inclinada, una parte de la normal también apunta al centro. Sin rozamiento, la velocidad de diseño cumple tan β = v² : (R·g).',
      ],
      [
        '¿Y la fuerza centrífuga?',
        'No aparece si miras desde la calle. Es una fuerza de inercia que notas desde dentro del coche, porque tu cuerpo tiende a seguir recto.',
      ],
      ['El doble de velocidad', 'Pide cuatro veces más rozamiento.'],
    ],
  },
  lab: {
    pestana: 'La curva',
    inicio: { v: 50, R: 40, f: 'sec', b: 0, m: 1000, x: 0 },
    muestra: { x: 1.2 },
    mandos: [
      ['v', 'Velocidad', 10, 150, 5, 'km/h'],
      ['R', 'Radio de la curva', 10, 200, 5, 'm'],
      { id: 'f', nombre: 'Suelo', opciones: Object.entries(F).map(([k, w]) => [k, w[0]]) },
      ['b', 'Peralte', 0, 30, 1, '°'],
      ['m', 'Masa del coche', 500, 3000, 100, 'kg'],
    ],
    continuo: true,
    anima(E, dt) {
      E.x += ((dt * E.v) / 3.6 / E.R) * 1.2;
    },
    calcula(E) {
      const v = E.v / 3.6,
        a = (v * v) / E.R,
        mu = F[E.f][1],
        t = Math.tan((E.b * Math.PI) / 180),
        am = (9.8 * (t + mu)) / (1 - mu * t),
        b = (E.b * Math.PI) / 180,
        roz = E.m * (a * Math.cos(b) - 9.8 * Math.sin(b));
      return {
        a,
        am,
        vm: Math.sqrt(am * E.R) * 3.6,
        vd: Math.sqrt(9.8 * E.R * t) * 3.6,
        sale: a > am,
        Fc: E.m * a,
        roz,
        w: v / E.R,
      };
    },
    etiqueta: s => (s.sale ? 'El coche se sale de la curva' : 'El coche toma la curva'),
    dibuja(s) {
      const r = 120 + s.R * 0.35,
        X = 300,
        Y = 240,
        q = s.x % (2 * Math.PI),
        p = [X + r * Math.cos(q), Y - r * Math.sin(q)];
      let P = p,
        an = (-q * 180) / Math.PI;
      if (s.sale) {
        const L = ((s.x % 2) / 2) * 260;
        P = [X + r * Math.cos(1), Y - r * Math.sin(1)];
        an = -57.3;
        P = [P[0] - Math.sin(1) * L, P[1] - Math.cos(1) * L];
      }
      const u = [X - P[0], Y - P[1]],
        n = Math.hypot(...u),
        c = Math.min(100, 12 + s.a * 6);
      const dir = s.sale ? [-Math.sin(1), -Math.cos(1)] : [-Math.sin(q), -Math.cos(q)];
      return (
        rect(0, 0, 960, 480, '#d9f99d') +
        circ(X, Y, r, 'none', { trazo: { sec: '#64748b', moj: '#475569', hie: '#bae6fd' }[s.f], g: 54 }) +
        circ(X, Y, r, 'none', { trazo: '#fff', g: 2.5, guion: true }) +
        gira(
          an,
          P[0],
          P[1],
          rect(P[0] - 14, P[1] - 25, 28, 50, ROJO, { r: 7, trazo: '#fff' }) +
            rect(P[0] - 10, P[1] - 14, 20, 11, '#bae6fd'),
        ) +
        flecha(P[0], P[1], P[0] + dir[0] * 80, P[1] + dir[1] * 80, VERDE, 5) +
        (s.sale ? '' : flecha(P[0], P[1], P[0] + (u[0] / n) * c, P[1] + (u[1] / n) * c, NARANJA, 6)) +
        circ(X, Y, 5, TINTA) +
        rect(660, 0, 300, 480, '#fff', { op: 0.93 }) +
        texto(s.sale ? 'Se sale' : 'Pasa', 810, 70, 40, s.sale ? ROJO : VERDE) +
        texto('hace falta', 810, 140, 21, GRIS) +
        texto(`${numero(s.a, 1)} m/s²`, 810, 178, 32, NARANJA) +
        texto('hay como mucho', 810, 236, 21, GRIS) +
        texto(`${numero(s.am, 1)} m/s²`, 810, 274, 32) +
        texto('velocidad máxima', 810, 346, 21, GRIS) +
        texto(`${numero(s.vm, 0)} km/h`, 810, 388, 34, AZUL) +
        (s.b ? gira(-s.b, 810, 440, rect(735, 436, 150, 8, '#475569')) : '')
      );
    },
    nota: 'Verde, la velocidad; naranja, la aceleración centrípeta. El tamaño del dibujo no está a escala con el radio.',
    panel: s => ({
      lema: s.sale ? 'Sigue por la tangente' : 'Toma la curva',
      datos: [
        ['Fuerza centrípeta', `${numero(s.Fc, 0)} N`],
        ['Velocidad angular', `${numero(s.w, 2)} rad/s`],
        ['Rozamiento que hace falta', `${s.roz < 0 ? '−' : ''}${numero(Math.abs(s.roz), 0)} N`],
        ...(s.b ? [['Velocidad de diseño del peralte', `${numero(s.vd, 0)} km/h`]] : []),
      ],
    }),
    misiones: [
      [
        'Con hielo y una curva de 50 metros, busca la velocidad más alta con la que el coche no se sale.',
        'v = √(μgR).',
        'Unos 25 km/h. En hielo no hay milagros.',
        s => s.f === 'hie' && s.R === 50 && !s.b && s.v === 25,
      ],
      [
        'Consigue tomar a 90 km/h una curva de 100 metros con el asfalto mojado, con el menor peralte posible.',
        'Sube el peralte de grado en grado hasta que pase.',
        'Bastan 6 grados.',
        s => s.R === 100 && s.v === 90 && s.f === 'moj' && !s.sale && s.b === 6,
      ],
      [
        'Cambia la masa de 1.000 a 3.000 kg y comprueba la velocidad máxima.',
        'Mira el número azul antes y después.',
        'No cambia: hace falta el triple de fuerza, pero también hay el triple de rozamiento.',
        s => s.m === 3000,
      ],
      [
        'Encuentra un peralte con el que el coche no necesite rozamiento: menos de 300 N.',
        'La velocidad y la de diseño tienen que casi coincidir.',
        'Así se diseñan las curvas de los trenes.',
        s => s.b > 0 && Math.abs(s.roz) < 300,
      ],
    ],
  },
};
