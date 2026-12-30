import { TINTA, AZUL, VERDE, ROJO, NARANJA, rect, camino, texto, flecha, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const MA = {
  ace: ['Acero', 210, 250, 400, 25, '#94a3b8'],
  alu: ['Aluminio', 70, 240, 290, 12, '#cbd5e1'],
  cob: ['Cobre', 120, 70, 220, 45, '#c2410c'],
  fun: ['Fundición gris', 100, 200, 205, 0.6, '#475569'],
  pol: ['Polietileno', 0.8, 20, 26, 60, '#bae6fd'],
};
const sig = ([, E, y, r, a], e) => {
  const ey = y / E / 10;
  if (e <= ey) return E * 10 * e;
  const m = a * 0.72,
    x = Math.min(1, (e - ey) / (m - ey));
  if (e <= m) return y + (r - y) * (1 - (1 - x) ** 2.4);
  return r - (a > 1 ? r * 0.22 : 0) * ((e - m) / (a - m)) ** 2;
};

export default {
  titulo: 'El ensayo de tracción',
  curso: '1.º y 2.º',
  texto: 'Estira una probeta hasta romperla y lee sus propiedades.',
  simulador: true,
  cursos: {
    1: [
      'En un ensayo de tracción se estira una probeta y se mide la fuerza. La tensión es σ = F : S₀, en megapascales (N/mm²). El alargamiento unitario, ε = ΔL : L₀.',
      'Al principio, la tensión y el alargamiento son proporcionales: es la ley de Hooke, σ = E·ε. El módulo de Young, E, mide la rigidez. Si se quita la fuerza, vuelve a su longitud.',
      'Pasado el límite elástico, la deformación se queda. Es la zona plástica. El punto más alto es la resistencia a tracción.',
    ],
    2: [
      'Después del máximo se forma un cuello y la probeta se rompe. Si se ha deformado mucho antes, el material es dúctil; si no, frágil.',
      'El área bajo la curva es la energía que absorbe por unidad de volumen: la tenacidad. No es lo mismo resistente, rígido, duro y tenaz.',
      'En el diseño se trabaja muy por debajo del límite elástico, con un coeficiente de seguridad: σ admisible = σ límite : n.',
    ],
    mas1: [
      [
        'Otros ensayos',
        'Dureza (Brinell, Vickers, Rockwell), impacto (Charpy) y fatiga: muchas cargas pequeñas también rompen.',
      ],
    ],
    mas2: [
      ['El Titanic', 'Su acero, en agua a −2 °C, era frágil. Muchos materiales se vuelven quebradizos con el frío.'],
    ],
  },
  lab: {
    pestana: 'El ensayo',
    inicio: { m: 'ace', e: 0, s: 100, mx: 0 },
    muestra: { m: 'ace', e: 21, mx: 21 },
    titular: { id: 'm', nombre: 'Material', opciones: Object.entries(MA).map(([k, v]) => [k, v[0]]) },
    mandos: [
      {
        boton: 'Estirar un poco',
        icono: 'pi pi-arrows-h',
        no: s => s.rota,
        hace: E => {
          E.e = +(E.e + 0.02).toFixed(3);
        },
      },
      {
        boton: 'Estirar mucho',
        icono: 'pi pi-forward',
        principal: true,
        no: s => s.rota,
        hace: E => {
          E.e = +(E.e + 1).toFixed(3);
        },
      },
      {
        boton: 'Soltar',
        icono: 'pi pi-arrow-left',
        no: s => s.rota || !s.e,
        hace(E) {
          const M = MA[E.m];
          E.e = +Math.max(0, E.e - sig(M, E.e) / M[1] / 10).toFixed(3);
          E.su = 1;
        },
      },
      {
        boton: 'Otra probeta',
        icono: 'pi pi-refresh',
        hace: E => {
          E.e = 0;
          E.su = 0;
        },
      },
      ['s', 'Sección de la probeta', 50, 200, 10, 'mm²'],
    ],
    calcula(E) {
      const M = MA[E.m],
        rota = E.e >= M[4],
        ey = M[2] / M[1] / 10,
        t = rota ? 0 : E.su ? 0 : sig(M, E.e);
      return {
        M,
        rota,
        ey,
        te: t,
        Fu: (t * E.s) / 1000,
        zona: rota
          ? 'Rota'
          : !E.e
            ? 'Sin carga'
            : E.su
              ? 'Deformada para siempre'
              : E.e <= ey
                ? 'Zona elástica'
                : E.e < M[4] * 0.72
                  ? 'Zona plástica'
                  : 'Estricción: se forma un cuello',
      };
    },
    etiqueta: s => `${s.zona}: ${numero(s.te, 0)} megapascales`,
    dibuja(s) {
      const M = s.M,
        k = Math.min(1, s.e / M[4]),
        L = 120 + Math.min(110, s.e * 2.2),
        w = 44,
        n = s.e > M[4] * 0.72 && M[4] > 1 ? 15 * Math.min(1, (s.e - M[4] * 0.72) / (M[4] * 0.28)) : 0,
        y = 220,
        g = s.rota ? 14 : 0,
        h = L / 2,
        xm = Math.max(1, Math.ceil((M[4] * 1.15) / 5) * 5),
        X = M[4] < 1 ? 1 : xm,
        ym = Math.ceil((M[3] * 1.15) / 50) * 50,
        YM = M[3] < 50 ? 40 : ym;
      const mi = d =>
        camino(
          `M${170 - w} ${y - d * (h + 60 + g)}h${2 * w}v${d * 50}q-${w * 0.5} ${d * 6} -${w * 0.5} ${d * 14}L${170 + w * 0.5 - n} ${y - d * g}H${170 - w * 0.5 + n}L${170 - w * 0.5} ${y - d * (h - 4 + g)}q0 ${-d * 8} -${w * 0.5} ${-d * 14}Z`,
          M[5],
          { trazo: TINTA, g: 3 },
        );
      const T = Array.from({ length: 200 }, (_, i) => {
        const e = (Math.min(s.e, M[4]) * i) / 199;
        return [e, sig(M, e)];
      });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(60, 14, 220, 24, '#475569') +
        rect(60, 442, 220, 24, '#475569') +
        mi(1) +
        mi(-1) +
        (s.te
          ? flecha(320, 150, 320, 150 - 20 - (80 * s.te) / M[3], ROJO, 6) +
            flecha(320, 290, 320, 310 + (80 * s.te) / M[3], ROJO, 6)
          : '') +
        texto(`${numero(s.Fu, 1)} kN`, 345, 228, 26, ROJO) +
        grafica({
          x: 480,
          y: 30,
          w: 440,
          h: 330,
          ejeX: [0, X, X / 5, 'alargamiento (%)'],
          ejeY: [0, YM, YM / 5, 'tensión (MPa)'],
          curvas: [{ pts: T, color: AZUL, g: 5 }],
          puntos: s.su ? [[s.e, 0, NARANJA]] : s.rota ? [[M[4], sig(M, M[4] - 0.001), ROJO]] : [[s.e, s.te, ROJO]],
        }) +
        texto(s.zona, 700, 456, 27, s.rota ? ROJO : s.zona.includes('elást') ? VERDE : TINTA)
      );
    },
    nota: 'Valores típicos: dependen de la aleación y del tratamiento. La zona elástica es tan estrecha que casi no se ve: usa «Estirar un poco».',
    panel: s => ({
      cifra: ['Tensión', `${numero(s.te, 0)} MPa`],
      datos: [
        ['Alargamiento', `${numero(s.e, 2)} %`],
        ['Módulo de Young', `${numero(s.M[1], 1)} GPa`],
        ['Límite elástico', `${s.M[2]} MPa`],
        ['Resistencia', `${s.M[3]} MPa`],
      ],
    }),
    misiones: [
      [
        'Estira el acero sin salir de la zona elástica, con al menos 150 MPa.',
        'Poco a poco: el acero aguanta apenas un 0,12 %.',
        'Si lo sueltas, vuelve a medir lo mismo.',
        s => s.m === 'ace' && s.te >= 150 && s.zona === 'Zona elástica',
      ],
      [
        'Deforma el cobre para siempre: estíralo un 5 % o más y suéltalo.',
        'Pasa del límite elástico.',
        'Recupera solo la parte elástica. Así se fabrican los cables.',
        s => s.m === 'cob' && s.su === 1 && s.e >= 4.5,
      ],
      [
        'Rompe el material más frágil.',
        '¿Cuál se alarga menos?',
        'La fundición: menos de un 1 %. Aguanta bien si la aprietas, pero mal si la estiras.',
        s => s.m === 'fun' && s.rota,
      ],
      [
        'Consigue más de 70 kN con una probeta de acero.',
        'La fuerza es tensión por sección.',
        'La tensión máxima no cambia: el material es el mismo. La fuerza, sí.',
        s => s.m === 'ace' && s.Fu > 70,
      ],
    ],
  },
};
