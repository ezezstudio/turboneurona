/* Lo que comparten la página de los laboratorios y sus pruebas, sin nada de Vue. */
import { numero } from './lienzo.js';

const decimales = paso => (String(paso).split('.')[1] ?? '').length;
/* Un deslizador se escribe ['id', 'Nombre', mínimo, máximo, paso, unidad o función, condición?] */
export function mandos(lab) {
  return lab.mandos.map(m => {
    if (!Array.isArray(m))
      return m.opciones
        ? {
            ...m,
            tipo: 'opciones',
            opciones: m.opciones.map(o =>
              Array.isArray(o) ? { id: o[0], nombre: o[1] } : { id: o, nombre: String(o) },
            ),
          }
        : { ...m, tipo: 'boton' };
    const [id, nombre, min, max, paso, unidad = '', si] = m,
      d = decimales(paso);
    return {
      tipo: 'cantidad',
      id,
      nombre,
      min,
      max,
      paso,
      si,
      dice: typeof unidad === 'function' ? unidad : v => `${numero(v, d)}${unidad ? ` ${unidad}` : ''}`,
    };
  });
}
export const estado = (lab, E) => ({ ...E, ...lab.calcula?.(E) });
export const misiones = lab =>
  lab.misiones.map(([texto, pista, logro, prueba]) => ({ texto, pista, logro, prueba, alInstante: !!lab.anima }));
