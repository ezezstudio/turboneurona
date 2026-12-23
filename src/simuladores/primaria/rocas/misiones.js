export const MISIONES = [
  {
    texto: 'Elige una muestra y hazle tres pruebas distintas.',
    pista: 'Rayar con la uña, echar vinagre, acercar un imán…',
    logro: 'Los geólogos no se fijan solo en el color: hacen pruebas.',
    prueba: s => s.pruebas.length >= 3,
  },
  {
    texto: 'Encuentra un mineral tan blando que se raya con la uña.',
    pista: 'Prueba la uña con varias muestras.',
    logro: 'El talco y el yeso se rayan con la uña.',
    prueba: s => s.pruebas.includes('una') && s.m.dureza <= 2,
  },
  {
    texto: 'Encuentra una muestra que haga burbujas con el vinagre.',
    pista: 'Pruébalo con las que tienen color claro.',
    logro: 'La caliza y la calcita hacen burbujas: así se reconocen.',
    prueba: s => s.pruebas.includes('acido') && s.m.acido,
  },
  {
    texto: 'Busca la que atrae al imán.',
    pista: 'Es oscura y brilla como el metal.',
    logro: 'Es la magnetita, un imán natural.',
    prueba: s => s.pruebas.includes('iman') && s.m.iman,
  },
  {
    texto: 'Pon nombre a cinco muestras.',
    pista: 'Haz las pruebas y compara con la tabla de la primera pestaña.',
    logro: '¡Ya puedes trabajar en un museo de minerales!',
    prueba: s => s.nombradas >= 5,
  },
];
