/* Lo que comparten la página de los talleres y sus pruebas, sin nada de Vue. */
const CAJAS = ['#0369a1', '#d97706', '#15803d', '#7c3aed', '#be185d', '#0f766e'];
export function baraja(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/* Baraja de forma que no salga ya en orden */
export function desordena(lista) {
  let a = baraja(lista);
  if (lista.length > 1 && a.every((x, i) => x === lista[i])) a = [...a.slice(1), a[0]];
  return a;
}
export const paraClasificar = reto => ({
  cajas: reto.cajas.map(([id, nombre, texto], i) => ({ id, nombre, texto, color: CAJAS[i] })),
  cosas: baraja(reto.cosas.map(([nombre, caja, porque, pista], id) => ({ id: `c${id}`, nombre, caja, porque, pista }))),
});
/* Una misión por actividad y otra más, para quien termina alguna sin fallos */
export const misiones = taller => [
  ...taller.retos.map((r, i) => ({
    texto: r.mision[0],
    pista: r.mision[1],
    logro: r.mision[2],
    prueba: s => s.hechos.includes(i),
  })),
  {
    texto: 'Termina una actividad sin ningún fallo.',
    pista: 'Mira los datos que acompañan a la actividad antes de contestar.',
    logro: 'Has mirado antes de tocar, y se nota.',
    prueba: s => s.limpios.length > 0,
  },
];
