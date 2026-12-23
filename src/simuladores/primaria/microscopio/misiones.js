export const MISIONES = [
  {
    texto: 'Enfoca la muestra hasta que se vea nítida.',
    pista: 'Mueve el mando «Enfoque» despacio.',
    logro: 'Las muestras son tan finas que la luz las atraviesa.',
    prueba: s => s.nitido,
  },
  {
    texto: 'Amplía 400 veces y vuelve a enfocar.',
    pista: 'Elige ×400. Cada vez que cambias de aumento hay que enfocar de nuevo.',
    logro: 'Ahora se ve el interior de las células.',
    prueba: s => s.aumento === 400 && s.nitido,
  },
  {
    texto: 'Encuentra el núcleo de una célula y tócalo.',
    pista: 'Es la bola oscura.',
    logro: 'El núcleo guarda las instrucciones de la célula.',
    prueba: s => s.visto.includes('nucleo'),
  },
  {
    texto: 'Busca los cloroplastos, donde se hace la fotosíntesis.',
    pista: 'Solo los hay en la hoja. Son los puntos verdes. Tócalos a 400 aumentos.',
    logro: 'Los animales no tienen: por eso tenemos que comer.',
    prueba: s => s.visto.includes('cloroplasto'),
  },
  {
    texto: 'Acierta si las cuatro muestras son de animal o de planta.',
    pista: 'Las células de las plantas tienen una pared gruesa y forma de ladrillo.',
    logro: '¡Ya distingues una célula animal de una vegetal!',
    prueba: s => s.aciertos >= 4,
  },
];
