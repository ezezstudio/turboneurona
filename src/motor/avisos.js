/* Avisos de fallos: lo que se manda al servidor de la propia web cuando alguien pulsa «Reportar un fallo».
   Solo van la página, el curso y el fallo, elegido de esta lista. Nada escrito por quien avisa ni nada sobre él.
   El servidor comprueba esos mismos valores: si cambia un id, hay que cambiarlo también allí. */
import sitio from '../../sitio.config.js';

const RUTA = '/api/fallo';

export const FALLOS = [
  { id: 'no-carga', nombre: 'No carga' },
  { id: 'no-responde', nombre: 'No responde' },
  { id: 'dato-mal', nombre: 'Hay un dato mal' },
  { id: 'no-se-entiende', nombre: 'No se entiende' },
  { id: 'no-se-ve-bien', nombre: 'No se ve bien' },
];

/** Hace falta un servidor que los reciba: en la versión de doble clic no lo hay. */
export const sePuedeAvisar = () => sitio.recibeAvisos && location.protocol !== 'file:';

/** Manda un aviso; `curso` es un número o null. Falla si el servidor no contesta 204, que es «guardado». */
export async function avisa({ pagina, curso, fallo }) {
  const respuesta = await fetch(RUTA, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pagina, curso, fallo }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(10_000),
  });
  if (respuesta.status !== 204) throw new Error(`El servidor ha contestado ${respuesta.status}`);
}
