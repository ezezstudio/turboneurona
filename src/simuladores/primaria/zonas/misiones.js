export const MISIONES = [
  {
    texto: 'Viaja hasta la selva.',
    pista: 'Crece junto al ecuador, donde llueve casi todos los días.',
    logro: 'En el ecuador hace calor y llueve todo el año.',
    prueba: s => s.b.id === 'selva',
  },
  {
    texto: 'Busca un desierto de los grandes, como el Sáhara.',
    pista: 'Está a unos 25° de latitud, al norte o al sur.',
    logro: 'Hay una franja de desiertos a cada lado del ecuador.',
    prueba: s => s.b.id === 'desierto',
  },
  {
    texto: 'Encuentra nieve sin moverte del ecuador.',
    pista: 'Quédate en la latitud 0 y sube la altitud.',
    logro: 'En el Kilimanjaro, casi en el ecuador, hay nieve arriba: cada 1.000 m hace unos 6 °C menos.',
    prueba: s => Math.abs(s.lat) <= 5 && s.b.id === 'nieve',
  },
  {
    texto: 'Llega a la taiga, el bosque de abetos más grande del mundo.',
    pista: 'Está en Canadá y Rusia, a unos 60° norte.',
    logro: 'La taiga cubre medio norte del planeta.',
    prueba: s => s.b.id === 'taiga' && s.lat > 0,
  },
  {
    texto: 'Ve a la latitud de España, en la zona templada.',
    pista: 'A unos 40° norte y sin subir montañas.',
    logro: 'Clima mediterráneo: veranos secos e inviernos suaves.',
    prueba: s => s.b.id === 'mediterraneo' && s.lat > 0,
  },
];
