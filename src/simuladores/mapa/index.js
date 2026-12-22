import { lamina } from '../../motor/dibujo.js';
import mapas from '../../datos/mapas.json';
import pagina from './Mapa.vue';

export default { titulo: 'Mapa de España y Europa', curso: '4.º a 6.º', pagina,
  texto: 'Encuentra comunidades, provincias, ríos, montañas y países.',
  dibujo: lamina('#cfe4f3', d => { d.ctx.save(); d.ctx.translate(-14, 2); d.ctx.scale(.142, .142); mapas.comunidades.forEach((c, i) => { const p = new Path2D(c.d); d.ctx.fillStyle = ['#f6d58a', '#a9d18e', '#f4b6a6', '#c9b8e8'][i % 4]; d.ctx.fill(p); d.ctx.strokeStyle = '#475569'; d.ctx.lineWidth = 4; d.ctx.stroke(p); }); d.ctx.restore(); }), };
