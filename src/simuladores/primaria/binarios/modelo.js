export const PESOS = [128, 64, 32, 16, 8, 4, 2, 1];
export const vale = b => b.reduce((a, v, i) => a + (v ? PESOS[i] : 0), 0);
export const bits = n => PESOS.map(p => (n & p ? 1 : 0));
export const CORAZON = [0, 102, 255, 255, 255, 126, 60, 24];
