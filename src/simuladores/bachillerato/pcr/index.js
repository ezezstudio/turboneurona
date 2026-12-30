import { GRIS, AZUL, VERDE, ROJO, rect, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const NO = ['Escena', 'Persona 1', 'Persona 2', 'Persona 3'];
const P = [[120, 310, 450, 700]],
  REAL = [
    [120, 260, 450, 640],
    [120, 310, 450, 700],
    [200, 310, 390, 700],
  ];

export default {
  titulo: 'La PCR y la huella genética',
  curso: '2.º',
  texto: 'Copia ADN ciclo a ciclo y compara sus bandas.',
  simulador: true,
  cursos: {
    2: [
      'La PCR copia un trozo de ADN millones de veces. Cada ciclo tiene tres pasos: a unos 95 °C se separan las dos hebras (desnaturalización), a unos 55 °C se pegan los cebadores (hibridación) y a 72 °C la polimerasa Taq completa las copias (extensión).',
      'En cada ciclo se dobla la cantidad: después de n ciclos hay 2ⁿ copias. Con 30 ciclos, más de mil millones.',
      'Después, los fragmentos se separan por electroforesis: el ADN es negativo y corre hacia el polo positivo. Los trozos cortos llegan más lejos. El dibujo de bandas funciona como una huella.',
    ],
    mas2: [
      [
        'Una bacteria de aguas termales',
        'La polimerasa Taq viene de Thermus aquaticus, que vive en los géiseres de Yellowstone. Por eso aguanta los 95 grados.',
      ],
      [
        'Para qué sirve',
        'Diagnosticar infecciones, identificar restos, pruebas de paternidad y estudiar ADN antiguo. Kary Mullis recibió el Nobel en 1993 por inventarla.',
      ],
      [
        'CRISPR',
        'Es otra herramienta: sirve para cortar y editar el ADN en un punto concreto. También nació de estudiar bacterias, y uno de sus pioneros fue el español Francis Mojica.',
      ],
    ],
  },
  lab: {
    pestana: 'La máquina',
    inicio: { n: 0, a: 80, h: 55, x: 72, t: 0, v: 0 },
    muestra: { n: 30, a: 95, t: 45 },
    mandos: [
      ['a', 'Separar las hebras', 60, 100, 1, '°C'],
      ['h', 'Pegar los cebadores', 30, 80, 1, '°C'],
      ['x', 'Copiar', 40, 95, 1, '°C'],
      {
        boton: 'Un ciclo',
        icono: 'pi pi-play',
        hace: E => {
          E.n = Math.min(40, E.n + 1);
        },
      },
      {
        boton: 'Diez ciclos',
        icono: 'pi pi-forward',
        principal: true,
        hace: E => {
          E.n = Math.min(40, E.n + 10);
        },
      },
      {
        boton: 'Vaciar el tubo',
        icono: 'pi pi-trash',
        hace: E => {
          E.n = 0;
          E.t = 0;
        },
      },
      ['t', 'Tiempo de electroforesis', 0, 60, 5, 'min', s => s.vis || s.suc],
      {
        id: 'v',
        nombre: 'Coincide con',
        opciones: [
          [0, 'No lo sé'],
          [1, 'Persona 1'],
          [2, 'Persona 2'],
          [3, 'Persona 3'],
        ],
        si: s => s.vis && s.t >= 30,
      },
    ],
    calcula(E) {
      const s = E.a >= 93 ? 1 : E.a >= 90 ? 0.5 : 0,
        h = E.h > 65 ? 0 : E.h >= 50 ? 1 : E.h >= 45 ? 0.8 : 0.5,
        x = E.x >= 68 && E.x <= 78 ? 1 : E.x >= 55 && E.x <= 85 ? 0.5 : 0.1,
        ef = s * h * x,
        c = (1 + ef) ** E.n;
      return { ef, co: c, vis: c > 1e7 && E.h >= 50, suc: c > 1e7 && E.h < 50 };
    },
    etiqueta: s => `${numero(s.co, 0)} copias después de ${s.n} ciclos`,
    dibuja(s) {
      const Y = b => 90 + (s.t / 60) * 330 * (1 - Math.log(b / 90) / Math.log(12)),
        g = Math.log10(s.co);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto('Un ciclo', 225, 36, 24) +
        [
          [s.a, 95, 'separar', ROJO],
          [s.h, 55, 'pegar', AZUL],
          [s.x, 72, 'copiar', VERDE],
        ]
          .map(([v, , t, c], i) => {
            const y = 300 - (v - 25) * 3;
            return (
              rect(50 + i * 120, y, 110, 300 - y, c, { op: 0.25 }) +
              segmento(50 + i * 120, y, 160 + i * 120, y, c, 6) +
              texto(`${v}°`, 105 + i * 120, y - 10, 24, c) +
              texto(t, 105 + i * 120, 328, 21)
            );
          })
          .join('') +
        segmento(40, 300, 420, 300, GRIS, 3) +
        texto(`ciclos: ${s.n}`, 225, 376, 24) +
        texto(
          s.co < 1e6
            ? `${numero(s.co, 0)} ${s.co < 1.5 ? 'copia' : 'copias'}`
            : s.co < 1e9
              ? `${numero(s.co / 1e6, 0)} millones`
              : `${numero(s.co / 1e9, 1)} miles de millones`,
          225,
          416,
          32,
          AZUL,
        ) +
        rect(45, 434, 360, 16, '#e2e8f0', { r: 8 }) +
        rect(45, 434, Math.min(360, (g / 12) * 360), 16, s.co > 1e7 ? VERDE : AZUL, { r: 8 }) +
        rect(480, 60, 440, 380, '#1e1b4b', { r: 6 }) +
        texto('−', 460, 84, 30, AZUL) +
        texto('+', 460, 436, 30, ROJO) +
        NO.map(
          (t, i) =>
            texto(t.replace('Persona', 'Pers.'), 540 + i * 108, 46, 18) +
            rect(505 + i * 108, 72, 70, 8, '#020617') +
            ((i ? s.vis || s.suc : s.vis)
              ? (i ? REAL[i - 1] : P[0]).map(b => rect(505 + i * 108, Y(b), 70, 7, '#a5f3fc')).join('')
              : !i && s.suc
                ? [130, 200, 280, 330, 420, 560, 690, 800]
                    .map(b => rect(505, Y(b), 70, 9, '#a5f3fc', { op: 0.5 }))
                    .join('')
                : ''),
        ).join('') +
        (s.vis || s.suc ? '' : texto('Aún no hay ADN suficiente', 700, 270, 24, '#c7d2fe'))
      );
    },
    nota: 'Datos inventados. En la realidad se comparan una veintena de zonas del ADN.',
    dice: s =>
      !s.ef
        ? 'Con estas temperaturas no se copia nada: revisa los tres pasos.'
        : s.suc
          ? 'Los cebadores se han pegado en cualquier sitio: demasiado frío.'
          : s.vis && s.t < 30
            ? 'Ya hay ADN de sobra. Pon en marcha la electroforesis.'
            : '',
    panel: s => ({
      datos: [
        ['Eficacia de cada ciclo', `${numero(s.ef * 100, 0)} %`],
        ['Copias', s.co < 1e6 ? numero(s.co, 0) : `${numero(s.co / 1e6, 0)} millones`],
      ],
    }),
    misiones: [
      [
        'Ajusta la máquina para que cada ciclo doble el ADN.',
        'Falla un paso: las hebras no se separan.',
        'Hacen falta unos 95 °C para romper los puentes de hidrógeno.',
        s => s.ef === 1,
      ],
      [
        'Consigue más de mil millones de copias.',
        'Con 30 ciclos.',
        '2³⁰ = 1.073.741.824, a partir de una sola.',
        s => s.co > 1e9,
      ],
      [
        'Averigua de quién es la muestra de la escena.',
        'Deja correr la electroforesis al menos 30 minutos y compara las cuatro bandas.',
        'La persona 2. Las otras dos comparten alguna banda, pero tienen que coincidir todas.',
        s => s.vis && s.v === 2,
      ],
      [
        'Pega los cebadores a menos de 50 grados y mira la calle de la escena.',
        'Haz después muchos ciclos.',
        'Se copian trozos que no interesan. La temperatura de hibridación es clave.',
        s => s.suc && s.t >= 30,
      ],
    ],
  },
};
