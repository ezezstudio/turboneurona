export const MISIONES = [
  {
    texto: 'Haz que la segunda rueda gire el doble de rápido que la primera.',
    pista: 'Con dos ruedas, la segunda tiene que tener la mitad de dientes.',
    logro: 'Mitad de dientes, doble de vueltas.',
    prueba: s => s.n === 2 && s.razon === 2,
  },
  {
    texto: 'Haz que la última gire cuatro veces más despacio.',
    pista: 'Ahora la última necesita cuatro veces más dientes que la primera.',
    logro: 'Va más despacio, pero con más fuerza. Es la marcha corta de una bici.',
    prueba: s => s.razon === 0.25,
  },
  {
    texto: 'Consigue que la última gire hacia el mismo lado que la primera.',
    pista: 'Dos ruedas que se tocan giran al revés. ¿Y si pones otra en medio?',
    logro: 'Con tres ruedas, la primera y la última giran igual.',
    prueba: s => s.n === 3,
  },
  {
    texto: 'Con tres ruedas, cambia la del medio. ¿Cambia la velocidad de la última?',
    pista: 'Prueba tres tamaños distintos en la rueda del medio, sin tocar las otras.',
    logro: 'No cambia. La del medio solo cambia el sentido del giro.',
    prueba: s => s.medias >= 3,
  },
  {
    texto: 'Haz que la última dé 30 vueltas por minuto.',
    pista: 'La primera da 10. Busca una pareja en la que una tenga el triple de dientes.',
    logro: '24 entre 8 es 3: el triple de vueltas.',
    prueba: s => s.rpm === 30,
  },
];
