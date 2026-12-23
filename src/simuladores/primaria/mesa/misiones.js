export const MISIONES = [
  {
    texto: 'Ordena el camino del pan.',
    pista: 'Empieza por lo que ocurre en el campo.',
    logro: 'Detrás de una barra de pan hay cinco trabajos distintos.',
    prueba: s => s.hechos.includes('pan'),
  },
  {
    texto: 'Ordena el camino del yogur sin equivocarte.',
    pista: 'La leche se estropea pronto: tiene que ir en frío. Si fallas, pulsa «Empezar de nuevo».',
    logro: 'A no dejar que se caliente se le llama cadena de frío.',
    prueba: s => s.perfectos.includes('leche'),
  },
  {
    texto: 'Completa un alimento que salga del mar.',
    pista: 'Mira las opciones de arriba.',
    logro: 'La pesca también es del sector primario.',
    prueba: s => s.hechos.includes('sardinas'),
  },
  {
    texto: 'Acierta el sector de seis trabajos seguidos.',
    pista: 'Primario: lo saca de la naturaleza. Secundario: lo transforma. Terciario: transporta o vende.',
    logro: 'En España, la mayoría de la gente trabaja en el sector terciario.',
    prueba: s => s.racha >= 6,
  },
  {
    texto: 'Completa los cuatro alimentos.',
    pista: 'Fíjate en cuánto sube el precio en cada paso.',
    logro: 'Lo que cobra el agricultor o el pescador es solo una parte de lo que pagas en la tienda.',
    prueba: s => s.hechos.length === 4,
  },
];
