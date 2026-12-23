export const MISIONES = [
  {
    texto: 'Enciende una bombilla. Al circuito del principio le falta algo.',
    pista: 'Busca el hueco sin cable y complétalo. La electricidad necesita un camino cerrado.',
    logro: 'El circuito está cerrado: la corriente sale de la pila, pasa por la bombilla y vuelve.',
    prueba: s => s.encendidas >= 1,
  },
  {
    texto: 'Añade un interruptor y úsalo para apagar la bombilla.',
    pista: 'Cambia un cable por un interruptor. Tócalo con la mano para abrirlo.',
    logro: 'Abrir el interruptor corta el camino, y la corriente deja de pasar.',
    prueba: s => s.abiertos && s.encendidas === 0 && s.cerrando > 0,
  },
  {
    texto: 'Pon dos bombillas en serie: una detrás de otra, en el mismo camino.',
    pista: 'Con una sola pila. Si te atascas, carga el ejemplo «En serie».',
    logro: 'Lucen poco, porque se reparten la fuerza de la pila. Si quitas una, la otra se apaga.',
    prueba: s =>
      s.nPilas === 1 &&
      s.encendidas === 2 &&
      s.luces.every(v => v < 0.9) &&
      s.intensidad.every(i => Math.abs(i - s.pilas[0]) < 0.005),
  },
  {
    texto: 'Pon dos bombillas en paralelo: cada una en su propio camino.',
    pista: 'Con una sola pila. Los dos caminos se separan y se vuelven a juntar. Tienes un ejemplo.',
    logro: 'Lucen mucho las dos. Si quitas una, la otra sigue encendida: así están las lámparas de casa.',
    prueba: s => s.nPilas === 1 && s.encendidas === 2 && s.luces.every(v => v > 1.1),
  },
  {
    texto: 'Haz que una bombilla luzca más fuerte de lo normal.',
    pista: 'Pon dos pilas seguidas, con el + de una junto al − de la otra.',
    logro: 'Dos pilas en serie empujan el doble.',
    prueba: s => s.luces.some(v => v > 2),
  },
  {
    texto: 'Provoca un cortocircuito. Solo aquí, ¡nunca de verdad!',
    pista: 'Une los dos lados de la pila solo con cables, sin bombilla.',
    logro: 'Pasa muchísima corriente y todo se calienta. En la realidad puede quemar o provocar un incendio.',
    prueba: s => s.corto,
  },
];
