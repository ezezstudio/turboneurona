export const MISIONES = [
  {
    texto: 'Derrite todo el hielo.',
    pista: 'Pulsa «Calentar» y espera a que se deshaga.',
    logro: 'Ha pasado de sólido a líquido: eso es la fusión.',
    prueba: s => s.id === 'agua' && s.k >= 2,
    alInstante: true,
  },
  {
    texto: 'Convierte toda el agua en vapor.',
    pista: 'Sigue calentando. A 100 °C empieza a hervir.',
    logro: 'De líquido a gas: es la vaporización. Las partículas se han separado.',
    prueba: s => s.id === 'agua' && s.k === 4,
    alInstante: true,
  },
  {
    texto: 'Vuelve a tener hielo.',
    pista: 'Pulsa «Enfriar» y ten paciencia.',
    logro: 'El vapor se ha condensado y el agua se ha solidificado. El camino es de ida y vuelta.',
    prueba: s => s.id === 'agua' && s.k === 0 && s.fue,
    alInstante: true,
  },
  {
    texto: 'Para el fuego cuando haya hielo y agua a la vez. ¿Qué marca el termómetro?',
    pista: 'Calienta y pulsa «Parar» mientras se está derritiendo.',
    logro: 'Marca 0 °C. Mientras cambia de estado, la temperatura no sube.',
    prueba: s => s.id === 'agua' && s.k === 1 && s.modo === 'para',
  },
  {
    texto: 'Consigue hierro líquido.',
    pista: 'Elige hierro y caliéntalo mucho.',
    logro: 'Se funde a 1.538 °C. Así se hacen piezas con moldes.',
    prueba: s => s.id === 'hierro' && s.k === 2,
    alInstante: true,
  },
];
