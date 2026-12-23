export const MISIONES = [
  {
    texto: 'Baja hasta el agujero más profundo que ha hecho nunca una persona.',
    pista: 'Usa los botones de paradas. Está en Rusia y mide 12 km.',
    logro: 'Doce kilómetros parece mucho, pero no llega ni a la mitad de la corteza.',
    prueba: s => s.km === 12,
  },
  {
    texto: 'Entra en el manto.',
    pista: 'Empieza a unos 35 km de profundidad.',
    logro: 'El manto es la capa más gruesa. Es roca sólida, pero tan caliente que se mueve muy despacio.',
    prueba: s => s.capa === 'manto',
  },
  {
    texto: 'Busca la única capa que es completamente líquida.',
    pista: 'Está hecha de hierro y níquel fundidos.',
    logro: 'El movimiento del núcleo externo crea el campo magnético que mueve las brújulas.',
    prueba: s => s.capa === 'externo',
  },
  {
    texto: 'Llega justo al centro de la Tierra.',
    pista: 'Está a 6.371 km.',
    logro: 'Allí hace más de 5.000 °C, pero la presión es tan grande que el hierro está sólido.',
    prueba: s => s.km === 6371,
  },
  {
    texto:
      'Encuentra una profundidad en la que haya unos 1.300 °C, la temperatura a la que muchas rocas empiezan a fundirse.',
    pista: 'Está en la parte alta del manto, a unos 100 km.',
    logro: 'De esa zona sale buena parte del magma de los volcanes.',
    prueba: s => s.temp >= 1250 && s.temp <= 1350,
  },
];
