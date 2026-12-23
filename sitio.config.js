/* Los datos de la web que se deciden al publicarla. Este es el único sitio donde hay que ponerlos.
   Mientras `url` esté vacía, la web funciona igual, pero sin mapa del sitio ni direcciones canónicas,
   que son las que ayudan a los buscadores. */
export default {
  /* Nombre que sale en la cabecera y en los buscadores */
  nombre: 'Turboneurona',
  /* Dirección completa donde se publica, por ejemplo 'https://midominio.es' o 'https://usuario.github.io/repositorio' */
  url: 'https://turboneurona.es',
  /* Dirección del repositorio, por ejemplo 'https://github.com/usuario/repositorio' */
  repositorio: 'https://github.com/cfr1983/turboneurona',
  /* Web de Ez Ez Studio: su logo sale en el pie y enlaza aquí. Vacía, el logo no sale. */
  estudio: 'https://www.ezezstudio.com',
  /* true si el servidor cuenta cuántas veces se abre cada página, sin apuntar la IP ni el navegador.
     Solo cambia lo que dice la página de privacidad: contar visitas se configura en el servidor. */
  cuentaVisitas: false,
  /* true si el servidor recibe en /api/fallo los avisos de «Reportar un fallo» (src/motor/avisos.js).
     Con false, el botón no sale. */
  recibeAvisos: false,
  /* A quién hay que mencionar al reutilizar la web. Si cambia, cámbialo también en LICENSE.md
     (primera línea) y en el apartado «Licencia» de README.md: un test avisa si no coinciden. */
  autor: 'Carlos (cfr1983)',
};
