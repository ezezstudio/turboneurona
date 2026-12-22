import { lamina } from '../../motor/dibujo.js';
import pagina from './Piramide.vue';

export default { titulo: 'Pirámide de población', curso: '6.º', pagina,
  texto: 'Cambia nacimientos, esperanza de vida y migraciones, y mira la forma.',
  dibujo: lamina('#f8fafc', d => { [30, 34, 42, 52, 58, 50, 42, 36].forEach((w, i) => { const y = 80 - i * 9.4; const k = [.55, .62, .74, .9, 1, .82, .56, .3][i]; d.caja(78 - 58 * k, y - 8, 58 * k, 8, '#2a78d6'); d.caja(82, y - 8, 58 * k, 8, '#eb6834'); }); }), };
