# Simuladores de Primaria

Web estática con simuladores interactivos para niños y niñas de 4.º a 6.º de primaria. Está hecha con [Vue 3](https://vuejs.org), [PrimeVue 4](https://v4.primevue.org) y Vite; los dibujos son canvas 2D, sin librerías.

## Uso

```sh
npm install
npm run dev      # desarrollo
npm run build    # genera la web en dist/
```

El `index.html` de la raíz es el código fuente: si se abre con doble clic, lleva al de `dist/`.

`dist/` es la web completa: se puede subir a cualquier alojamiento estático o abrir `dist/index.html` con doble clic, también sin conexión.

## Estructura

- `src/simuladores/catalogo.js`: los simuladores, por materias. La portada y las rutas salen de aquí.
- `src/simuladores/<tema>/`: una carpeta por simulador, con su página, su modelo (las cuentas, sin nada de dibujo), sus escenas y sus misiones.
- `src/componentes/`: piezas comunes.
  - `Simulador.vue`: la página entera, con título, escena, pestañas y misiones. Comprueba las misiones sola.
  - `Escena.vue`: canvas que se repinta cuando cambian los datos que usa, con arrastre y clic.
  - `Deslizador.vue`, `Opciones.vue`, `Paso.vue` y `Datos.vue`: mandos y tabla de datos.
- `src/motor/`: planetas iluminados (`globo.js`), utilidades de canvas (`lienzo.js`) y de Vue (`usos.js`: reloj de animación, ancho de un elemento, plurales).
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
3. Añádelo a su materia en `catalogo.js`, con una función `dibujo(ctx, w, h)` para la portada.

El simulador más sencillo para copiar es `luna/`; si no usa canvas, `area/` u `oraciones/`.

## Dependencias

PrimeVue está fijado en la versión 4 (licencia MIT). La 5 cambia a una licencia propia que pide clave, así que no conviene actualizarla sin revisarla antes. Las costas de la Tierra son de Natural Earth (dominio público) y la letra es Andika (OFL).
