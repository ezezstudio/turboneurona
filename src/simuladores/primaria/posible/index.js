import { CLARO, AZUL, ROJO, MORADO, rect, circ, camino, texto, serie } from '../../../motor/trazos.js';

const palabra = p =>
  p === 1
    ? 'seguro'
    : p === 0
      ? 'imposible'
      : p === 0.5
        ? 'igual de posible que lo contrario'
        : p > 0.5
          ? 'muy posible'
          : 'poco posible';

export default {
  titulo: 'Seguro, posible o imposible',
  curso: '1.º a 4.º',
  texto: 'Llena la bolsa de bolas y adivina qué va a salir.',
  simulador: true,
  cursos: {
    1: ['Si en la bolsa solo hay bolas rojas, es seguro que sale roja. Si no hay ninguna, es imposible.'],
    2: ['Si hay de los dos colores, es posible que salga cualquiera. Sale más veces el color que más bolas tiene.'],
    3: [
      'Que algo sea muy posible no quiere decir que pase siempre. Puedes sacar la única bola azul a la primera.',
      'Para saber qué es más posible, compara cuántas bolas hay de cada color.',
    ],
    4: [
      'Sacar una bola sin mirar es un experimento de azar: no se puede saber el resultado antes.',
      'Si lo repites muchas veces, los colores salen más o menos según las bolas que hay.',
    ],
    mas4: [['En fracción', 'Con 3 bolas rojas de 10, la probabilidad de sacar roja es 3/10.']],
  },
  lab: {
    pestana: 'La bolsa',
    inicio: { r: 5, a: 2, sale: '', rojas: 0, azules: 0 },
    mandos: [
      ['r', 'Bolas rojas', 0, 10, 1],
      ['a', 'Bolas azules', 0, 10, 1],
      {
        boton: 'Sacar una bola',
        icono: 'pi pi-play',
        principal: true,
        no: s => s.r + s.a === 0,
        hace: E => {
          E.sale = Math.random() * (E.r + E.a) < E.r ? 'roja' : 'azul';
          E[E.sale === 'roja' ? 'rojas' : 'azules']++;
        },
      },
      {
        boton: 'Borrar la cuenta',
        icono: 'pi pi-trash',
        hace: E => {
          E.sale = '';
          E.rojas = E.azules = 0;
        },
      },
    ],
    calcula: E => ({ p: E.r + E.a ? E.r / (E.r + E.a) : -1 }),
    etiqueta: s => `Bolsa con ${s.r} bolas rojas y ${s.a} azules`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f5f3ff') +
      camino('M90 120C60 260 50 440 130 450H470C550 440 540 260 510 120Z', '#ddd6fe', { trazo: MORADO, g: 5 }) +
      rect(80, 96, 440, 34, MORADO, { r: 6 }) +
      serie(
        s.r + s.a,
        i =>
          circ(130 + (i % 7) * 57, 420 - Math.floor(i / 7) * 58, 25, i < s.r ? ROJO : AZUL, { trazo: '#fff', g: 2 }) +
          texto(i < s.r ? 'R' : 'A', 130 + (i % 7) * 57, 427 - Math.floor(i / 7) * 58, 20, '#fff'),
      ) +
      texto('Ha salido', 745, 70, 24) +
      (s.sale
        ? circ(745, 160, 62, s.sale === 'roja' ? ROJO : AZUL) + texto(s.sale, 745, 169, 26, '#fff')
        : circ(745, 160, 62, '#fff', { trazo: CLARO, guion: true })) +
      rect(620, 270, Math.min(250, s.rojas * 6), 40, ROJO) +
      rect(620, 340, Math.min(250, s.azules * 6), 40, AZUL) +
      texto(`Rojas: ${s.rojas}`, 620, 262, 20, ROJO, 'start') +
      texto(`Azules: ${s.azules}`, 620, 332, 20, AZUL, 'start'),
    dice: s => (s.p < 0 ? 'La bolsa está vacía.' : `Sacar una bola roja es ${palabra(s.p)}.`),
    panel: s => ({
      lema: s.p < 0 ? 'No hay bolas' : `Roja: ${palabra(s.p)}`,
      datos: [
        ['Bolas rojas', s.r],
        ['Bolas azules', s.a],
        ['Veces que has sacado', s.rojas + s.azules],
      ],
    }),
    misiones: [
      [
        'Haz que sea seguro sacar una bola roja.',
        '¿Qué bolas sobran?',
        'Si todas son rojas, siempre sale roja.',
        s => s.p === 1,
      ],
      [
        'Haz que sea imposible sacar una roja, sin dejar la bolsa vacía.',
        'No puede quedar ninguna roja.',
        'Lo que no está en la bolsa no puede salir.',
        s => s.p === 0,
      ],
      [
        'Haz que rojas y azules sean igual de posibles.',
        'Pon las mismas de cada color.',
        'Con las mismas bolas, ningún color tiene ventaja.',
        s => s.p === 0.5,
      ],
      [
        'Consigue sacar una azul cuando es poco posible: que haya el doble de rojas, o más.',
        'Sigue sacando bolas. Tarde o temprano saldrá.',
        'Poco posible no es imposible.',
        s => s.sale === 'azul' && s.a > 0 && s.r >= 2 * s.a,
      ],
    ],
  },
};
