/* Gráfica con ejes, curvas y puntos, para los laboratorios. Se importa desde trazos.js, como todo lo demás. */
import { numero } from './lienzo.js';
import { AZUL, GRIS, ROJO, TINTA, circ, linea, poli, rect, rotulo, segmento, texto } from './trazos.js';

const MALLA = '#e2e8f0';

/* Número de un eje: con coma decimal, y en potencias de diez si es enorme o diminuto */
function cifra(valor, paso) {
  if (paso >= 100) return numero(valor);
  const extremo = Math.abs(valor) >= 1e5 || (valor && Math.abs(valor) < 0.001);
  const escrito = extremo
    ? valor.toExponential(0).replace('e+', '·10^').replace('e', '·10^')
    : String(+valor.toFixed(3));
  return escrito.replace('.', ',').replace('-', '−');
}

/* Los múltiplos de `paso` entre dos valores */
function marcas(minimo, maximo, paso) {
  const lista = [];
  for (let v = Math.ceil(minimo / paso - 1e-9) * paso; v <= maximo + paso * 1e-6; v += paso)
    lista.push(Math.abs(v) < paso * 1e-6 ? 0 : v);
  return lista;
}

/**
 * grafica({ ejeX, ejeY, curvas, puntos… })
 *
 *   x, y, w, h   dónde va y cuánto mide el recuadro
 *   ejeX, ejeY   [mínimo, máximo, paso, nombre]
 *   curvas       [{ f: x => y, color, guion, g }] o, con datos medidos, [{ pts: [[x, y], …], color }]
 *   puntos       [[x, y, color, rótulo], …]
 *   sombra       [f, desde, hasta, color, base]: rellena entre la curva y la base, que es 0 si no se dice
 *   malla        false para quitar la cuadrícula
 *   sinNumeros   true para no escribir los números de los ejes
 *
 * Se puede sumar a otros trazos. Además tiene X(x) e Y(y), que pasan de valores a píxeles para dibujar encima:
 *   const g = grafica({ … });
 *   return g + circ(g.X(3), g.Y(10), 8, ROJO);
 */
export function grafica({
  x = 80,
  y = 30,
  w = 820,
  h = 380,
  ejeX,
  ejeY,
  curvas = [],
  puntos = [],
  sombra,
  malla = true,
  sinNumeros,
}) {
  const [minX, maxX, pasoX, nombreX] = ejeX;
  const [minY, maxY, pasoY, nombreY] = ejeY;
  const X = valor => x + ((valor - minX) / (maxX - minX)) * w;
  const Y = valor => y + h - ((valor - minY) / (maxY - minY)) * h;
  const margen = (maxY - minY) * 0.001;
  const cabe = valor => valor >= minY - margen && valor <= maxY + margen;
  const recorta = valor => Math.max(minY, Math.min(maxY, valor));
  /* Los ejes pasan por el cero, si se ve; si no, por el borde */
  const ejeVertical = minX <= 0 && maxX >= 0 ? X(0) : x;
  const ejeHorizontal = minY <= 0 && maxY >= 0 ? Y(0) : y + h;

  /* Una curva se parte en trozos cuando se sale del recuadro, y cada trozo se corta justo en el borde */
  function trozos(f) {
    const partes = [[]];
    const pasos = 240;
    const salto = (maxX - minX) / pasos;
    for (let i = 0; i <= pasos; i++) {
      const u = minX + ((maxX - minX) * i) / pasos;
      const v = f(u);
      const actual = partes.at(-1);
      if (Number.isFinite(v) && cabe(v)) {
        actual.push([X(u), Y(v)]);
        continue;
      }
      const antes = f(u - salto);
      if (Number.isFinite(v) && actual.length && cabe(antes)) {
        const borde = v > maxY ? maxY : minY;
        const parte = (borde - antes) / (v - antes);
        actual.push([X(u - salto * (1 - parte)), Y(borde)]);
      }
      if (actual.length) partes.push([]);
    }
    return partes;
  }

  function dibujaMalla() {
    const verticales = marcas(minX, maxX, pasoX).map(v => segmento(X(v), y, X(v), y + h, MALLA, 1.5));
    const horizontales = marcas(minY, maxY, pasoY).map(v => segmento(x, Y(v), x + w, Y(v), MALLA, 1.5));
    return [...verticales, ...horizontales].join('');
  }

  function dibujaSombra([f, desde, hasta, color, base = 0]) {
    if (hasta <= desde) return '';
    const suelo = Y(recorta(base));
    const borde = Array.from({ length: 101 }, (_, i) => {
      const u = desde + ((hasta - desde) * i) / 100;
      return [X(u), Y(recorta(f(u)))];
    });
    return poli([[X(desde), suelo], ...borde, [X(hasta), suelo]], color, { op: 0.3 });
  }

  function dibujaNumeros() {
    /* El cero solo se escribe si los ejes no lo pisan */
    const deX = marcas(minX, maxX, pasoX).map(v =>
      v === 0 && ejeVertical !== x ? '' : texto(cifra(v, pasoX), X(v), Math.min(ejeHorizontal, y + h) + 22, 17, GRIS),
    );
    const deY = marcas(minY, maxY, pasoY).map(v =>
      v === 0 && ejeHorizontal !== y + h ? '' : texto(cifra(v, pasoY), ejeVertical - 9, Y(v) + 6, 17, GRIS, 'end'),
    );
    return [...deX, ...deY].join('');
  }

  function dibujaCurva({ f, pts, color = AZUL, g = 5, guion }) {
    const partes = f ? trozos(f) : [pts.filter(([, v]) => cabe(v)).map(([u, v]) => [X(u), Y(v)])];
    return partes
      .filter(parte => parte.length > 1)
      .map(parte => linea(parte, color, g, { guion }))
      .join('');
  }

  function dibujaPunto([u, v, color = ROJO, nombre = '']) {
    if (!cabe(v) || u < minX || u > maxX) return '';
    const derecha = u > (minX + maxX) / 2;
    const marca = circ(X(u), Y(v), 9, color, { trazo: '#fff', g: 2.5 });
    if (!nombre) return marca;
    return marca + rotulo(nombre, X(u) + (derecha ? -14 : 14), Y(v) - 14, 18, color, derecha ? 'end' : 'start');
  }

  /* El nombre del eje vertical va encima; si no cabe, dentro */
  function nombraEjeY() {
    if (y >= 28) return texto(nombreY, ejeVertical + 4, y - 8, 18, TINTA, 'start');
    return rotulo(nombreY, ejeVertical + 10, y + 20, 18, TINTA, 'start');
  }

  const dibujo = [
    rect(x, y, w, h, '#fff'),
    malla && dibujaMalla(),
    sombra && dibujaSombra(sombra),
    segmento(x, ejeHorizontal, x + w, ejeHorizontal, GRIS, 2.5),
    segmento(ejeVertical, y, ejeVertical, y + h, GRIS, 2.5),
    !sinNumeros && dibujaNumeros(),
    nombreX && texto(nombreX, x + w, y + h + (sinNumeros ? 24 : 44), 18, TINTA, 'end'),
    ...curvas.map(dibujaCurva),
    ...puntos.map(dibujaPunto),
    nombreY && nombraEjeY(),
  ];
  const salida = dibujo.filter(Boolean).join('');
  return { X, Y, toString: () => salida };
}
