# Simuladores de Primaria

Web estática con simuladores interactivos para niños de primaria. No usa librerías ni hay que compilar nada: basta con abrir `index.html` en el navegador, también sin conexión.

## Simuladores

- **El sistema solar** (`simuladores/sistema-solar/`): órbitas, distancias y tamaños reales, ficha de cada planeta.
- **La Tierra y las estaciones** (`simuladores/estaciones/`): rotación, traslación, inclinación del eje y camino del Sol por el cielo.

## Estructura

- `index.html` y `css/portada.css`: la portada.
- `css/comun.css`: colores, letra, botones, deslizadores y misiones.
- `js/comun.js`: canvas adaptable, bucle de animación, arrastre y misiones.
- `js/globo.js`: dibuja planetas iluminados en un canvas 2D.
- `simuladores/<tema>/`: una carpeta por simulador, con su HTML, CSS y JS.

## Añadir un simulador

1. Crea `simuladores/<tema>/index.html` y enlaza `../../css/comun.css` y `../../js/comun.js`.
2. Define sus misiones con `Primaria.misiones(caja, lista)`. Cada una lleva `texto`, `pista`, `logro` y una función `prueba(estado)`.
3. Añade su tarjeta a la lista de `index.html`.

Usa enlaces relativos que acaben en `index.html` y scripts normales (no módulos), para que la web funcione también al abrir el archivo con doble clic.
