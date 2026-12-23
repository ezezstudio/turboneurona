/* mu: cuánto agarra cada suelo */
export const SUELOS = [
  { id: 'hielo', nombre: 'Hielo', mu: 0.04, color: '#cfe9f7', raya: '#8fc3de' },
  { id: 'madera', nombre: 'Madera', mu: 0.3, color: '#c99a62', raya: '#94683a' },
  { id: 'arena', nombre: 'Arena', mu: 0.6, color: '#e2c88f', raya: '#b8975a' },
];
export const agarre = (suelo, masa) => Math.round(suelo.mu * masa * 9.8);
/* Un instante de movimiento: { v, roza }. El rozamiento frena, pero nunca empuja. */
export function avanza(v, fuerza, max, masa, dt) {
  if (v < 0.001 && fuerza <= max) return { v: 0, roza: fuerza };
  return { v: Math.max(0, v + ((fuerza - max) / masa) * dt), roza: max };
}
