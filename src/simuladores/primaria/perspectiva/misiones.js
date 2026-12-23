export const MISIONES = [
  {
    texto: 'Lleva el punto de fuga al centro del dibujo.',
    pista: 'Arrastra el punto rojo o usa los mandos.',
    logro: 'Así parece que estás en medio de la calle, mirando al frente.',
    prueba: s => s.modo === 1 && Math.abs(s.x - 480) < 40 && Math.abs(s.y - 280) < 60,
  },
  {
    texto: 'Mira la calle como un pájaro: que se vean los tejados de los tres edificios.',
    pista: 'Sube el horizonte por encima de todos.',
    logro: 'La línea del horizonte está siempre a la altura de tus ojos. Al subirla, miras desde más alto.',
    prueba: s => s.modo === 1 && s.y < 185,
  },
  {
    texto: 'Ahora mírala como una hormiga.',
    pista: 'Baja el horizonte casi hasta el suelo.',
    logro: 'Todo parece más alto. En el cine se usa para que alguien parezca enorme.',
    prueba: s => s.modo === 1 && s.y > 420,
  },
  {
    texto: 'Haz que del edificio naranja solo se vea la cara de delante.',
    pista: 'Pon el punto de fuga dentro de su fachada.',
    logro: 'Si miras justo de frente, no ves los lados.',
    prueba: s => s.modo === 1 && s.x > 70 && s.x < 240 && s.y > 240 && s.y < 450,
  },
  {
    texto: 'Con dos puntos de fuga, sepáralos todo lo que puedas.',
    pista: 'Elige «Dos puntos» y arrastra uno a cada lado.',
    logro: 'Si están muy juntos, el dibujo se deforma. Separados, queda más natural.',
    prueba: s => s.modo === 2 && Math.abs(s.b - s.a) > 880,
  },
];
