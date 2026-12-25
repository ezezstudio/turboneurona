export const MISIONES = [
  {
    texto: 'Carga la abeja de polen.',
    pista: 'Arrástrala hasta una flor abierta.',
    logro: 'El polen es un polvillo amarillo que se pega a los pelos de la abeja.',
    prueba: s => s.polen,
    alInstante: true,
  },
  {
    texto: 'Poliniza un cerezo con polen de otro cerezo.',
    pista: 'Los cerezos tienen flores blancas. Toma polen de uno y llévalo al otro.',
    logro: 'El polen ha llegado al pistilo. Ahora la flor se convertirá en fruto.',
    prueba: s => s.frutos.cerezo >= 1,
  },
  {
    texto: 'Lleva polen de cerezo a una calabaza. ¿Qué pasa?',
    pista: 'Las calabazas tienen flores amarillas grandes.',
    logro: 'Nada: el polen solo sirve entre plantas de la misma especie.',
    prueba: s => s.cruces >= 1,
  },
  {
    texto: 'Consigue cinco frutos.',
    pista: 'Ve visitando seguidas las flores de la misma especie.',
    logro: 'Una abeja visita muchas flores iguales seguidas, y eso ayuda mucho a las plantas.',
    prueba: s => s.total >= 5,
  },
  {
    texto: 'Pon el viento a trabajar en el trigo.',
    pista: 'Pulsa «Soplar».',
    logro: 'El trigo, el pino o el maíz no necesitan abejas: el viento lleva su polen.',
    prueba: s => s.viento,
    alInstante: true,
  },
];
