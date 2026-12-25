export const MISIONES = [
  {
    texto: 'Lee el termómetro y apunta la temperatura.',
    pista: 'Mira a qué número llega la parte roja. Cada raya pequeña es un grado.',
    logro: 'La temperatura se mide en grados centígrados.',
    prueba: s => s.bien.temp,
  },
  {
    texto: 'Lee el pluviómetro: ¿cuánto ha llovido?',
    pista: 'Cada raya pequeña son 2 mm.',
    logro: 'Un milímetro es un litro de agua en cada metro cuadrado.',
    prueba: s => s.bien.lluvia,
  },
  {
    texto: 'Di de dónde viene el viento.',
    pista: 'La flecha de la veleta señala el lugar desde el que sopla.',
    logro: 'El viento se nombra por el sitio del que viene: el viento del norte viene del norte.',
    prueba: s => s.bien.viento,
  },
  {
    texto: 'Acierta un pronóstico para mañana.',
    pista: 'Si el barómetro baja, viene mal tiempo. Si sube, mejora.',
    logro: 'Los meteorólogos hacen lo mismo, con miles de estaciones y máquinas muy potentes.',
    prueba: s => s.aciertos >= 1,
  },
  {
    texto: 'Completa el parte de tres días distintos, con sus pronósticos.',
    pista: 'Pulsa «Otro día» cuando acabes.',
    logro: '¡Ya tienes tu propio registro del tiempo!',
    prueba: s => s.partes >= 3,
  },
];
