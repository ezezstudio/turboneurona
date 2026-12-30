/* La página «Colabora», para quien quiera ayudar. Los detalles técnicos están en el repositorio. */
import sitio from '../../sitio.config.js';

export const COLABORAR = {
  entrada: `${sitio.nombre} nació en casa, para que nuestros hijos estudiaran. La vamos ampliando según lo que necesitan, y tu ayuda hace que sirva a más gente. Es una web gratuita y su código está a la vista. Si programas, tus contribuciones son bienvenidas: una actividad nueva, una mejora en algo que ya existe o un error corregido.`,
  apartados: [
    [
      'En qué puedes ayudar',
      'Crear una actividad. Hay temas que faltan y otros que se podrían contar mejor. Si das clase y programas, seguro que ya tienes una idea en la cabeza.',
      'Mejorar las que hay: un dibujo más claro, una misión más interesante, una explicación que se entienda a la primera.',
      'Hacer que funcione para más gente: con teclado, con lector de pantalla, en móviles antiguos o con mala conexión.',
      'Corregir errores. Un dato equivocado en una web para aprender es un fallo serio, y se agradece mucho que alguien lo avise.',
    ],
    [
      'No hace falta conocer todo el proyecto',
      'La mayoría son un solo archivo que describe el tema: qué se puede mover, qué se calcula y qué se dibuja. La página, las pestañas, las misiones y la versión para móvil ya están hechas.',
      'Se programa en JavaScript, con Vue. Hay un comando que crea una página que ya funciona, para que solo tengas que cambiarle el contenido, y una biblioteca con todas las piezas, cada una con su ejemplo.',
      'Unos tests automáticos abren cada página, la usan y avisan si algo se ha roto. Puedes probar cosas sin miedo.',
    ],
    [
      'Qué buscamos',
      'Que se aprenda tocando. Al mover una cosa cambia otra, y eso que cambia es justo lo que se quiere enseñar.',
      'Que sea de su nivel. En Primaria se ve, en ESO se mide y en Bachillerato se calcula. El mismo tema puede estar en los tres, pero no con la misma página.',
      'Que sea verdad. Los datos se comprueban, y si algo se ha simplificado, se dice.',
      'Que hable claro: frases cortas, sin reñir a quien se equivoca.',
    ],
    [
      'Cómo es el proceso',
      'Primero, cuenta tu idea en GitHub. Así no la hacen dos personas a la vez y podemos ajustarla antes de que le dediques tiempo.',
      'Después, prepara el cambio en tu copia y envíalo como pull request. Los tests se pasan solos.',
      'Lo revisamos, hablamos lo que haga falta y se publica. Si es tu primera contribución, no te preocupes por hacerlo perfecto.',
    ],
    [
      'Si no programas',
      'También puedes ayudar. En GitHub puedes avisar de un error o proponer un tema: basta con contar qué página es y qué has visto. Los mejores avisos suelen venir de quien usa la web en clase.',
    ],
    [
      'Qué pasa con lo que aportas',
      'Sigues siendo el autor de lo que haces, y se publica con las mismas condiciones que el resto: se puede usar, cambiar y compartir gratis, diciendo de quién es y sin fines comerciales.',
      'La idea es que este conocimiento sea gratuito y lo siga siendo.',
    ],
  ],
  /* Mientras no haya repositorio en sitio.config.js */
  pronto: 'El repositorio de GitHub todavía no está abierto. Cuando lo esté, el enlace aparecerá aquí.',
};
