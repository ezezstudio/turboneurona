const llega =
  (n, max = 99) =>
  s =>
    s.mapa === n && s.llega && s.ordenes <= max;
export const MISIONES = [
  {
    texto: 'Mapa 1: lleva el robot hasta la bandera.',
    pista: 'Cuenta las casillas que tiene que avanzar.',
    logro: 'Un programa es una lista de órdenes que se cumplen en orden.',
    prueba: llega(1),
  },
  {
    texto: 'Mapa 2: dobla la esquina.',
    pista: 'El robot gira sin moverse del sitio. Después de girar, tiene que avanzar.',
    logro: 'Girar y avanzar son órdenes distintas.',
    prueba: llega(2),
  },
  {
    texto: 'Mapa 3: llega con solo 2 órdenes.',
    pista: 'Usa «Repite» y mete «Avanza» dentro. Elige cuántas veces.',
    logro: 'Eso es un bucle: ahorra escribir lo mismo muchas veces.',
    prueba: llega(3, 2),
  },
  {
    texto: 'Mapa 4: baja la escalera con 5 órdenes o menos.',
    pista: 'Cada escalón es igual: avanza, gira, avanza y gira al otro lado.',
    logro: 'Has encontrado el patrón que se repite.',
    prueba: llega(4, 5),
  },
  {
    texto: 'Mapa 5: sal del caracol con 3 órdenes.',
    pista: 'Repite hasta la meta. Dentro van «Si hay muro delante…» y «Avanza».',
    logro: 'El robot decide solo: eso es una condición. Así funcionan muchos robots de verdad.',
    prueba: llega(5, 3),
  },
];
