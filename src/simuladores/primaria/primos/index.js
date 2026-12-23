import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Múltiplos, divisores y primos',
  curso: '5.º y 6.º',
  pagina: () => import('./Primos.vue'),
  texto: 'Forma rectángulos con un número y tacha múltiplos en la criba.',
  dibujo: lamina('#f3effb', d => {
    const primo = n => n > 1 && ![2, 3, 5].some(k => n % k === 0 && n !== k);
    for (let n = 1; n <= 40; n++) {
      const x = 12 + ((n - 1) % 10) * 13.8,
        y = 10 + Math.floor((n - 1) / 10) * 18;
      d.caja(x, y, 12, 15.5, primo(n) ? '#6d28d9' : '#fff', { r: 2, trazo: '#c4b5e8', g: 0.7 });
      d.texto(n, x + 6, y + 8.2, 7, primo(n) ? '#fff' : '#a59bbd');
    }
  }),
};
