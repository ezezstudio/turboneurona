export const MISIONES = [
  {
    texto: 'Haz un sonido grave, de menos de 100 hercios.',
    pista: 'Baja el tono hacia la izquierda.',
    logro: 'Pocas vibraciones por segundo: la onda es ancha y el sonido, grave.',
    prueba: s => s.f < 100 && s.f >= 20,
  },
  {
    texto: 'Haz un sonido agudo, de más de 2.000 hercios.',
    pista: 'Sube el tono.',
    logro: 'Muchas vibraciones por segundo: las ondas van muy juntas.',
    prueba: s => s.f > 2000 && s.f <= 20000,
  },
  {
    texto: 'Haz la onda lo más alta posible sin cambiar su ancho.',
    pista: 'Toca solo el volumen.',
    logro: 'La altura de la onda es el volumen. El tono no ha cambiado.',
    prueba: s => s.volumen === 100,
  },
  {
    texto: 'Encuentra un sonido que oiga un perro y tú no.',
    pista: 'Mira quién lo oye y sube el tono por encima de 20.000 hercios.',
    logro: 'Es un ultrasonido. Los silbatos para perros funcionan así.',
    prueba: s => s.f > 20000 && s.f <= 45000,
  },
  {
    texto: 'Encuentra un sonido que oiga un elefante y tú no.',
    pista: 'Ahora, más grave de lo que puedes oír.',
    logro: 'Es un infrasonido. Los elefantes se llaman así a kilómetros de distancia.',
    prueba: s => s.f < 20 && s.f >= 16,
  },
];
