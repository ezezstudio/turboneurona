export const MISIONES = [
  {
    texto: 'Haz un rectángulo de 24 cuadrados de área.',
    pista: 'Busca dos números que multiplicados den 24.',
    logro: 'El área del rectángulo es base por altura.',
    prueba: s => s.modo === 'rectangulo' && s.area === 24,
  },
  {
    texto: 'Ahora otro de área 24, pero con el perímetro más pequeño posible.',
    pista: 'Prueba todas las parejas: 12 y 2, 8 y 3… Cuanto más se parece a un cuadrado, menos perímetro.',
    logro: 'La misma área puede tener perímetros distintos.',
    prueba: s => s.modo === 'rectangulo' && s.area === 24 && s.perimetro === 20,
  },
  {
    texto: 'Con un perímetro de 20 cm, consigue el rectángulo con más área.',
    pista: 'Base más altura tienen que sumar 10.',
    logro: 'El cuadrado de 5 por 5 es el que más área encierra.',
    prueba: s => s.modo === 'rectangulo' && s.perimetro === 20 && s.area === 25,
  },
  {
    texto: 'En «Figura libre», haz una figura de 5 cuadrados con 12 cm de perímetro.',
    pista: 'Ponlos en fila, o en cruz.',
    logro: 'En fila o en cruz, el perímetro es el mismo.',
    prueba: s => s.modo === 'libre' && s.area === 5 && s.perimetro === 12,
  },
  {
    texto: 'Haz una figura con 8 cuadrados que tenga el mismo perímetro que un cuadrado de 3 por 3.',
    pista: 'Dibuja el cuadrado de 9 y quítale una esquina.',
    logro: 'Al quitar una esquina, el área baja y el perímetro no cambia: sigue siendo 12.',
    prueba: s => s.modo === 'libre' && s.area === 8 && s.perimetro === 12,
  },
  {
    texto: 'En «Triángulo», lleva la punta de arriba más allá de la base. ¿Cambia el área?',
    pista: 'Arrastra la punta hacia un lado hasta que se salga.',
    logro: 'El área no cambia, porque la base y la altura son las mismas. El perímetro sí.',
    prueba: s => s.modo === 'triangulo' && (s.punta < 0 || s.punta > s.base),
  },
];
