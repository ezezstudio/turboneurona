# Turboneurona

<img src="docs/logo.png" alt="" width="480">

Actividades interactivas de Primaria, ESO y Bachillerato: [turboneurona.es](https://turboneurona.es).

Cerca de 400 actividades interactivas y gratuitas para aprender moviendo las cosas y viendo qué pasa. Muchas son simuladores: cambias algo y un modelo responde. Están pensadas para cualquier país de habla hispana. El temario va de los 6 a los 18 años, de 1.º de Primaria a 2.º de Bachillerato, y toma como base el currículo oficial de la Comunidad de Madrid (España): la lista completa, con el bloque que cubre cada una, está en [SIMULADORES-POR-NIVEL.md](SIMULADORES-POR-NIVEL.md).

Sin registro, sin anuncios y sin conexión si hace falta. Cada actividad tiene explicaciones para cada curso y misiones que se resuelven usándola.

Turboneurona empezó como una web para que nuestros hijos estudiaran. La siguen usando, y va creciendo con lo que necesitan en clase.

**Las colaboraciones son bienvenidas.** Crear una actividad es escribir un archivo: en [CONTRIBUTING.md](CONTRIBUTING.md) están los pasos y en la [biblioteca de componentes](docs/COMPONENTES.md), las piezas.

## Cómo se usa

En la web hay una guía para cada nivel: `/primaria/como-se-usa/`, `/eso/como-se-usa/` y `/bachillerato/como-se-usa/`. Las tres tienen un apartado para profesores, y la de Primaria, otro para familias.

Cada actividad, materia y nivel tiene su propia dirección, que se puede guardar en favoritos o enlazar desde el aula virtual.

No usa cookies, no rastrea a nadie y no se conecta a otros servidores. Lo cuenta la página `/privacidad/`, y los tests comprueban que siga siendo verdad.

## Ponerlo en marcha

Hace falta [Node](https://nodejs.org) 22.12 o posterior.

```sh
git clone https://github.com/ezezstudio/turboneurona.git
cd turboneurona
npm install
npm run dev          # para trabajar: se actualiza sola al guardar
npm run build        # genera en dist/ la web para publicar
npm run build:local  # genera en dist-local/ la web que se abre con doble clic
npm test             # la compila y prueba todas las actividades (uno o dos minutos)
```

| Comando | Qué hace |
| --- | --- |
| `npm run nuevo -- eso/palancas "Física"` | Crea una actividad a partir de una plantilla |
| `npm run lista` | Rehace `SIMULADORES-POR-NIVEL.md` con las fichas y `herramientas/curriculo.txt` |
| `npm run biblioteca` | Rehace `docs/COMPONENTES.md` y sus imágenes |
| `npm run compartir` | Rehace la imagen que sale al compartir un enlace y el icono para la pantalla de inicio del móvil |
| `npm run formato` | Da formato al código |
| `node herramientas/animales.mjs` y `node herramientas/mapas.mjs` | Generan los datos de los animales y de los mapas |

Está hecho con [Vue 3](https://vuejs.org), [PrimeVue 4](https://v4.primevue.org) y Vite. Los dibujos son SVG o canvas, sin librerías.

## Publicarlo

1. Rellena [`sitio.config.js`](sitio.config.js): nombre y dirección de la web, repositorio y a quién hay que mencionar. Los dos nombres y la dirección están además en las primeras líneas de [LICENSE.md](LICENSE.md) y en este archivo. Si no coinciden, un test avisa.
   `cuentaVisitas` y `recibeAvisos` están en `true` porque el servidor de turboneurona.es cuenta las visitas y recibe en `/api/fallo` los avisos de «Reportar un fallo». Si publicas una copia en un servidor que no lo haga, ponlos en `false`: así la página de privacidad dirá la verdad y el botón no saldrá. Si tu servidor recibe avisos, revisa también en `src/textos/privacidad.js` lo que se cuenta de la dirección IP.
2. Ejecuta `npm run build`.
3. Sube el contenido de `dist/` a cualquier alojamiento de páginas estáticas. Puede ir en la raíz del dominio o en una carpeta.
4. Da de alta el mapa del sitio, `sitemap.xml`, en Google Search Console y en Bing Webmaster Tools.

Al compilar se escribe un archivo HTML para cada página, con su título, su descripción, su texto y sus enlaces, para que los buscadores la entiendan. Mientras no haya dirección, no se generan el mapa del sitio ni las direcciones canónicas.

En esta versión, cada enlace carga la página completa. Así el registro del servidor basta para saber qué páginas se visitan, sin rastrear a nadie ni añadir código de estadísticas. Cambiar de curso o de materia en una portada no recarga, así que no cuenta como visita. Los archivos de `assets/` cambian de nombre cuando cambia su contenido: conviene que el servidor deje guardarlos sin caducidad (`Cache-Control: public, max-age=31536000, immutable`).

### Sin servidor ni conexión

`npm run build:local` genera `dist-local/`, la misma web con todo el código en un solo archivo. Se abre con doble clic en `dist-local/index.html` y sirve para llevarla en una memoria USB. La de `dist/` necesita un servidor: cada página descarga solo lo suyo, y los navegadores no lo permiten al abrir un archivo con doble clic.

En `dist/`, cada actividad va en su propio archivo y se descarga al abrirla. Para las listas basta con su título, su curso y su texto, que `herramientas/fichas.mjs` lee del código al compilar.

## Estructura

- `src/simuladores/niveles.js`: los tres niveles, con sus cursos y su texto. El menú inicial sale de aquí.
- `src/simuladores/<nivel>/catalogo.js`: en qué materia y en qué orden va cada actividad de ese nivel. `src/simuladores/catalogo.js` los junta; las portadas y las rutas salen de ahí.
- `src/simuladores/<nivel>/<tema>/`: una carpeta por actividad (las carpetas y el código usan `simulador` para todas). Si es un simulador de verdad, su ficha lleva `simulador: true`. Hay dos formas de hacerlas:
  - **Con datos**, la normal: un solo `index.js` con la ficha, las explicaciones y un `lab` (dibujo con mandos) o un `taller` (actividades de palabras, fechas, mapas o decisiones).
  - **Con página propia**, cuando hace falta algo especial (canvas, 3D, un juego): su ficha (`index.js`: título, curso, texto y dibujo de la portada), sus explicaciones por curso (`cursos.js`), su página, su modelo (las cuentas, sin nada de dibujo), sus escenas y sus misiones.
- `sitio.config.js`: nombre, dirección, repositorio y autor.
- `src/paginas.js`: la lista de todas las páginas, con su dirección, título y descripción. De ella salen las rutas (`src/rutas.js`), los archivos HTML y el mapa del sitio.
- `src/paginas/`: el menú de niveles (`Inicio.vue`), la portada de un nivel (`Portada.vue`), la guía de uso (`Ayuda.vue`), la invitación a colaborar (`Colaborar.vue`, con su texto en `src/textos/`), y la privacidad (`Privacidad.vue`).
- `src/ayuda/`: el contenido de «Cómo se usa», un archivo por nivel.
- `docs/`: la [biblioteca de componentes](docs/COMPONENTES.md), sus imágenes y sus ejemplos (`docs/ejemplos/`). No forma parte de la web.
- `src/componentes/`: las piezas. Están todas, con una imagen y su código, en la [biblioteca de componentes](docs/COMPONENTES.md). Las de `index.js` se pueden usar en cualquier página sin importarlas.
  - `Laboratorio.vue` y `Taller.vue` son las páginas de las actividades hechas con datos. Al principio de cada archivo está todo lo que admiten.
  - `Simulador.vue` es la página entera, con título, escena, pestañas y misiones. Comprueba las misiones sola. En pantallas estrechas, la misión va en una barra fija abajo (`BarraMision.vue`) y la explicación se abre en un panel.
- `src/motor/misiones.js`: por qué misión se va, cuáles están hechas y qué aviso toca.
- `src/motor/curso.js`: curso elegido. Va en la dirección, así que se puede enlazar una actividad en un curso: `/primaria/luna/?curso=6`.
- `src/datos/`: climas de siete lugares de España (`climas.js`) y su mapa (`espana.json`), y los límites de comunidades, provincias y países (`mapas.json`, que se genera con `herramientas/mapas.mjs`).
- `src/motor/` para las actividades hechas con datos: dibujo en SVG y gráficas (`trazos.js`), sonido (`sonido.js`), mapas de España (`espana.js`), y lo que las páginas comparten con las pruebas (`laboratorio.js` y `taller.js`).
- `src/motor/`, el resto: planetas iluminados (`globo.js`), utilidades de canvas (`lienzo.js`), el mapa del mundo (`mundo.js`), dibujos sencillos para la portada (`dibujo.js`) y de Vue (`usos.js`: reloj de animación, ancho de un elemento, plurales), y sílabas, versos y rimas en español (`silabas.js`).
- `src/tema.js` y `src/estilo.css`: tema de PrimeVue y estilo general.

## Tests

`npm test` compila la web y prueba todas las actividades a la vez, sin instalar nada: usa el sistema de tests de Node y el Edge o el Chrome del ordenador. Una actividad nueva entra sola, sin escribirle un test.

- `tests/catalogo.test.mjs`: que no falte ni sobre ninguno en los catálogos ni en `SIMULADORES-POR-NIVEL.md`, que las fichas estén completas y que las imágenes de las portadas se dibujen.
- `tests/primaria.test.mjs`, `eso.test.mjs` y `bachillerato.test.mjs`: explicación para cada curso, dibujos sin huecos y misiones completas. En los hechos con datos, además, que las misiones de los laboratorios se puedan resolver. Las busca moviendo los mandos al azar, siempre con el mismo azar; si una solución es muy concreta, se apunta en `tests/soluciones.mjs`.
- `tests/ordenador.test.mjs`: abre la versión de doble clic y usa cada página a 1366 px: cursos, pestañas, mandos, botones y dibujo. Falla si hay errores en la consola, huecos en los textos, algo que se sale de ancho, botones bajos o una misión hecha al entrar.
- `tests/movil.test.mjs`: con la versión para publicar, pide cada página a un servidor por su dirección, a 390 px, y mira que cargue bien y quepa, que la misión se lea sin bajar y sin tapar más de un tercio de la pantalla, y que se abran la pista y la explicación.
- `tests/web.test.mjs`: títulos y descripciones sin repetir, enlaces que existen, mapa del sitio, direcciones antiguas, cuánto código descarga una página y un ejemplo de cada pieza en la biblioteca.
- `tests/avisos.test.mjs`: que «Reportar un fallo» envíe solo la página, el curso y la opción marcada, y diga la verdad si no llega.
- `tests/privacidad.test.mjs`: que no haya cookies, ni datos guardados que no se cuenten, ni conexiones a otros sitios.
- `tests/nuevo.test.mjs`: el comando que crea actividades.

Para probar solo algunos, después de `npm run build`:

```sh
node --test --test-name-pattern="eso/hooke" "tests/*.test.mjs"
```

Lo que no comprueban: que los datos y las explicaciones sean correctos, que el dibujo se vea bien, ni que las misiones de las actividades con página propia se puedan resolver.

Si el navegador está en otro sitio, pon su ruta en la variable `NAVEGADOR`.

## Lenguaje de diseño

Está en [GUIA-DE-ESTILO.md](GUIA-DE-ESTILO.md): piezas, botones, colores, letra, textos, plantillas y una lista de comprobación.

## Licencia

El conocimiento de esta web es gratuito y tiene que seguir siéndolo. Puedes usarla, cambiarla y compartirla **sin fines comerciales** y **mencionando a su autor, Ez Ez Studio, y la web, turboneurona.es**.

| Qué | Licencia |
| --- | --- |
| El código | [PolyForm Noncommercial 1.0.0](LICENSE.md). Al compartirlo hay que conservar la línea «Required Notice». |
| Los textos y los dibujos | [CC BY-NC-SA 4.0](LICENSE-TEXTOS-Y-DIBUJOS.txt). Lo que hagas con ellos se comparte con la misma licencia. |

Usarla en clase, en un centro educativo o en casa está permitido. Como no deja hacer un uso comercial, no es «open source» según la definición de la Open Source Initiative, aunque el código esté a la vista y abierto a colaboraciones.

### Lo que es de otros

Conserva su propia licencia:

- El logo de Ez Ez Studio (`src/componentes/LogoEzEz.vue`) no se puede reutilizar. Si copias el proyecto, deja vacío `estudio` en `sitio.config.js` y no saldrá. Pon también otro nombre y otro logo a tu copia, para que nadie la confunda con esta web.
- Vue, Vue Router, PrimeVue, PrimeIcons y topojson: MIT o similares. Sus textos completos van en `dist/licencias.txt`. PrimeVue está fijado en la versión 4: la 5 cambia a una licencia propia que pide clave, así que no conviene actualizarlo sin revisarla antes.
- Las letras son Andika, de SIL, y Baloo 2, Figtree, IBM Plex Sans y Archivo. Todas con licencia OFL 1.1.
- Los dibujos de `src/datos/animales.json` son de Fluent Emoji, de Microsoft (MIT).
- Las costas de la Tierra y los países son de Natural Earth (dominio público). Los límites de comunidades y provincias, del Instituto Geográfico Nacional (CC BY 4.0), a través de es-atlas.
- Los datos de los climas son medias de 1991 a 2020 de AEMET, tomadas de Wikipedia.
