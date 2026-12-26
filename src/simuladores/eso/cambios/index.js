import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { AZUL, GRIS, TINTA, circ, poli, rect, segmento, serie, texto } from '../../../motor/trazos.js';

/* Partículas alrededor de (0, 0) */
const atomo = { H: [9, '#fff'], O: [14, '#ef4444'], C: [14, '#334155'], F: [16, '#b45309'] };
const junta = lista =>
  lista.map(([t, x, y]) => circ(x, y, atomo[t][0], atomo[t][1], { trazo: TINTA, g: 1.5 })).join('');
const AGUA = junta([
    ['H', -14, 10],
    ['H', 14, 10],
    ['O', 0, 0],
  ]),
  OXIGENO = junta([
    ['O', -11, 0],
    ['O', 11, 0],
  ]),
  HIDROGENO = junta([
    ['H', -8, 0],
    ['H', 8, 0],
  ]),
  CO2 = junta([
    ['O', -22, 0],
    ['O', 22, 0],
    ['C', 0, 0],
  ]),
  CARBONO = junta([['C', 0, 0]]),
  HIERRO = junta([['F', 0, 0]]),
  OXIDO = junta([
    ['O', -28, -8],
    ['O', 0, 14],
    ['O', 28, -8],
    ['F', -15, 0],
    ['F', 15, 0],
  ]),
  AZUCAR = poli(
    [
      [-16, -9],
      [0, -18],
      [16, -9],
      [16, 9],
      [0, 18],
      [-16, 9],
    ],
    '#f5d0fe',
    { trazo: '#a21caf', g: 2.5 },
  );

const red = (n, porFila, paso, x = 0, y = 0) =>
  Array.from({ length: n }, (_, i) => [
    x + ((i % porFila) - (porFila - 1) / 2) * paso,
    y - Math.floor(i / porFila) * paso,
  ]);
/* Sitios sueltos por el recipiente, siempre los mismos */
const suelto = (n, k, alto = 250) =>
  Array.from({ length: n }, (_, i) => [-128 + (((i + k) * 97) % 257), -20 - (((i + k) * 61 + k * 13) % alto)]);

/* antes y luego: [dibujo, sitios]. masa: gramos [de lo que se pesa al principio, de lo que se pesa al final con el bote abierto] y total cerrado */
const PROCESOS = {
  h: {
    nombre: 'El hielo se funde',
    quimico: false,
    masa: [100, 100, 100],
    antes: [[AGUA, red(16, 4, 44)]],
    luego: [[AGUA, suelto(16, 1, 110)]],
    ve: 'El sólido pasa a líquido.',
    por: 'Las moléculas de agua son las mismas. Solo se han soltado.',
  },
  v: {
    nombre: 'El agua hierve',
    quimico: false,
    masa: [100, 0, 100],
    antes: [[AGUA, suelto(12, 1, 90)]],
    luego: [[AGUA, suelto(12, 5, 270)]],
    ve: 'Salen burbujas de vapor.',
    por: 'El vapor es agua: las mismas moléculas, muy separadas. Aunque haya burbujas, no hay sustancia nueva.',
  },
  a: {
    nombre: 'El azúcar se disuelve',
    quimico: false,
    masa: [120, 120, 120],
    antes: [
      [AGUA, suelto(9, 2, 150).map(([x, y]) => [x, y - 70])],
      [AZUCAR, red(6, 6, 36)],
    ],
    luego: [
      [AGUA, suelto(9, 2, 200)],
      [AZUCAR, suelto(6, 12, 200)],
    ],
    ve: 'El azúcar deja de verse.',
    por: 'Sigue ahí, repartida entre el agua. Si la evaporas, la recuperas.',
  },
  o: {
    nombre: 'El hierro se oxida',
    quimico: true,
    masa: [56, 80, 80],
    antes: [
      [HIERRO, red(8, 4, 36)],
      [OXIGENO, suelto(6, 3, 130).map(([x, y]) => [x, y - 120])],
    ],
    luego: [
      [
        OXIDO,
        [
          [-80, -14],
          [40, -14],
          [-20, -58],
          [96, -62],
        ],
      ],
    ],
    ve: 'Aparece un polvo rojizo.',
    por: 'Los átomos de hierro se han unido a los de oxígeno: el óxido es otra sustancia.',
    ecuacion: '4 Fe + 3 O₂ → 2 Fe₂O₃',
  },
  c: {
    nombre: 'El carbón arde',
    quimico: true,
    masa: [12, 0, 44],
    antes: [
      [CARBONO, red(6, 6, 32)],
      [OXIGENO, suelto(6, 3, 170).map(([x, y]) => [x, y - 80])],
    ],
    luego: [[CO2, suelto(6, 7, 260)]],
    ve: 'Hay llama, luz y calor.',
    por: 'El carbono y el oxígeno han formado dióxido de carbono.',
    ecuacion: 'C + O₂ → CO₂',
  },
  e: {
    nombre: 'La electricidad rompe el agua',
    quimico: true,
    masa: [18, 0, 18],
    antes: [[AGUA, suelto(8, 1, 90)]],
    luego: [
      [HIDROGENO, suelto(8, 4, 270)],
      [OXIGENO, suelto(4, 15, 270)],
    ],
    ve: 'Salen burbujas en los dos electrodos.',
    por: 'Ya no hay agua: hay hidrógeno y oxígeno. Se parece a hervir, pero no lo es.',
    ecuacion: '2 H₂O → 2 H₂ + O₂',
  },
};

