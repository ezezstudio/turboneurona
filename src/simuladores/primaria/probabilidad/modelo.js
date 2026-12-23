const dado = () => 1 + Math.floor(Math.random() * 6);
/* Cada experimento: casillas posibles, su probabilidad en partes, y cómo se lanza (devuelve el índice) */
export const EXPERIMENTOS = {
  moneda: {
    nombre: 'Moneda',
    casillas: ['Cara', 'Cruz'],
    partes: [1, 1],
    lanza: () => {
      const i = Math.random() < 0.5 ? 0 : 1;
      return [i, [i]];
    },
  },
  dado: {
    nombre: 'Un dado',
    casillas: ['1', '2', '3', '4', '5', '6'],
    partes: [1, 1, 1, 1, 1, 1],
    lanza: () => {
      const a = dado();
      return [a - 1, [a]];
    },
  },
  dados: {
    nombre: 'Dos dados',
    casillas: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    partes: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1],
    lanza: () => {
      const a = dado(),
        b = dado();
      return [a + b - 2, [a, b]];
    },
  },
};
