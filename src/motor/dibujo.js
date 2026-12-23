/* Imágenes de la portada: se dibujan en una hoja de 160 × 90 que llena el hueco. */
import { FUENTE } from './lienzo.js';

export const lamina = (color, dibuja) => (ctx, w, h) => {
  ctx.save();
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  const k = Math.max(w / 160, h / 90);
  ctx.translate((w - 160 * k) / 2, (h - 90 * k) / 2);
  ctx.scale(k, k);
  ctx.lineJoin = ctx.lineCap = 'round';
  const acaba = (relleno, trazo, g) => {
    if (relleno) {
      ctx.fillStyle = relleno;
      ctx.fill();
    }
    if (trazo) {
      ctx.strokeStyle = trazo;
      ctx.lineWidth = g;
      ctx.stroke();
    }
  };
  dibuja({
    ctx,
    caja(x, y, a, b, relleno, { trazo, g = 1.5, r = 0 } = {}) {
      ctx.beginPath();
      ctx.roundRect(x, y, a, b, r);
      acaba(relleno, trazo, g);
    },
    circulo(x, y, r, relleno, { trazo, g = 1.5 } = {}) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      acaba(relleno, trazo, g);
    },
    segmento(x1, y1, x2, y2, trazo, g = 1.5) {
      this.linea(
        [
          [x1, y1],
          [x2, y2],
        ],
        trazo,
        g,
      );
    },
    linea(puntos, trazo, g = 1.5, relleno) {
      ctx.beginPath();
      puntos.forEach(([x, y]) => ctx.lineTo(x, y));
      acaba(relleno, trazo, g);
    },
    figura(puntos, relleno, trazo, g = 1.5) {
      ctx.beginPath();
      puntos.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.closePath();
      acaba(relleno, trazo, g);
    },
    traza(d, relleno, trazo, g = 1.5) {
      const p = new Path2D(d);
      if (relleno) {
        ctx.fillStyle = relleno;
        ctx.fill(p);
      }
      if (trazo) {
        ctx.strokeStyle = trazo;
        ctx.lineWidth = g;
        ctx.stroke(p);
      }
    },
    texto(t, x, y, tam = 14, color = '#1e293b', alinea = 'center') {
      ctx.font = `700 ${tam}px ${FUENTE}`;
      ctx.textAlign = alinea;
      ctx.textBaseline = 'middle';
      ctx.fillStyle = color;
      ctx.fillText(t, x, y);
    },
  });
  ctx.restore();
};

/* Portada con palabras grandes, para las actividades en que lo importante es el texto.
   lineas = ['texto', …] o [['texto', color], …]; una raya de color las acompaña a la izquierda. */
export const cartel = (fondo, lineas, color = '#0369a1') =>
  lamina(fondo, d => {
    const l = lineas.map(t => [t].flat()),
      alto = Math.min(22, 66 / l.length),
      y = 45 - ((l.length - 1) * alto) / 2;
    d.caja(14, y - alto / 2, 4, alto * l.length, color, { r: 2 });
    l.forEach(([t, c = '#1e293b'], i) => {
      const tam = Math.min(alto * 0.78, 205 / t.length);
      d.texto(t, 25, y + i * alto, tam, c, 'left');
    });
  });
