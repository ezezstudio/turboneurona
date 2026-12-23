export const MISIONES = [
  {
    texto: 'Pon el Sol fuerte y consigue que tu gota roja se evapore.',
    pista: 'Mueve el mando del Sol. Si la gota no está en el mar, toca otra que sí esté.',
    alInstante: true,
    logro: 'El calor del Sol convierte el agua en vapor.',
    prueba: s => s.sol >= 70 && s.gota === 'sube',
  },
  {
    texto: 'Haz que tu gota caiga como nieve.',
    pista: 'Baja la temperatura de la montaña por debajo de 0 °C y pon viento para que la nube llegue.',
    alInstante: true,
    logro: 'Con menos de 0 °C, el agua cae congelada.',
    prueba: s => s.gota === 'nieva' || s.gota === 'nieve',
  },
  {
    texto: 'Ahora, que una gota de nieve acabe en el río.',
    pista: 'Sigue un copo que esté en la montaña y sube la temperatura.',
    alInstante: true,
    logro: 'Es el deshielo: por eso los ríos de montaña llevan más agua en primavera.',
    prueba: s => s.deshielo,
  },
  {
    texto: 'Haz que llueva sobre el mar.',
    pista: 'Quita el viento: las nubes se quedarán donde nacieron. Sigue a una gota de una de ellas.',
    alInstante: true,
    logro: 'Sin viento, el agua vuelve al mar sin pasar por la montaña.',
    prueba: s => s.gota === 'llueve' && s.x < 0.36,
  },
  {
    texto: 'Encuentra una gota que viaje bajo tierra.',
    pista: 'Toca una de las gotas que van por debajo del suelo. Si no hay, pon viento para que llueva en la montaña.',
    alInstante: true,
    logro: 'Es agua subterránea: de ella salen los pozos y las fuentes.',
    prueba: s => s.gota === 'tierra',
  },
  {
    texto: 'Para el ciclo del agua.',
    pista: '¿Quién pone en marcha todo? Bájalo a 0 y espera a que no quede agua en el aire.',
    alInstante: true,
    logro: 'Sin el Sol no hay evaporación, ni nubes, ni lluvia. Es el motor del ciclo.',
    prueba: s => s.sol === 0 && s.aire === 0,
  },
];
