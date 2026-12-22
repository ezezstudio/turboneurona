# Simuladores de Primaria

Web estática con simuladores interactivos para niños y niñas de 4.º a 6.º de primaria. Está hecha con [Vue 3](https://vuejs.org), [PrimeVue 4](https://v4.primevue.org) y Vite; los dibujos son canvas 2D o SVG, sin librerías.

## Uso

```sh
npm install
npm run dev      # desarrollo
npm run build    # genera la web en dist/
```

El `index.html` de la raíz es el código fuente: si se abre con doble clic, lleva al de `dist/`.

`dist/` es la web completa: se puede subir a cualquier alojamiento estático o abrir `dist/index.html` con doble clic, también sin conexión.

## Estructura

- `src/simuladores/catalogo.js`: en qué materia y en qué orden va cada simulador. La portada y las rutas salen de aquí.
- `src/simuladores/<tema>/`: una carpeta por simulador, con su ficha (`index.js`: título, curso, texto y dibujo de la portada), sus explicaciones por curso (`cursos.js`), su página, su modelo (las cuentas, sin nada de dibujo), sus escenas y sus misiones.
- `src/componentes/`: piezas comunes.
  - `Simulador.vue`: la página entera, con título, escena, pestañas y misiones. Comprueba las misiones sola.
  - `Escena.vue`: canvas que se repinta cuando cambian los datos que usa, con arrastre y clic.
  - `Tablero.vue`: lo mismo para dibujos SVG con piezas que se arrastran. Con `recorta`, nada se sale del borde.
  - `Deslizador.vue`, `Opciones.vue`, `Paso.vue` y `Datos.vue`: mandos y tabla de datos.
  - `Respuesta.vue`: pregunta con botones que dice al momento si se acierta.
  - `Clasifica.vue`: fichas que se reparten en cajas, arrastrando o tocando.
  - `Climograma.vue`: gráfico de lluvia y temperatura.
  - `Subraya.vue`: texto en el que se tocan partes para marcarlas.
  - Las de `index.js` se pueden usar en cualquier página sin importarlas.
- `src/motor/curso.js`: curso elegido. Va en la dirección, así que se puede enlazar una actividad en un curso (`#/luna?curso=6`) o la portada ya filtrada (`#/?curso=5&materia=naturales`).
- `src/datos/`: climas de siete lugares de España (`climas.js`) y su mapa (`espana.json`), y los límites de comunidades, provincias y países (`mapas.json`, que se genera con `herramientas/mapas.mjs`).
- `src/motor/`: planetas iluminados (`globo.js`), utilidades de canvas (`lienzo.js`), el mapa del mundo (`mundo.js`), dibujos sencillos para la portada (`dibujo.js`) y de Vue (`usos.js`: reloj de animación, ancho de un elemento, plurales), y sílabas, versos y rimas en español (`silabas.js`).
- `src/tema.js` y `src/estilo.css`: tema de PrimeVue y estilo general.

## Añadir un simulador

1. Crea `src/simuladores/<tema>/Tema.vue` a partir de `<Simulador>`:

   ```vue
   <Simulador titulo="Mi tema" :misiones="MISIONES" :estado="() => ({ ...E })">
     <Escena :pinta="(ctx, w, h) => dibuja(ctx, w, h, E)" />
     <template #principal>Lo que se explica en la primera pestaña</template>
     <template #mas>Saber más (opcional)</template>
   </Simulador>
   ```

2. Define sus misiones: `{ texto, pista, logro, prueba(estado) }`. Con `alInstante` no esperan a que todo esté quieto; con `deTocar` avisan si se toca lo que no es.
3. Crea su `index.js` con `{ titulo, curso, pagina, texto, dibujo }`. `lamina()`, de `motor/dibujo.js`, ayuda con el dibujo.
4. Escribe su `cursos.js`: `4`, `5` y `6` son los párrafos de cada curso, y `mas5` y `mas6`, los detalles `[título, texto]` que se añaden desde ese curso.
5. Añade el nombre de la carpeta a su materia en `catalogo.js`.

El simulador más sencillo para copiar es `luna/`; con SVG, `multiplicar/`; sin dibujo, `tienda/`.

## Lenguaje de diseño

Para que todos los simuladores se parezcan:

- **Elegir** una opción entre varias es siempre `Opciones` (bloque gris con la elegida en blanco). Con `hecho: true`, la opción lleva una marca. Los botones sueltos son para **hacer** cosas.
- Solo la acción principal va en azul; las demás, con `severity="secondary"`. Las respuestas a una pregunta van todas en gris, para no dar pistas.
- Los nombres y los iconos se repiten: «Empezar de nuevo» (`pi-undo`), «Otro…» u «Otra…» (`pi-refresh`), «Vaciar» o «Borrar» (`pi-trash`), «Pausa» en las animaciones (`pi-pause`) y «Parar» en los sonidos y el robot (`pi-stop`).
- Tamaños de letra: .95, 1, 1.1, 1.25, 1.5, 2 y 2.5 rem. Esquinas: 6 px en paneles y escenas, 4 px en piezas pequeñas.
- Debajo de la escena: `.nota` para las instrucciones fijas, `.dice` para lo que acaba de pasar y `.aviso` para los mensajes. Las tablas, los márgenes de la columna lateral y esas clases están en `src/estilo.css`; no hay que repetirlos en cada simulador.
- Nada de emojis del sistema, que cambian en cada dispositivo. Los animales y las plantas sueltos salen de `Animal` (para añadir más, `herramientas/animales.mjs`).

## Dependencias

PrimeVue está fijado en la versión 4 (licencia MIT). La 5 cambia a una licencia propia que pide clave, así que no conviene actualizarla sin revisarla antes. Las costas de la Tierra y el mapa de España son de Natural Earth (dominio público); los límites de comunidades y provincias, del Instituto Geográfico Nacional (CC BY 4.0), a través de es-atlas; los datos de los climas son medias de 1991 a 2020 de AEMET, tomadas de Wikipedia, los dibujos de `src/datos/animales.json` son de Fluent Emoji, de Microsoft (MIT), y la letra es Andika (OFL).
