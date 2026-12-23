export const MISIONES = [
  {
    texto: 'Diseña un animal que viva muy bien en el desierto.',
    pista: 'Lee por qué falla cada rasgo y cámbialo.',
    logro: 'Se parece a un fénec, el zorro del desierto.',
    prueba: s => s.lugar === 'desierto' && s.puntos >= 100,
  },
  {
    texto: 'Lleva ese mismo animal al Polo Norte. ¿Qué tal le va?',
    pista: 'Cambia de lugar sin tocar nada más.',
    logro: 'Fatal. Lo que ayuda en un sitio puede ser un problema en otro.',
    prueba: s => s.lugar === 'polo' && s.puntos <= 40,
  },
  {
    texto: 'Ahora diseña un animal perfecto para el Polo Norte.',
    pista: 'Tiene que guardar el calor y que no se le vea.',
    logro: 'Se parece a un oso polar o a un zorro ártico.',
    prueba: s => s.lugar === 'polo' && s.puntos >= 100,
  },
  {
    texto: 'Diseña un animal que nade como un pez, pero con grasa bajo la piel.',
    pista: 'Ve al mar. Necesita aletas y poca resistencia al agua.',
    logro: 'Eso es un delfín: un mamífero adaptado al mar.',
    prueba: s => s.lugar === 'mar' && s.puntos >= 100,
  },
  {
    texto: 'Completa la selva.',
    pista: 'La comida está en los árboles, y hay depredadores.',
    logro: '¡Has diseñado animales para los cuatro lugares!',
    prueba: s => s.lugar === 'selva' && s.puntos >= 100,
  },
];
