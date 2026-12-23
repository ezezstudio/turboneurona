import { TINTA, GRIS, AZUL, VERDE, rect, circ, poli, texto, serie, segmento } from '../../../motor/trazos.js';

const FIG = [
    [1, 1],
    [4, 1],
    [4, 2],
    [2, 2],
    [2, 4],
    [1, 4],
  ],
  META = [
    [
      [-6, 1],
      [-3, 1],
      [-3, 2],
      [-5, 2],
      [-5, 4],
      [-6, 4],
    ],
    [
      [-1, 1],
      [-4, 1],
      [-4, 2],
      [-2, 2],
      [-2, 4],
      [-1, 4],
    ],
    [
      [-1, -1],
      [-4, -1],
      [-4, -2],
      [-2, -2],
      [-2, -4],
      [-1, -4],
    ],
    [
      [4, -1],
      [4, -4],
      [5, -4],
      [5, -2],
      [7, -2],
      [7, -1],
    ],
  ];
const igual = (a, b) => [...a].map(String).sort().join('|') === [...b].map(String).sort().join('|');
const M = f => E => {
  E.p = E.p.map(f).map(q => q.map(v => v + 0));
  E.n++;
};

export default {
  titulo: 'Movimientos en el plano',
  curso: '2.º y 3.º',
  texto: 'Traslada, gira y refleja una figura hasta encajarla.',
  cursos: {
    2: [
      'Hay tres movimientos que no cambian ni la forma ni el tamaño. La traslación desplaza, el giro da vueltas alrededor de un punto y la simetría refleja como un espejo.',
    ],
    3: [
      'La traslación se define con un vector. El giro, con un centro y un ángulo. La simetría axial, con un eje. La simetría central es un giro de 180 grados.',
      'Dos simetrías seguidas respecto a los dos ejes equivalen a un giro de 180 grados.',
    ],
    mas3: [
      [
        'La Alhambra',
        'Sus azulejos repiten un motivo con traslaciones, giros y simetrías. Solo hay 17 maneras de hacerlo, y casi todas se han buscado allí.',
      ],
      ['Coordenadas', 'Al reflejar en el eje vertical, x cambia de signo. Al girar 90 grados, (x, y) pasa a (−y, x).'],
    ],
  },
  lab: {
    pestana: 'Los movimientos',
    inicio: { q: 0, p: FIG, n: 0 },
    muestra: { q: 1 },
    titular: {
      id: 'q',
      nombre: 'Destino',
      opciones: [
        [0, '1'],
        [1, '2'],
        [2, '3'],
        [3, '4'],
      ],
    },
    mandos: [
      { boton: 'Izquierda', icono: 'pi pi-arrow-left', hace: M(([x, y]) => [x - 1, y]) },
      { boton: 'Derecha', icono: 'pi pi-arrow-right', hace: M(([x, y]) => [x + 1, y]) },
      { boton: 'Arriba', icono: 'pi pi-arrow-up', hace: M(([x, y]) => [x, y + 1]) },
      { boton: 'Abajo', icono: 'pi pi-arrow-down', hace: M(([x, y]) => [x, y - 1]) },
      { boton: 'Girar 90° en el origen', icono: 'pi pi-replay', hace: M(([x, y]) => [-y, x]) },
      { boton: 'Reflejar en el eje vertical', icono: 'pi pi-arrows-h', hace: M(([x, y]) => [-x, y]) },
      { boton: 'Reflejar en el horizontal', icono: 'pi pi-arrows-v', hace: M(([x, y]) => [x, -y]) },
      {
        boton: 'Volver al principio',
        icono: 'pi pi-refresh',
        hace: E => {
          E.p = FIG;
          E.n = 0;
        },
      },
    ],
    calcula: E => ({ ok: igual(E.p, META[E.q]) }),
    etiqueta: s => `Figura con vértices en ${s.p.map(q => q.join(' y ')).join('; ')}`,
    dibuja(s) {
      const X = v => 480 + v * 46,
        Y = v => 240 - v * 46;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        serie(21, i => segmento(X(i - 10), 0, X(i - 10), 480, '#e2e8f0', 1.5)) +
        serie(11, i => segmento(0, Y(i - 5), 960, Y(i - 5), '#e2e8f0', 1.5)) +
        segmento(0, 240, 960, 240, GRIS, 3) +
        segmento(480, 0, 480, 480, GRIS, 3) +
        poli(
          FIG.map(([x, y]) => [X(x), Y(y)]),
          '#e2e8f0',
          { trazo: '#94a3b8', guion: true },
        ) +
        poli(
          META[s.q].map(([x, y]) => [X(x), Y(y)]),
          '#bbf7d0',
          { trazo: VERDE, g: 5, guion: true },
        ) +
        poli(
          s.p.map(([x, y]) => [X(x), Y(y)]),
          AZUL,
          { op: 0.75, trazo: '#0c4a6e', g: 4 },
        ) +
        circ(X(s.p[0][0]), Y(s.p[0][1]), 8, '#fff', { trazo: '#0c4a6e' }) +
        texto(`Movimientos: ${s.n}`, 24, 460, 24, TINTA, 'start') +
        (s.ok ? texto('¡Encaja!', 936, 460, 30, VERDE, 'end') : '')
      );
    },
    panel: s => ({
      lema: s.ok ? 'Encaja' : 'Lleva la figura al hueco',
      datos: [
        ['Movimientos', s.n],
        ['El punto blanco está en', `(${s.p[0].join('; ').replace(/-/g, '−')})`],
      ],
      texto: 'El área, los lados y los ángulos no cambian nunca.',
    }),
    misiones: [
      [
        'Lleva la figura al destino 1.',
        'No hace falta ni girarla ni reflejarla.',
        'Una traslación de vector (−7, 0).',
        s => s.q === 0 && s.ok,
      ],
      [
        'Lleva la figura al destino 2 con un solo movimiento.',
        'Es como verse en un espejo.',
        'Simetría respecto al eje vertical.',
        s => s.q === 1 && s.ok && s.n === 1,
      ],
      [
        'Lleva la figura al destino 3 con dos movimientos.',
        'Hay más de una forma.',
        'Dos giros de 90 grados o las dos simetrías: da lo mismo.',
        s => s.q === 2 && s.ok && s.n === 2,
      ],
      [
        'Lleva la figura al destino 4.',
        'Tres giros la orientan. Después, desplázala.',
        'Un giro y una traslación. Combinando movimientos se llega a cualquier copia.',
        s => s.q === 3 && s.ok,
      ],
    ],
  },
};
