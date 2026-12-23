const listo = n => s => s.nivel === n && s.resuelto;
export const MISIONES = [
  {
    texto: 'Nivel 1: averigua cuánto pesa la caja.',
    pista: 'Quita 1 kg de los dos platos a la vez hasta que la caja se quede sola.',
    logro: 'Si haces lo mismo en los dos lados, la balanza sigue igualada.',
    prueba: listo(1),
  },
  {
    texto: 'Desequilibra la balanza quitando peso de un solo plato.',
    pista: 'Usa el botón «Solo de la izquierda».',
    logro: 'Ya no son iguales. En una igualdad hay que hacer lo mismo en los dos lados.',
    prueba: s => s.torcida,
  },
  {
    texto: 'Nivel 2: hay dos cajas iguales.',
    pista: 'Quita primero las pesas. Cuando queden solo cajas, reparte entre 2.',
    logro: 'Si dos cajas pesan 10, una pesa la mitad.',
    prueba: listo(2),
  },
  {
    texto: 'Nivel 3: hay cajas en los dos platos.',
    pista: 'También puedes quitar una caja de cada lado.',
    logro: 'Las cajas pesan lo mismo, así que quitar una de cada lado no cambia nada.',
    prueba: listo(3),
  },
  {
    texto: 'Nivel 4: el más difícil.',
    pista: 'Quita cajas de los dos lados, luego pesas, y al final reparte.',
    logro: 'Acabas de resolver una ecuación.',
    prueba: listo(4),
  },
];
