export const MISIONES = [
  {
    texto: 'Llega de «contento» a «triste».',
    pista: 'Primero un sinónimo de contento. Después, su antónimo.',
    logro: 'Un salto por parecido y otro por contrario.',
    prueba: s => s.ganados.includes(0),
  },
  {
    texto: 'Llega de «feliz» a «aburrido».',
    pista: 'Lo contrario de aburrido es divertido. Busca cómo llegar hasta ahí.',
    logro: 'Pensar desde la meta hacia atrás ayuda mucho.',
    prueba: s => s.ganados.includes(1),
  },
  {
    texto: 'Haz un camino que use dos antónimos.',
    pista: 'Los antónimos tienen la línea a rayas.',
    logro: 'Lo contrario de lo contrario se parece a la primera palabra.',
    prueba: s => s.antonimos >= 2,
  },
  {
    texto: 'Consigue el reto 3 con los saltos justos.',
    pista: 'De lo rápido se pasa a lo lento, y de lo lento a lo tranquilo.',
    logro: 'No se puede hacer en menos.',
    prueba: s => s.justos.includes(2),
  },
  {
    texto: 'Supera los cinco retos.',
    pista: 'Si te pierdes, pulsa «Deshacer».',
    logro: 'Conoces toda la red.',
    prueba: s => s.ganados.length === 5,
  },
];
