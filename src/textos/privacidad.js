/* La página «Privacidad y seguridad». Todo lo que dice tiene que ser verdad: tests/privacidad.test.mjs vigila
   que la web no use cookies, no guarde nada que no se cuente aquí y no se conecte a otros servidores. */
import sitio from '../../sitio.config.js';

const visitas = sitio.cuentaVisitas
  ? 'Contamos cuántas veces se abre cada página, para saber qué temas interesan. Solo se apuntan la fecha y la hora, la página pedida y si se sirvió bien. No se guarda quién la abre, desde dónde ni con qué aparato.'
  : 'Tampoco contamos las visitas.';
const avisos = sitio.recibeAvisos
  ? [
      'Si pulsas «Reportar un fallo», solo se guardan la página, el curso, la opción que has marcado y el día. No se puede escribir nada, y el aviso no lleva ningún dato de quien lo envía.',
      'Para que nadie llene el buzón de avisos falsos, al enviar uno el servidor recuerda la dirección IP desde la que llega, sin unirla al aviso. La tiene solo en memoria y la borra antes de dos horas. Si desde una misma dirección llegan cientos de avisos en una hora, la bloquea y la guarda tres días. Después la borra.',
    ]
  : [];
const enlaces = [
  sitio.estudio && 'El logo de Ez Ez Studio, al pie de cada página, lleva a la web del estudio.',
  sitio.repositorio &&
    `En «Colabora con el proyecto»${sitio.recibeAvisos ? ' y en «Reportar un fallo»' : ''} hay enlaces a GitHub, donde está el código. Son para gente con nivel técnico: allí hace falta una cuenta y lo que se escribe es público.`,
].filter(Boolean);
const otrasWebs = enlaces.length
  ? [...enlaces, 'No hay más enlaces a otras webs. Lo que cuenta esta página vale solo para esta web.']
  : ['No hay enlaces a otras webs.'];

export const PRIVACIDAD = {
  entrada: `Queremos que los estudiantes puedan aprender con tranquilidad. Por eso ${sitio.nombre} es gratuita, no usa cookies, no tiene anuncios y no rastrea a nadie.`,
  apartados: [
    [
      'Es gratis',
      'Todos los simuladores y actividades se pueden usar enteros, sin pagar y sin versiones de prueba. Tampoco se permite que otros los usen para hacer negocio.',
    ],
    ['No usamos cookies', 'Ninguna, ni nuestras ni de otras empresas. Por eso no aparece el aviso para aceptarlas.'],
    [
      'No registramos lo que haces',
      'No hay cuentas ni contraseñas, y nunca pedimos el nombre, el correo ni la edad. Lo que haces en cada página, aciertos y fallos incluidos, no sale de tu ordenador, tableta o móvil.',
      visitas,
      ...avisos,
    ],
    [
      'Qué se queda en tu navegador',
      'Solo dos cosas, y ninguna se envía a ningún sitio.',
      'El último curso y la última asignatura que has elegido, para que al volver a la lista esté como la dejaste. Se borran al cerrar la pestaña.',
      'El cuento que escribas en «Historias con caminos», la actividad de Lengua de Primaria, para poder seguir otro día. Se borra al empezar un cuento nuevo o al borrar los datos del navegador. En un ordenador compartido lo podría leer otra persona, así que es mejor no poner nombres ni datos personales.',
    ],
    [
      'Una navegación limpia y segura',
      'No hay anuncios, vídeos recomendados, comentarios ni chats. Nadie puede escribir a los estudiantes desde aquí.',
      'Todo lo que se ve, también la letra y los mapas, viene de esta misma web. No se carga nada de redes sociales ni de otras empresas.',
      ...otrasWebs,
      'La web nunca pide permiso para usar la cámara, el micrófono ni la ubicación.',
    ],
    [
      'Se puede comprobar',
      'El código está a la vista, y unos tests automáticos avisan si alguna página empieza a usar cookies o a conectarse a otro sitio.',
    ],
  ],
};
