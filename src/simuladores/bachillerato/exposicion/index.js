import { rect, circ, poli, linea, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const FN = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22],
  TT = [4000, 2000, 1000, 500, 250, 125, 60, 30, 15, 8, 4, 2, 1],
  IS = [100, 200, 400, 800, 1600, 3200, 6400],
  LU = { s: ['Sol', 15], n: ['Nublado', 12], i: ['Interior', 8], c: ['Calle de noche', 5] };
const vel = i => (TT[i] === 1 ? '1 s' : `1/${TT[i]} s`);

export default {
  titulo: 'El triángulo de exposición',
  curso: '1.º',
  texto: 'Combina diafragma, tiempo e ISO y mira la foto.',
  simulador: true,
  cursos: {
    1: [
      'Tres cosas deciden cuánta luz recoge una foto. El diafragma es el agujero del objetivo: f/2 es grande y f/16, pequeño. El tiempo es cuánto está abierto el obturador. El ISO, cuánto se amplifica la señal.',
      'Cada paso dobla o divide por dos la luz. Si cierras un paso el diafragma, puedes compensar doblando el tiempo o el ISO: la foto sale igual de clara, pero no igual.',
      'Un diafragma abierto deja el fondo borroso (poca profundidad de campo). Un tiempo largo deja movido lo que se mueve. Un ISO alto llena la imagen de ruido.',
    ],
    mas1: [
      [
        'Los números f',
        'Son la distancia focal dividida entre el diámetro del agujero. Por eso el número pequeño es el agujero grande.',
      ],
      [
        'El histograma',
        'Dice cuántos puntos hay de cada tono. Si se amontona a la derecha, has perdido detalle en los blancos.',
      ],
      [
        'Regla para no mover la cámara',
        'A pulso, usa un tiempo más corto que 1 dividido entre la focal: con 50 mm, 1/60 o menos.',
      ],
    ],
  },
  lab: {
    pestana: 'La cámara',
    inicio: { l: 'n', n: 5, t: 3, i: 0 },
    muestra: { l: 'n', n: 2, t: 3, i: 1 },
    titular: { id: 'l', nombre: 'Luz', opciones: Object.entries(LU).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ['n', 'Diafragma', 0, 8, 1, v => `f/${numero(FN[v], 1)}`],
      ['t', 'Tiempo', 0, 12, 1, vel],
      ['i', 'ISO', 0, 6, 1, v => String(IS[v])],
    ],
    calcula(E) {
      const e = LU[E.l][1] - (E.n + 1 + (12 - E.t) - E.i);
      return {
        pas: e,
        bien: Math.abs(e) < 1,
        bo: Math.max(0, 9 - E.n * 1.5),
        mov: Math.min(150, 2400 / TT[E.t]),
        rui: E.i,
      };
    },
    etiqueta: s =>
      s.bien ? 'La exposición es correcta' : s.pas > 0 ? `Sobreexpuesta ${s.pas} pasos` : `Subexpuesta ${-s.pas} pasos`,
    dibuja(s) {
      const id = `exb${Math.round(s.bo * 2)}`,
        k = s.mov < 6 ? 1 : 7,
        cor = (x, op) =>
          `<g opacity="${op}" transform="translate(${x} 0)">${circ(330, 150, 24, '#7c2d12')}${rect(306, 178, 48, 84, '#dc2626', { r: 12 })}${linea(
            [
              [320, 258],
              [288, 316],
              [250, 322],
            ],
            '#1e293b',
            17,
          )}${linea(
            [
              [340, 258],
              [376, 300],
              [360, 356],
            ],
            '#1e293b',
            17,
          )}${linea(
            [
              [312, 196],
              [276, 226],
              [296, 250],
            ],
            '#b45309',
            12,
          )}${linea(
            [
              [348, 196],
              [390, 214],
              [402, 186],
            ],
            '#b45309',
            12,
          )}</g>`;
      const no = s.l === 'c';
      return (
        `<defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${s.bo}"/></filter><clipPath id="exc"><rect x="20" y="20" width="620" height="400"/></clipPath></defs>` +
        rect(0, 0, 960, 480, '#1e293b') +
        `<g clip-path="url(#exc)"><g filter="url(#${id})">${rect(0, 0, 680, 440, no ? '#334155' : '#7dd3fc')}${rect(0, 270, 680, 170, no ? '#475569' : '#86efac')}${serie(6, i => rect(60 + i * 105, 160, 15, 120, '#78350f') + circ(67 + i * 105, 140, 44, i % 2 ? '#15803d' : '#16a34a'))}${rect(470, 90, 120, 190, '#fde68a')}${serie(6, i => rect(484 + (i % 3) * 34, 106 + Math.floor(i / 3) * 60, 22, 34, '#475569'))}</g>${rect(0, 350, 680, 90, no ? '#334155' : '#a8a29e')}${serie(k, i => cor(k === 1 ? 0 : (i / (k - 1) - 0.5) * s.mov, k === 1 ? 1 : 0.3))}${s.rui > 2 ? serie(s.rui * 90, i => rect(20 + ((i * 137.5) % 620), 20 + ((i * 89.3 + ((i * i) % 53)) % 400), 3.4, 3.4, i % 3 ? '#fff' : '#000', { op: 0.1 + s.rui * 0.05 })) : ''}${s.pas ? rect(20, 20, 620, 400, s.pas > 0 ? '#fff' : '#000', { op: Math.min(0.96, Math.abs(s.pas) * 0.22) }) : ''}</g>` +
        texto('exposímetro', 800, 60, 21, '#cbd5e1') +
        segmento(690, 100, 910, 100, '#cbd5e1', 3) +
        serie(
          7,
          i =>
            segmento(710 + i * 30, 90, 710 + i * 30, 110, '#cbd5e1', i === 3 ? 5 : 2) +
            texto(['−3', '−2', '−1', '0', '+1', '+2', '+3'][i], 710 + i * 30, 134, 17, '#cbd5e1'),
        ) +
        poli(
          [
            [800 + Math.max(-100, Math.min(100, s.pas * 30)), 86],
            [790 + Math.max(-100, Math.min(100, s.pas * 30)), 70],
            [810 + Math.max(-100, Math.min(100, s.pas * 30)), 70],
          ],
          s.bien ? '#4ade80' : '#f87171',
        ) +
        circ(800, 240, 76, '#0f172a', { trazo: '#94a3b8', g: 6 }) +
        poli(
          Array.from({ length: 7 }, (_, i) => {
            const r = 66 / Math.sqrt(2) ** s.n,
              a = (i / 7) * 6.283;
            return [800 + r * Math.cos(a), 240 + r * Math.sin(a)];
          }),
          '#e2e8f0',
        ) +
        texto(`f/${numero(FN[s.n], 1)}`, 800, 350, 27, '#fff') +
        texto(vel(s.t), 800, 386, 27, '#fff') +
        texto(`ISO ${IS[s.i]}`, 800, 422, 27, '#fff') +
        texto(
          s.bien ? 'bien expuesta' : s.pas > 0 ? 'demasiado clara' : 'demasiado oscura',
          330,
          456,
          25,
          s.bien ? '#4ade80' : '#fca5a5',
        )
      );
    },
    nota: 'Una persona corre delante de unos árboles. Los pasos de luz, el fondo borroso y el ruido son aproximados.',
    panel: s => ({
      lema: s.bien
        ? 'Exposición correcta'
        : `${Math.abs(s.pas)} ${Math.abs(s.pas) === 1 ? 'paso' : 'pasos'} de ${s.pas > 0 ? 'más' : 'menos'}`,
      datos: [
        ['Fondo', s.bo > 5 ? 'muy borroso' : s.bo > 1.5 ? 'algo borroso' : 'nítido'],
        ['Persona', s.mov < 6 ? 'congelada' : s.mov < 30 ? 'algo movida' : 'muy movida'],
        ['Ruido', s.rui < 2 ? 'no se nota' : s.rui < 4 ? 'algo' : 'mucho'],
      ],
    }),
    misiones: [
      [
        'Con cielo nublado, haz un retrato bien expuesto con el fondo muy borroso.',
        'Abre el diafragma y quita luz con el tiempo.',
        'Es lo que hace el «modo retrato» con un truco de programa.',
        s => s.l === 'n' && s.bien && s.bo > 5,
      ],
      [
        'En el interior, congela a quien corre con una exposición correcta.',
        'Necesitas un tiempo corto. La luz que falta sácala de los otros dos.',
        'Por eso las fotos de deporte bajo techo tienen ruido.',
        s => s.l === 'i' && s.bien && s.mov < 6,
      ],
      [
        'A pleno sol, consigue que todo salga nítido, de cerca y de lejos, y bien expuesto.',
        'Diafragma cerrado.',
        'Es la foto de paisaje.',
        s => s.l === 's' && s.bien && s.bo < 1.5,
      ],
      [
        'De noche, haz una foto sin ruido (ISO 100 o 200) y bien expuesta.',
        'Deja el obturador abierto mucho tiempo.',
        'Con trípode, la calle sale nítida y la gente se vuelve un fantasma.',
        s => s.l === 'c' && s.bien && s.rui < 2,
      ],
    ],
  },
};
