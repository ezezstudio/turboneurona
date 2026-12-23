export const mcd = (a, b) => (b ? mcd(b, a % b) : a);
export const mcm = (a, b) => (a * b) / mcd(a, b);
export const simple = ({ n, d }) => {
  const k = mcd(n, d) || 1;
  return { n: n / k, d: d / k };
};
export const iguales = (a, b) => a.n * b.d === b.n * a.d;
export function suma(a, b) {
  const d = mcm(a.d, b.d);
  return {
    a: { n: (a.n * d) / a.d, d },
    b: { n: (b.n * d) / b.d, d },
    total: { n: (a.n * d) / a.d + (b.n * d) / b.d, d },
  };
}
const NOMBRES = {
  2: ['medio', 'medios'],
  3: ['tercio', 'tercios'],
  4: ['cuarto', 'cuartos'],
  5: ['quinto', 'quintos'],
  6: ['sexto', 'sextos'],
  7: ['séptimo', 'séptimos'],
  8: ['octavo', 'octavos'],
  9: ['noveno', 'novenos'],
  10: ['décimo', 'décimos'],
  11: ['onceavo', 'onceavos'],
  12: ['doceavo', 'doceavos'],
};
const NUMEROS = [
  'cero',
  'un',
  'dos',
  'tres',
  'cuatro',
  'cinco',
  'seis',
  'siete',
  'ocho',
  'nueve',
  'diez',
  'once',
  'doce',
];
export const enPalabras = ({ n, d }) =>
  d === 1 ? (n ? 'una entera' : 'nada') : `${NUMEROS[n]} ${NOMBRES[d][n === 1 ? 0 : 1]}`;
