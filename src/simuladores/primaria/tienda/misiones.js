export const MISIONES = [
  {
    texto: 'Compra una libreta y un lápiz, y paga justo.',
    pista: 'Suma 2,35 y 0,80. Toca las monedas hasta llegar a esa cantidad.',
    logro: 'Has pagado justo: no hay cambio.',
    prueba: s => s.cesta.libreta === 1 && s.cesta.lapiz === 1 && s.piezas === 2 && s.pagado === s.total,
  },
  {
    texto: 'Compra algo y paga solo con un billete. ¿Cuánto te devuelven?',
    pista: 'Vacía el mostrador y toca un billete que sea mayor que el total.',
    logro: 'El cambio es lo que has dado menos lo que cuesta.',
    prueba: s => s.total > 0 && s.dinero.length === 1 && s.dinero[0] >= 500 && s.pagado > s.total,
  },
  {
    texto: 'Compra por valor de más de 20 € y paga justo con 6 piezas o menos.',
    pista: 'Empieza siempre por el billete más grande que quepa.',
    logro: 'Empezar por lo más grande hace que uses pocas monedas.',
    prueba: s => s.total > 2000 && s.pagado === s.total && s.dinero.length <= 6,
  },
  {
    texto: 'Compra la mochila con un 25 % de descuento.',
    pista: 'Vacía la cesta, pon la mochila y elige el descuento.',
    logro: 'Un 25 % es la cuarta parte: 24 € menos 6 € son 18 €.',
    prueba: s => s.piezas === 1 && s.cesta.mochila === 1 && s.descuento === 25,
  },
  {
    texto: 'Paga de forma que te devuelvan justo 1 €.',
    pista: 'Tienes que dar 1 € más de lo que cuesta.',
    logro: 'Dar un poco más puede hacer que el cambio sea más sencillo.',
    prueba: s => s.total > 0 && s.pagado - s.total === 100,
  },
];
