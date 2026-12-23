export const MISIONES = [
  {
    texto: 'Llena la mitad del plato con verdura.',
    pista: 'Pon cuatro raciones: dos de ellas, de verdura.',
    logro: 'La verdura y la fruta deben ser la mitad de lo que comes.',
    prueba: s => s.n >= 4 && s.p.verdura >= 45 && s.p.verdura <= 60,
  },
  {
    texto: 'Prepara un menú completo sin ningún aviso.',
    pista: 'Dos raciones de verdura, una de cereal, una de proteína, y piensa en la bebida.',
    logro: 'Un menú equilibrado y sin complicaciones.',
    prueba: s => s.bien,
  },
  {
    texto: 'Haz un menú equilibrado sin carne ni pescado.',
    pista: 'Las legumbres y los huevos también tienen proteínas.',
    logro: 'Las lentejas con arroz son un clásico muy completo.',
    prueba: s => s.bien && !s.plato.some(c => ['pollo', 'pescado', 'salchicha'].includes(c)),
  },
  {
    texto: 'Crea tres menús equilibrados distintos.',
    pista: 'Cuando uno esté bien, pulsa «Guardar el menú».',
    logro: '¡Ya tienes ideas para media semana!',
    prueba: s => s.menus >= 3,
  },
];
