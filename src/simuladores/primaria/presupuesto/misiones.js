export const MISIONES = [
  {
    texto: 'Cuadra las cuentas: no gastes más de lo que entra.',
    pista: 'Baja alguna partida hasta que lo que queda no sea negativo.',
    logro: 'Un ayuntamiento, como una familia, no puede gastar siempre más de lo que tiene.',
    prueba: s => s.queda >= 0,
  },
  {
    texto: 'Con impuestos medios, que ningún servicio quede muy mal.',
    pista: 'No hay dinero para que todo esté perfecto. Reparte para que ninguno baje de la mitad de su barra.',
    logro: 'Decidir un presupuesto es elegir qué es más importante.',
    prueba: s => s.queda >= 0 && s.imp === 'medios' && s.peor >= 0.6,
  },
  {
    texto: 'Que los ocho servicios funcionen bien.',
    pista: 'Todo junto cuesta 120. ¿De dónde sale más dinero?',
    logro: 'Se puede, pero con impuestos altos. Los servicios públicos se pagan entre todos.',
    prueba: s => s.queda >= 0 && s.peor >= 1,
  },
  {
    texto: 'Hay una tormenta: supérala sin deber dinero.',
    pista: 'Pulsa «Llega una tormenta». Reparar cuesta 15 monedas: habrá que quitarlas de algún sitio.',
    logro: 'Por eso conviene guardar un poco para los imprevistos.',
    prueba: s => s.tormenta && s.queda >= 0,
  },
  {
    texto: 'Consigue que la gente esté contenta al 85 % sin deber dinero.',
    pista: 'Vuelve a un año sin tormenta. Los servicios descuidados enfadan más que los impuestos.',
    logro: 'Has encontrado un buen equilibrio.',
    prueba: s => s.queda >= 0 && s.animo >= 85,
  },
];
