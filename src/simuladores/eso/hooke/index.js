import {
  TINTA,
  GRIS,
  AZUL,
  ROJO,
  NARANJA,
  rect,
  texto,
  muelle,
  serie,
  grafica,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const K = { A: [25, 'Muelle A'], B: [50, 'Muelle B'], C: [100, 'Muelle C'] };

export default {
  titulo: 'El muelle y la ley de Hooke',
  curso: '2.º y 3.º',
  texto: 'Cuelga pesas, mide y calcula la constante de cada muelle.',
  simulador: true,
  cursos: {
    2: [
      'Las fuerzas también deforman. Si cuelgas un peso de un muelle, se estira. Con el doble de peso, se estira el doble.',
      'Un dinamómetro es un muelle con una escala: sirve para medir fuerzas en newtons.',
    ],
    3: [
      'La ley de Hooke dice que la fuerza y el alargamiento son proporcionales: F = k·x. La constante k indica lo duro que es el muelle y se mide en N/m.',
      'Si te pasas del límite elástico, el muelle ya no vuelve a su forma y la ley deja de cumplirse.',
    ],
    mas3: [
      [
        'Peso y masa',
        'Una masa de 100 gramos pesa casi 1 newton en la Tierra: P = m·g, con g = 9,8 m/s². En la Luna pesaría seis veces menos.',
      ],
    ],
  },
  lab: {
    pestana: 'La medida',
    inicio: { q: 'A', m: 0, k: 10, tabla: [] },
    muestra: {
      m: 300,
      tabla: [
        { x: 3.92, F: 0.98 },
        { x: 7.84, F: 1.96 },
        { x: 11.76, F: 2.94 },
      ],
    },
    titular: { id: 'q', nombre: 'Muelle', opciones: Object.entries(K).map(([k, v]) => [k, v[1]]) },
    mandos: [
      ['m', 'Masa colgada', 0, 500, 50, 'g'],
      ['k', 'Tu cálculo de la constante', 10, 120, 5, 'N/m'],
      {
        boton: 'Apuntar el punto',
        icono: 'pi pi-plus',
        principal: true,
        no: s => s.roto || !s.m,
        hace: E => {
          const F = E.m * 0.0098,
            x = (F / K[E.q][0]) * 100;
          if (E.de !== E.q) E.tabla = [];
          E.de = E.q;
          E.tabla = [...E.tabla.filter(p => p.F !== F), { x, F }];
        },
      },
      {
        boton: 'Borrar los puntos',
        icono: 'pi pi-trash',
        no: s => !s.tabla.length,
        hace: E => {
          E.tabla = [];
        },
      },
    ],
    calcula(E) {
      const F = E.m * 0.0098,
        x = (F / K[E.q][0]) * 100,
        roto = x > 18;
      return { F, x, roto, pts: !E.de || E.de === E.q ? E.tabla : [], bien: E.k === K[E.q][0] };
    },
    etiqueta: s => `Muelle estirado ${numero(s.x, 1)} centímetros por una fuerza de ${numero(s.F, 2)} newtons`,
    dibuja(s) {
      const y = 160 + Math.min(20, s.x) * 11,
        r = 18 + s.m / 16;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(80, 24, 200, 14, GRIS) +
        muelle(180, 38, 180, y, s.roto ? ROJO : AZUL, 14, 18) +
        (s.m
          ? segmento(180, y, 180, y + 18, TINTA, 4) +
            rect(180 - r, y + 18, 2 * r, r * 1.2, TINTA, { r: 5 }) +
            texto(`${s.m} g`, 180, y + 18 + r * 0.75, 18, '#fff')
          : '') +
        segmento(250, 160, 250, 402, GRIS, 3) +
        serie(
          12,
          i =>
            segmento(250, 160 + i * 22, 262, 160 + i * 22, GRIS, 2.5) +
            (i % 5 === 0 ? texto(`${i * 2} cm`, 270, 167 + i * 22, 18, GRIS, 'start') : ''),
        ) +
        segmento(190, y, 250, y, ROJO, 3, { guion: true }) +
        grafica({
          x: 440,
          y: 50,
          w: 480,
          h: 350,
          ejeX: [0, 20, 5, 'alargamiento (cm)'],
          ejeY: [0, 5, 1, 'fuerza (N)'],
          curvas: [{ f: x => (s.k * x) / 100, color: NARANJA, guion: true, g: 4 }],
          puntos: s.pts.map(p => [p.x, p.F, AZUL]),
        })
      );
    },
    nota: 'Los puntos azules son tus medidas. La línea naranja es la constante que propones: tiene que pasar por ellos.',
    dice: s =>
      s.roto
        ? 'Has pasado el límite elástico: este muelle ya no vuelve a su sitio.'
        : s.pts.length > 1 && s.bien
          ? 'La línea pasa por tus puntos.'
          : 'Cuelga una masa y apunta el punto.',
    panel: s => ({
      cifra: ['Alargamiento', `${numero(s.x, 1)} cm`],
      datos: [
        ['Fuerza', `${numero(s.F, 2)} N`],
        ['Puntos apuntados', s.pts.length],
      ],
      texto: 'k = F : x, con x en metros.',
    }),
    misiones: [
      [
        'Apunta tres medidas del mismo muelle.',
        'Cambia la masa y pulsa «Apuntar el punto» cada vez.',
        'Los puntos están en línea recta: fuerza y alargamiento son proporcionales.',
        s => s.pts.length >= 3,
      ],
      [
        'Calcula la constante del muelle A, con dos puntos apuntados o más.',
        'Divide la fuerza entre el alargamiento en metros.',
        '0,98 N : 0,0392 m = 25 N/m.',
        s => s.q === 'A' && s.pts.length > 1 && s.bien,
      ],
      [
        'Haz lo mismo con el muelle C.',
        'Se estira muy poco: pon bastante masa.',
        'k = 100 N/m. Es cuatro veces más duro que el A.',
        s => s.q === 'C' && s.pts.length > 1 && s.bien,
      ],
      [
        'Pásate del límite elástico de un muelle.',
        'Elige el más blando y mucha masa.',
        'Un muelle dado de sí ya no sirve para medir.',
        s => s.roto,
      ],
    ],
  },
};
