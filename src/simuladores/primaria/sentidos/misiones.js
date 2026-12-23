export const MISIONES = [
  {
    texto: 'Ordena el camino de la luz hasta el cerebro.',
    pista: 'Empieza por lo que ocurre fuera del cuerpo.',
    logro: 'El ojo capta la luz, pero quien ve es el cerebro.',
    prueba: s => s.hechos.includes('vista'),
  },
  {
    texto: 'Haz que la pupila se cierre.',
    pista: 'En la vista, sube la luz de la habitación.',
    logro: 'Con mucha luz la pupila se hace pequeña para proteger la retina.',
    prueba: s => s.sentido === 'vista' && s.luz >= 85,
  },
  {
    texto: 'Ordena el camino del sonido.',
    pista: 'Cambia al oído. Todo empieza con una vibración.',
    logro: 'El sonido es una vibración que viaja por el aire.',
    prueba: s => s.hechos.includes('oido'),
  },
  {
    texto: 'Completa los cinco sentidos.',
    pista: 'Todos acaban en el mismo sitio.',
    logro: 'Los cinco siguen el mismo plan: órgano, nervio y cerebro.',
    prueba: s => s.hechos.length >= 5,
  },
];
