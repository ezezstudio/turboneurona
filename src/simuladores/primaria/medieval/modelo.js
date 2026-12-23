/* Tierra: 0 a 100. Cada cultivo la gasta o la recupera, y da sacos según lo buena que esté. */
export const CULTIVOS = [
  { id: 'trigo', nombre: 'Trigo', da: 60, tierra: -30, color: '#e5bd4b' },
  { id: 'cebada', nombre: 'Cebada y habas', da: 45, tierra: -15, color: '#8db255' },
  { id: 'barbecho', nombre: 'Descanso', da: 0, tierra: 45, color: '#a5744a' },
];
export const cultivo = id => CULTIVOS.find(c => c.id === id);
export const NOMBRES = ['Campo del río', 'Campo del bosque', 'Campo del molino'];
export const FAMILIAS = 10,
  COME = 4;
export function anada(campos, arado) {
  const cosecha = campos.map(c => Math.round(((cultivo(c.siembra).da * c.tierra) / 100) * (arado ? 1.25 : 1))),
    total = cosecha.reduce((a, b) => a + b, 0);
  const iglesia = Math.round(total * 0.1),
    senor = Math.round(total * 0.25),
    semilla = Math.round(total * 0.2);
  return {
    cosecha,
    total,
    iglesia,
    senor,
    semilla,
    queda: total - iglesia - senor - semilla,
    tierra: campos.map(c => Math.max(10, Math.min(100, c.tierra + cultivo(c.siembra).tierra))),
  };
}
export const inicio = () => NOMBRES.map((nombre, i) => ({ nombre, tierra: [100, 80, 60][i], siembra: 'trigo' }));
