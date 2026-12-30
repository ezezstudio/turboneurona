import { GRIS, AZUL, ROJO, rect, circ, camino, poli, linea, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const ME = { Cs: ['Cesio', 2.1], Na: ['Sodio', 2.3], Zn: ['Cinc', 4.3], Pt: ['Platino', 5.6] };
const co = l =>
  l < 380
    ? '#a78bfa'
    : l < 450
      ? '#6d28d9'
      : l < 490
        ? '#2563eb'
        : l < 560
          ? '#16a34a'
          : l < 590
            ? '#ca8a04'
            : l < 625
              ? '#ea580c'
              : '#dc2626';

export default {
  titulo: 'El efecto fotoeléctrico',
  curso: '2.º',
  texto: 'Ilumina un metal y descubre qué luz arranca electrones.',
  simulador: true,
  cursos: {
    2: [
      'Al iluminar un metal pueden saltar electrones. La física clásica esperaba que bastara con mucha luz, pero no: por debajo de cierta frecuencia no sale ninguno, por intensa que sea.',
      'Einstein lo explicó en 1905: la luz llega en paquetes, los fotones, de energía E = h·f. Cada fotón le da su energía a un solo electrón. Una parte, el trabajo de extracción W, se gasta en salir. El resto es energía cinética: Ec = h·f − W.',
      'La intensidad es el número de fotones: a más intensidad, más electrones, pero no más rápidos. El potencial de frenado mide su energía: e·V₀ = Ec máxima.',
    ],
    mas2: [
      ['El Nobel de Einstein', 'Se lo dieron por esto, no por la relatividad.'],
      ['Un atajo para los cálculos', 'E (en eV) = 1240 : λ (en nm).'],
      [
        'Dónde se usa',
        'En los paneles solares y en los sensores de las cámaras hay un efecto parecido, dentro de un semiconductor.',
      ],
    ],
  },
  lab: {
    pestana: 'La célula',
    inicio: { m: 'Na', l: 600, i: 50, V: 0, t: 0 },
    muestra: { l: 400, t: 0.4 },
    mandos: [
      { id: 'm', nombre: 'Metal', opciones: Object.entries(ME).map(([k, v]) => [k, v[0]]) },
      ['l', 'Longitud de onda', 150, 700, 10, 'nm'],
      ['i', 'Intensidad de la luz', 0, 100, 5, '%'],
      ['V', 'Voltaje de frenado', 0, 5, 0.1, 'V'],
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * 0.5) % 1;
    },
    calcula(E) {
      const W = ME[E.m][1],
        e = 1240 / E.l,
        K = e - W,
        s = K > 0 && E.i > 0;
      return {
        W,
        ef: e,
        K: Math.max(0, K),
        sale: s,
        pasa: s && K > E.V,
        lu: 1240 / W,
        I: s && K > E.V ? E.i * (1 - E.V / K) : 0,
      };
    },
    etiqueta: s =>
      s.pasa ? 'Hay corriente' : s.sale ? 'Los electrones salen, pero no llegan' : 'No sale ningún electrón',
    dibuja(s) {
      const c = co(s.l),
        n = Math.round(s.i / 8),
        v = Math.sqrt(s.K),
        al = s.K > s.V ? 1 : s.V ? s.K / s.V : 1;
      return (
        rect(0, 0, 960, 480, '#0f172a') +
        rect(60, 90, 520, 250, '#1e293b', { trazo: '#94a3b8', g: 4, r: 40 }) +
        rect(100, 130, 20, 170, { Cs: '#fcd34d', Na: '#e2e8f0', Zn: '#94a3b8', Pt: '#cbd5e1' }[s.m]) +
        texto(ME[s.m][0], 110, 374, 22, '#fff') +
        rect(520, 130, 14, 170, '#64748b') +
        (s.i
          ? poli(
              [
                [200, 0],
                [330, 0],
                [122, 290],
                [122, 140],
              ],
              c,
              { op: (0.12 + s.i / 300).toFixed(2) },
            )
          : '') +
        serie(n, i => {
          const q = (s.t + i * 0.37) % 1,
            x0 = 215 + ((i * 37) % 100),
            y1 = 150 + ((i * 53) % 130),
            x = x0 + (124 - x0) * q,
            y = y1 * q;
          return camino(`M${x - 9} ${y - 8}q4 -6 8 0t8 0`, 'none', { trazo: c, g: 3 });
        }) +
        (s.sale
          ? serie(n, i => {
              const q = (s.t * (0.6 + v * 0.5) + i * 0.29) % 1,
                y = 145 + ((i * 47) % 140),
                L = 390,
                x = s.pasa ? 122 + L * q : 122 + L * al * 4 * q * (1 - q);
              return circ(x, y, 6, '#38bdf8');
            })
          : '') +
        linea(
          [
            [110, 340],
            [110, 440],
            [300, 440],
          ],
          '#cbd5e1',
          3,
        ) +
        linea(
          [
            [527, 300],
            [527, 440],
            [370, 440],
          ],
          '#cbd5e1',
          3,
        ) +
        circ(335, 440, 34, '#fff', { trazo: AZUL, g: 4 }) +
        texto(numero(s.I / 10, 1), 335, 448, 24) +
        texto('µA', 335, 400, 19, '#fff') +
        rect(610, 0, 350, 480, '#fff') +
        texto('energía del fotón', 785, 46, 21, GRIS) +
        rect(650, 62, s.ef * 32, 34, c) +
        texto(`${numero(s.ef, 2)} eV`, 785, 126, 24) +
        texto('trabajo de extracción', 785, 176, 21, GRIS) +
        rect(650, 192, s.W * 32, 34, GRIS) +
        texto(`${numero(s.W, 1)} eV`, 785, 256, 24) +
        texto('energía del electrón', 785, 306, 21, GRIS) +
        rect(650, 322, s.K * 32, 34, '#0ea5e9') +
        texto(s.K > 0 ? `${numero(s.K, 2)} eV` : 'no sale', 785, 386, 26, s.K > 0 ? AZUL : ROJO) +
        (s.V
          ? segmento(650 + s.V * 32, 312, 650 + s.V * 32, 366, ROJO, 4) +
            texto(`frenado: ${numero(s.V, 1)} V`, 785, 436, 22, ROJO)
          : '')
      );
    },
    nota: 'Valores aproximados del trabajo de extracción. La corriente es orientativa. Por debajo de 380 nm la luz es ultravioleta y no se ve: aquí se pinta violeta.',
    panel: s => ({
      datos: [
        ['Longitud de onda umbral', `${numero(s.lu, 0)} nm`],
        ['Energía del fotón', `${numero(s.ef, 2)} eV`],
        ['Energía cinética máxima', s.K ? `${numero(s.K, 2)} eV` : '—'],
        ['Potencial de frenado', s.K ? `${numero(s.K, 2)} V` : '—'],
      ],
    }),
    misiones: [
      [
        'Con sodio y luz naranja de 600 nm, sube la intensidad al máximo. ¿Sale algo?',
        'Hazlo y mira.',
        'Nada. Cada fotón, por separado, se queda corto.',
        s => s.m === 'Na' && s.l === 600 && s.i === 100,
      ],
      [
        'Con sodio, arranca electrones con la luz de mayor longitud de onda posible.',
        '1240 : 2,3.',
        '530 nm: verde. La umbral son 539.',
        s => s.m === 'Na' && s.sale && s.l === 530,
      ],
      [
        'Arranca electrones del platino.',
        'Hace falta mucha energía por fotón.',
        'Solo con ultravioleta de menos de 221 nm.',
        s => s.m === 'Pt' && s.sale,
      ],
      [
        'Con cesio y luz de 400 nm, encuentra el primer voltaje que corta la corriente.',
        'La energía cinética, en electronvoltios, es el voltaje.',
        '3,1 − 2,1 = 1 V.',
        s => s.m === 'Cs' && s.l === 400 && s.sale && !s.pasa && s.V <= 1.05,
      ],
    ],
  },
};
