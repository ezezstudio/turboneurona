# Simuladores de Primaria

Web estática con simuladores interactivos para niños y niñas de 4.º a 6.º de primaria. Está hecha con [Vue 3](https://vuejs.org), [PrimeVue 4](https://v4.primevue.org) y Vite; los dibujos son canvas 2D, sin librerías.

## Uso

```sh
npm install
npm run dev      # desarrollo
npm run build    # genera la web en dist/
```

`dist/` es la web completa: se puede subir a cualquier alojamiento estático o abrir `dist/index.html` con doble clic, también sin conexión.

## Estructura

- `src/simuladores/catalogo.js`: la lista de simuladores. La portada, el menú y las rutas salen de aquí.
- `src/simuladores/<tema>/`: una carpeta por simulador (página, escenas, misiones e imagen de portada).
- `src/componentes/`: piezas comunes (`Misiones.vue`, `Deslizador.vue`).
- `src/motor/`: dibujo de planetas iluminados y utilidades de canvas.
- `src/tema.js` y `src/estilo.css`: tema de PrimeVue y estilo general.

## Añadir un simulador

1. Crea `src/simuladores/<tema>/` con su componente Vue. Usa las clases `simulador`, `escena` y `lateral` para la estructura.
2. Define sus misiones: `{ texto, pista, logro, prueba(estado) }`, y muéstralas con `<Misiones>`.
3. Añádelo a `catalogo.js`.

## Dependencias

PrimeVue está fijado en la versión 4 (licencia MIT). La 5 cambia a una licencia propia que pide clave, así que no conviene actualizarla sin revisarla antes. Las costas de la Tierra son de Natural Earth (dominio público) y la letra es Andika (OFL).
