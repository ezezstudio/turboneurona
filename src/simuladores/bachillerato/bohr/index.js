import { TINTA, GRIS, ROJO, rect, circ, texto, flecha, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const EN = n => -13.6 / n / n,
  SE = { 1: 'Lyman', 2: 'Balmer', 3: 'Paschen', 4: 'Brackett', 5: 'Pfund' };
const co = l =>
  l < 380
    ? '#a78bfa'
    : l < 450
      ? '#6d28d9'
      : l < 480
        ? '#2563eb'
        : l < 510
          ? '#0891b2'
          : l < 560
            ? '#16a34a'
            : l < 590
              ? '#ca8a04'
              : l < 625
                ? '#ea580c'
                : l < 780
                  ? '#dc2626'
                  : '#7f1d1d';

export default {
  titulo: 'El átomo de Bohr y los espectros',
  curso: '2.º',
  texto: 'Haz saltar electrones y mira qué luz sale.',
  simulador: true,
  cursos: {
    2: [
      'Bohr propuso en 1913 que el electrón del hidrógeno solo puede estar en ciertas órbitas, con energías fijas: Eₙ = −13,6 : n² eV. Está cuantizado.',
      'Para subir de nivel absorbe un fotón con justo la energía que falta. Al bajar, lo emite: ΔE = h·f. Por eso cada elemento tiene un espectro de rayas propio, como una huella dactilar.',
      'Las longitudes de onda salen de la fórmula de Rydberg: 1/λ = R·(1/n₁² − 1/n₂²).',
    ],
    mas2: [
      [
        'Por qué se superó',
        'El modelo de Bohr solo funciona bien con un electrón. Hoy no hablamos de órbitas, sino de orbitales: zonas donde es probable encontrarlo. Lo describe la ecuación de Schrödinger.',
      ],
      ['Heisenberg', 'No se pueden saber a la vez, con toda precisión, la posición y la velocidad: Δx·Δp ≥ h : 4π.'],
      ['El helio', 'Se descubrió antes en el Sol que en la Tierra, por una raya amarilla que nadie conocía.'],
    ],
  },
  lab: {
    pestana: 'El salto',
    inicio: { a: 1, b: 2, t: 0 },
    muestra: { a: 3, b: 2, t: 0.5 },
    mandos: [
      ['a', 'Nivel de salida', 1, 7, 1, ''],
      ['b', 'Nivel de llegada', 1, 8, 1, v => (v === 8 ? 'fuera del átomo' : v)],
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * 0.4) % 1;
    },
    calcula(E) {
      const d = (E.b === 8 ? 0 : EN(E.b)) - EN(E.a),
        l = d ? 1239.84 / Math.abs(d) : null;
      return { d, l, em: d < 0, vis: l >= 380 && l <= 750, se: SE[Math.min(E.a, E.b)] };
    },
    etiqueta: s => (s.d ? `${s.em ? 'Emite' : 'Absorbe'} un fotón de ${numero(s.l, 0)} nanómetros` : 'No hay salto'),
    dibuja(s) {
      const c = s.l ? co(s.l) : GRIS,
        r = n => (n === 8 ? 235 : 18 + n * 26),
        q = s.t < 0.5 ? 0 : 1,
        n = q ? s.b : s.a,
        w = s.t * 10,
        P = [225 + r(n) * Math.cos(w), 225 + r(n) * Math.sin(w)],
        f =
          s.t < 0.5
            ? s.em
              ? null
              : [440 - (440 - P[0]) * s.t * 2, 30 + (P[1] - 30) * s.t * 2]
            : s.em
              ? [P[0] + (440 - P[0]) * (s.t - 0.5) * 2, P[1] + (440 - P[1]) * (s.t - 0.5) * 2]
              : null,
        Y = e => 400 + e * -0 - ((e + 13.6) / 13.6) * 340;
      const LN = [];
      for (let a = 1; a < 7; a++)
        for (let b = a + 1; b < 8; b++) {
          const l = 1239.84 / (EN(b) - EN(a));
          if (l >= 380 && l <= 750) LN.push(l);
        }
      return (
        rect(0, 0, 960, 480, '#0f172a') +
        serie(7, i =>
          circ(225, 225, r(i + 1), 'none', { trazo: i + 1 === s.a || i + 1 === s.b ? '#fff' : '#475569', g: 2 }),
        ) +
        circ(225, 225, 12, ROJO) +
        (s.d && f ? circ(f[0], f[1], 9, c) + circ(f[0], f[1], 17, 'none', { trazo: c, g: 3 }) : '') +
        circ(P[0], P[1], 9, '#38bdf8') +
        rect(480, 0, 480, 480, '#fff') +
        serie(7, i => {
          const n = i + 1,
            y = Y(EN(n));
          return (
            segmento(560, y, 800, y, n === s.a || n === s.b ? TINTA : '#94a3b8', n === s.a || n === s.b ? 5 : 2.5) +
            (n < 4 || n === s.a || n === s.b
              ? texto(`n = ${n}`, 550, y + 7, 20, TINTA, 'end') +
                texto(`−${numero(-EN(n), 2)} eV`, 812, y + 7, 20, GRIS, 'start')
              : '')
          );
        }) +
        segmento(560, Y(0), 800, Y(0), ROJO, 2, { guion: true }) +
        (s.d ? flecha(680, Y(EN(s.a)), 680, Y(s.b === 8 ? 0 : EN(s.b)), c, 7) : '') +
        rect(500, 420, 440, 40, '#020617') +
        LN.map(l => rect(500 + ((l - 380) / 370) * 440 - 1.5, 420, 3, 40, co(l), { op: 0.55 })).join('') +
        (s.vis ? rect(500 + ((s.l - 380) / 370) * 440 - 4, 412, 8, 56, co(s.l), { trazo: TINTA }) : '') +
        (s.l && !s.vis ? texto(s.l < 380 ? 'fuera: ultravioleta' : 'fuera: infrarrojo', 720, 447, 22, '#fff') : '')
      );
    },
    nota: 'La tira de abajo son las rayas visibles del hidrógeno, de 380 a 750 nm. Las órbitas no están a escala: crecen como n².',
    panel: s => ({
      cifra: [s.d ? (s.em ? 'Emite' : 'Absorbe') : 'Sin salto', s.d ? `${numero(Math.abs(s.d), 2)} eV` : '—'],
      datos: [
        ['Longitud de onda', s.l ? `${numero(s.l, 1)} nm` : '—'],
        ['Zona', s.l ? (s.vis ? 'visible' : s.l < 380 ? 'ultravioleta' : 'infrarrojo') : '—'],
        ['Serie', s.d ? (s.se ?? '—') : '—'],
      ],
    }),
    misiones: [
      [
        'Haz que el átomo emita luz roja visible.',
        'Las visibles acaban todas en el mismo nivel, el 2.',
        'Del 3 al 2: 656 nm. Es el color rosado de muchas nebulosas.',
        s => s.em && s.vis && s.l > 625,
      ],
      [
        'Encuentra el salto que emite azul verdoso, de 486 nm.',
        'También acaba en el 2.',
        'Del 4 al 2.',
        s => s.em && s.a === 4 && s.b === 2,
      ],
      [
        'Ioniza el átomo desde el estado fundamental.',
        'Arranca el electrón del primer nivel.',
        '13,6 eV: la energía de ionización del hidrógeno.',
        s => s.a === 1 && s.b === 8,
      ],
      [
        'Encuentra una emisión de infrarrojo.',
        'Saltos pequeños, entre niveles altos.',
        'Serie de Paschen o las siguientes: poca energía, mucha longitud de onda.',
        s => s.em && s.l > 750,
      ],
    ],
  },
};