export default {
  titulo: '¿Cambio físico o químico?',
  curso: '2.º',
  texto: 'Mira las partículas por dentro y descubre cuándo aparece una sustancia nueva.',
  cursos: {
    2: [
      'En un cambio físico, la sustancia sigue siendo la misma: cambia de forma, de estado o se mezcla. Las moléculas no cambian.',
      'En un cambio químico, o reacción, unas sustancias desaparecen y aparecen otras. Los átomos son los mismos, pero se unen de otra manera.',
      'La masa se conserva siempre: lo dijo Lavoisier en el siglo XVIII. Si en la balanza parece que falta o que sobra, es que un gas ha salido o ha entrado.',
    ],
    mas2: [
      [
        'Las pistas',
        'Cambio de color, burbujas, luz, calor u olor hacen sospechar de una reacción. Pero no bastan: el agua que hierve también hace burbujas.',
      ],
      [
        '¿Se puede volver atrás?',
        'Muchos cambios físicos se deshacen con facilidad y muchos químicos, no. Tampoco es una regla segura: una batería recargable es una reacción que se invierte.',
      ],
      [
        'La disolución',
        'Disolver azúcar es un cambio físico. Hay disoluciones, como la de un metal en un ácido, que son reacciones.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.circulo(28, 54, 9, '#fff', { trazo: '#1e293b', g: 2 });
    d.circulo(54, 54, 9, '#fff', { trazo: '#1e293b', g: 2 });
    d.circulo(41, 42, 14, '#ef4444', { trazo: '#1e293b', g: 2 });
    d.segmento(68, 46, 88, 46, '#0369a1', 5);
    d.figura(
      [
        [98, 46],
        [86, 38],
        [86, 54],
      ],
      '#0369a1',
    );
    d.circulo(114, 26, 9, '#fff', { trazo: '#1e293b', g: 2 });
    d.circulo(130, 26, 9, '#fff', { trazo: '#1e293b', g: 2 });
    d.circulo(114, 62, 13, '#ef4444', { trazo: '#1e293b', g: 2 });
    d.circulo(136, 62, 13, '#ef4444', { trazo: '#1e293b', g: 2 });
  }),
  lab: {
    pestana: 'Las partículas',
    inicio: { q: 'h', v: 0, bote: 'a' },
    muestra: { q: 'e', v: 60 },
    mandos: [
      { id: 'q', nombre: 'Cambio', opciones: Object.entries(PROCESOS).map(([k, p]) => [k, p.nombre]) },
      ['v', 'Avance', 0, 100, 10, '%'],
      {
        id: 'bote',
        nombre: 'Recipiente',
        opciones: [
          ['a', 'Abierto'],
          ['c', 'Cerrado'],
        ],
      },
    ],
    calcula({ q, v, bote }) {
      const p = PROCESOS[q],
        k = v / 100,
        inicio = bote === 'c' ? p.masa[2] : p.masa[0],
        ahora = bote === 'c' ? p.masa[2] : p.masa[0] + (p.masa[1] - p.masa[0]) * k;
      return { p, k, inicio, ahora };
    },
    etiqueta: s => `${s.p.nombre}, al ${s.v} por ciento. La balanza marca ${numero(s.ahora)} gramos`,
    dibuja(s) {
      const cerrado = s.bote === 'c',
        pinta = (grupos, desde, hasta) =>
          grupos
            .map(([dibujo, sitios]) =>
              sitios
                .map(([x, y], i) =>
                  (i + 0.5) / sitios.length >= desde && (i + 0.5) / sitios.length < hasta
                    ? `<g transform="translate(${270 + x} ${368 + y})">${dibujo}</g>`
                    : '',
                )
                .join(''),
            )
            .join('');
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(110, 76, 320, 318, '#e0f2fe', { r: 14 }) +
        /* Las primeras partículas ya han cambiado; las demás, todavía no */
        pinta(s.p.luego, 0, s.k) +
        pinta(s.p.antes, s.k, 2) +
        segmento(110, 76, 110, 394, GRIS, 6) +
        segmento(430, 76, 430, 394, GRIS, 6) +
        segmento(110, 394, 430, 394, GRIS, 6) +
        (cerrado ? rect(98, 58, 344, 22, '#64748b', { r: 5 }) : '') +
        rect(90, 398, 360, 14, '#475569', { r: 4 }) +
        rect(130, 412, 280, 58, '#1e293b', { r: 8 }) +
        rect(180, 420, 180, 42, '#d9f99d', { r: 4 }) +
        texto(`${numero(s.ahora)} g`, 270, 450, 28) +
        texto('Se ve', 710, 96, 20, GRIS) +
        texto(s.v ? s.p.ve : 'Todavía nada', 710, 128, 22) +
        texto('Partículas', 710, 206, 20, GRIS) +
        texto(
          !s.v ? 'Las del principio' : s.p.quimico ? 'Hay moléculas nuevas' : 'Son las mismas de antes',
          710,
          238,
          22,
          AZUL,
        ) +
        (s.p.ecuacion && s.v ? texto(s.p.ecuacion, 710, 330, 26) : '') +
        serie(4, i => {
          const [t, n] = [
            ['O', 'oxígeno'],
            ['H', 'hidrógeno'],
            ['C', 'carbono'],
            ['F', 'hierro'],
          ][i];
          return (
            circ(540 + (i % 2) * 190, 398 + Math.floor(i / 2) * 42, atomo[t][0], atomo[t][1], {
              trazo: TINTA,
              g: 1.5,
            }) + texto(n, 566 + (i % 2) * 190, 405 + Math.floor(i / 2) * 42, 19, GRIS, 'start')
          );
        })
      );
    },
    nota: s =>
      s.bote === 'c'
        ? 'Con el bote cerrado no entra ni sale nada.'
        : 'Con el bote abierto, los gases pueden entrar y salir. En el dibujo se ven, pero la balanza no los pesa.',
    dice: s =>
      s.v < 100
        ? 'Sube el avance y compara las partículas de antes y de después.'
        : `${s.p.por} Es un cambio ${s.p.quimico ? 'químico' : 'físico'}.`,
    panel: s => ({
      lema: s.v < 100 ? 'Observa' : s.p.quimico ? 'Cambio químico' : 'Cambio físico',
      texto: s.v < 100 ? s.p.nombre : s.p.por,
      datos: [
        ['Balanza al principio', `${numero(s.inicio)} g`],
        ['Balanza ahora', `${numero(s.ahora)} g`],
        ['¿Sustancia nueva?', s.v < 100 ? '…' : s.p.quimico ? 'sí' : 'no'],
      ],
    }),
    misiones: [
      [
        'Completa un cambio en el que aparezca una sustancia nueva.',
        'Lleva el avance al 100 % y mira si las moléculas son otras.',
        'Eso es una reacción química.',
        s => s.p.quimico && s.v === 100,
      ],
      [
        'Encuentra un cambio físico con burbujas.',
        'Las burbujas no siempre anuncian una reacción.',
        'Son burbujas de vapor de agua: la misma sustancia.',
        s => s.q === 'v' && s.v === 100,
      ],
      [
        'Haz que la balanza marque más que al principio.',
        'Tiene que entrar algo del aire.',
        'El hierro ha ganado 24 g de oxígeno.',
        s => s.ahora > s.inicio,
      ],
      [
        'Quema el carbón sin que la balanza baje.',
        'Que no se escape el gas.',
        '12 g de carbono y 32 g de oxígeno dan 44 g de dióxido de carbono. Nada se pierde.',
        s => s.q === 'c' && s.bote === 'c' && s.v === 100,
      ],
      [
        'Consigue 0 g en la balanza con un cambio químico que empiece con agua.',
        'Recipiente abierto y electricidad.',
        'La materia no ha desaparecido: ha salido como gas.',
        s => s.q === 'e' && s.bote === 'a' && s.v === 100,
      ],
    ],
  },
};
