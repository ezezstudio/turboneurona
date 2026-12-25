export const MISIONES = [
  {
    texto: 'Lee el cuento de la llave hasta llegar a un final.',
    pista: 'Elige siempre una opción.',
    logro: 'Has recorrido un camino. Hay más.',
    prueba: s => s.finales >= 1,
  },
  {
    texto: 'Descubre los dos finales.',
    pista: 'Vuelve al principio y elige otras cosas.',
    logro: 'La misma historia, dos finales distintos.',
    prueba: s => s.finales >= 2,
  },
  {
    texto: 'Pasa a «Escribir» y añade otra opción a una página.',
    pista: 'Elige una página en el mapa, escribe la opción y di a qué página lleva.',
    logro: 'Has abierto un camino nuevo.',
    prueba: s => s.escribe && s.opciones > 5,
  },
  {
    texto: 'Escribe un cuento tuyo con cuatro páginas o más.',
    pista: 'Pulsa «Cuento nuevo». Al añadir una opción puedes crear la página a la que lleva.',
    logro: 'Ya tienes una historia con caminos.',
    prueba: s => s.propio && s.escritas >= 4,
  },
  {
    texto: 'Haz que tu cuento tenga al menos dos finales y ninguna página suelta.',
    pista: 'Un final es una página sin opciones. A todas se tiene que poder llegar.',
    logro: '¡Listo para que lo lea alguien! Enséñale la pantalla y que elija.',
    prueba: s => s.propio && s.acaban >= 2 && !s.sueltas && s.escritas >= 4,
  },
];
