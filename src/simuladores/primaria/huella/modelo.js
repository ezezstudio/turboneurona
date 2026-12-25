/* Kilos de CO2 y litros de agua del grifo de un día. Son estimaciones redondeadas. */
export const PREGUNTAS = [
  {
    id: 'cole',
    nombre: 'Ir a la escuela (3 km) y volver',
    op: [
      ['pie', 'A pie o en bici', 0, 0],
      ['bus', 'En autobús', 0.5, 0],
      ['coche', 'En coche', 1, 0],
    ],
  },
  {
    id: 'comida',
    nombre: 'Plato principal',
    op: [
      ['lentejas', 'Lentejas', 0.2, 0],
      ['pollo', 'Pollo', 1, 0],
      ['ternera', 'Ternera', 3.5, 0],
    ],
  },
  {
    id: 'lavado',
    nombre: 'Al lavarte',
    op: [
      ['corta', 'Ducha de 5 minutos', 0.6, 50],
      ['larga', 'Ducha de 15 minutos', 1.8, 150],
      ['bano', 'Baño lleno', 2.2, 200],
    ],
  },
  {
    id: 'casa',
    nombre: 'En casa en invierno',
    op: [
      ['jersey', 'Calefacción a 20 °C y ropa de abrigo', 2, 0],
      ['manga', 'A 24 °C en manga corta', 3, 0],
    ],
  },
  {
    id: 'sobras',
    nombre: 'Lo que sobra de comer',
    op: [
      ['guardar', 'Se guarda', 0, 0],
      ['tirar', 'Se tira', 0.5, 0],
    ],
  },
  {
    id: 'dientes',
    nombre: 'Al lavarte los dientes',
    op: [
      ['cierra', 'Cierro el agua', 0, 1],
      ['abre', 'La dejo correr', 0, 18],
    ],
  },
];
const de = (s, k) => PREGUNTAS.map(p => ({ id: p.id, nombre: p.nombre, v: p.op.find(o => o[0] === s[p.id])[k] }));
export const co2 = s => de(s, 2),
  agua = s => de(s, 3),
  suma = l => l.reduce((a, q) => a + q.v, 0);
