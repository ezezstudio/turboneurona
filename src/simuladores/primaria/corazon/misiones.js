export const MISIONES = [
  {
    texto: 'Haz que el corazón pase de 150 latidos por minuto.',
    pista: 'Ponlo a correr y espera un poco.',
    alInstante: true,
    logro: 'Al correr, el corazón late el doble de rápido que sentado.',
    prueba: s => s.pulso > 150,
  },
  {
    texto: 'Después de correr, haz que se recupere hasta bajar de 95 latidos.',
    pista: 'Cuando el pulso esté alto, elige «Estar sentado» y espera.',
    alInstante: true,
    logro: 'No baja de golpe: el cuerpo tarda un rato en recuperarse.',
    prueba: s => s.corrio && s.pulso < 95,
  },
  {
    texto: '¿Cuándo late más despacio? Consigue menos de 70 latidos.',
    pista: 'Piensa en cuándo descansa más tu cuerpo.',
    alInstante: true,
    logro: 'Al dormir, el corazón descansa, pero nunca se para.',
    prueba: s => s.pulso < 70,
  },
  {
    texto: 'Haz que respire unas 28 veces por minuto.',
    pista: 'Ni sentado ni corriendo.',
    alInstante: true,
    logro: 'Pulso y respiración suben a la vez: los dos llevan oxígeno a los músculos.',
    prueba: s => s.act === 'andar' && Math.abs(s.aire - 28) < 1,
  },
  {
    texto: 'Ahora te toca a ti: mide tu propio pulso.',
    pista: 'Abajo, en «Mide tu pulso», pulsa empezar y cuenta tus latidos.',
    alInstante: true,
    logro: 'Prueba a medirlo otra vez después de dar saltos.',
    prueba: s => s.medido > 0,
  },
];
