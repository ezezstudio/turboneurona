export const MISIONES = [
  {
    texto: 'Lleva el rayo a la diana del nivel 1.',
    pista: 'Toca el espejo para girarlo.',
    logro: 'La luz rebota en el espejo. Eso es la reflexión.',
    prueba: s => s.ganados.includes(0),
  },
  {
    texto: 'Consigue los niveles 2 y 3.',
    pista: 'Sigue el rayo desde el principio y ve girando los espejos en orden.',
    logro: 'Con dos espejos se fabrica un periscopio, para ver por encima de un muro.',
    prueba: s => s.ganados.includes(1) && s.ganados.includes(2),
  },
  {
    texto: 'Haz que un rayo entre en el agua muy inclinado.',
    pista: 'Pasa a «Refracción» y sube el ángulo por encima de 60°.',
    logro: 'La luz se tuerce al cambiar de material. Por eso un lápiz en un vaso con agua parece roto.',
    prueba: s => s.modo === 'refraccion' && s.medio === 'agua' && s.angulo >= 60,
  },
  {
    texto: '¿Con qué ángulo no se tuerce el rayo?',
    pista: 'Prueba a entrar recto, sin inclinación.',
    logro: 'Si entra recto, sigue recto.',
    prueba: s => s.modo === 'refraccion' && s.angulo === 0,
  },
  {
    texto: 'Junta los rayos justo en la pantalla con una lente.',
    pista: 'En «Lentes», elige la convergente y cambia su grosor hasta que los rayos se crucen en la pantalla.',
    logro: 'Tu ojo hace lo mismo: el cristalino junta la luz en la retina.',
    prueba: s => s.modo === 'lentes' && s.enfocada,
  },
];
