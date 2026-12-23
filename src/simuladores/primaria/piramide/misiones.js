export const MISIONES = [
  {
    texto: 'Mira el «País joven». ¿Qué forma tiene?',
    pista: 'Elige «País joven».',
    logro: 'De triángulo: base ancha, con muchos niños, y punta estrecha, con pocos mayores.',
    prueba: s => s.pais === 'joven' && !s.anos,
  },
  {
    texto: 'Con el país joven, baja los hijos a 2 o menos y deja pasar 40 años.',
    pista: 'Mueve «Hijos por mujer» y pulsa «Pasar 5 años» ocho veces.',
    logro: 'La base se estrecha. Los niños de antes son ahora un escalón ancho que va subiendo.',
    prueba: s => s.pais === 'joven' && s.hijos <= 2 && s.anos >= 40,
  },
  {
    texto: 'Consigue que 1 de cada 3 personas tenga 65 años o más.',
    pista: 'Pocos hijos, vida larga y varios años.',
    logro: 'Es una población muy envejecida: hacen falta más médicos y cuidadores.',
    prueba: s => s.mayores >= 33,
  },
  {
    texto: 'Con el país envejecido, evita que la población baje en 30 años sin subir los hijos.',
    pista: 'Deja los hijos en 1,2 o menos y haz que llegue gente de fuera.',
    logro: 'La inmigración añade sobre todo personas en edad de trabajar.',
    prueba: s => s.pais === 'maduro' && s.anos >= 30 && s.hijos <= 1.2 && s.total >= s.inicio,
  },
  {
    texto: 'Busca una pirámide estable: que en 50 años la población cambie menos de un 10 %.',
    pista:
      'Para reemplazar a los padres hacen falta unos 2,1 hijos por mujer. Prueba con el país envejecido y sin migraciones.',
    logro: 'Nacen casi tantos como mueren, y la forma se vuelve recta.',
    prueba: s => s.anos >= 50 && Math.abs(s.total / s.inicio - 1) < 0.1,
  },
];
