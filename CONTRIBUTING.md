# Cómo colaborar

Gracias por querer mejorar Turboneurona. No hace falta ser programador: un dato corregido o una frase más clara también ayudan.

- **¿Has visto un error?** [Abre una incidencia](https://github.com/ezezstudio/turboneurona/issues/new?template=error.md) con la dirección de la página.
- **¿Echas en falta un tema?** [Abre una propuesta](https://github.com/ezezstudio/turboneurona/issues/new?template=propuesta.md) antes de programarlo, para no hacerlo dos veces.
- **¿Quieres cambiar algo?** Haz un pull request. Son bienvenidos.

Trata a los demás como te gustaría que trataran a tus alumnos: aquí nadie molesta por no saber.

## Preparar el ordenador

Hace falta [Node](https://nodejs.org) 22.12 o posterior y, para los tests, Edge o Chrome.

```sh
npm install
npm run dev
```

## Añadir una actividad

Un simulador es una actividad que imita algo real: cambias algo y un modelo responde. Se crea igual que las demás y su ficha lleva `simulador: true`. En las carpetas y en el código, `simulador` vale para todas.

La mayoría se hacen con un solo archivo que describe el tema con datos. La página, las pestañas, las misiones, el móvil y los tests vienen hechos.

### 1. Créalo

```sh
npm run nuevo -- eso/palancas "Física"
```

Di el nivel y el tema, y la materia entre comillas. Si no sabes cómo se llama la materia, ejecútalo sin ella y verás la lista. Al final puedes elegir la plantilla:

| Plantilla | Qué es | Para qué |
| --- | --- | --- |
| `lab` (la normal) | Un dibujo o una gráfica con mandos | Ciencias, matemáticas, tecnología |
| `taller` | Varias actividades: clasificar, ordenar, construir frases, analizar textos, responder, señalar o decidir | Lengua, historia, inglés, arte |

La actividad ya funciona. Mírala en `npm run dev`, en la dirección `/eso/palancas/`.

### 2. Cámbiale el contenido

Todo está en `src/simuladores/eso/palancas/index.js`, con comentarios que explican cada parte. `titulo`, `curso` y `texto` se escriben tal cual, entre comillas y sin variables, porque las portadas los leen sin cargar la actividad.

En un `lab`, los datos van siempre en el mismo sentido:

```
inicio ──> E (lo que mueven los mandos) ──calcula──> s (E y los resultados) ──> dibuja, dice, panel y misiones
```

- **`E`** es lo que se puede cambiar. Solo lo modifican los mandos.
- **`s`** es `E` más lo que devuelve `calcula(E)`. El resto de funciones lo leen y nunca lo cambian.
- **`dibuja(s)`** devuelve SVG en un lienzo de 960 × 480, sumando funciones: `rect(…) + texto(…)`.

Para ver qué piezas hay, mira la **[biblioteca de componentes](docs/COMPONENTES.md)**: cada función de dibujo, cada actividad y cada componente, con una imagen y su código para copiar.

Para copiar de uno hecho: `eso/hooke` (mandos y gráfica), `eso/lenguas` (taller con mapa y fichas) y `bachillerato/misiles` (decisiones).

### 3. Apúntalo en el currículo

Añade el tema al bloque que cubre en `herramientas/curriculo.txt` y ejecuta `npm run lista`, que rehace `SIMULADORES-POR-NIVEL.md`.

### 4. Pruébalo

```sh
npm run formato
npm test
```

Tu actividad entra sola en los tests. Mírala también con tus ojos, en ancho de ordenador y de móvil: los tests no saben si un dibujo se entiende.

Si un test dice que no encuentra la solución de una misión que sí la tiene, apúntala en `tests/soluciones.mjs`.

## Lo que se le pide a una actividad

- **Se aprende tocando.** Al mover algo, cambia otra cosa, y eso es lo que se quiere enseñar.
- **Es de su nivel.** En Primaria se ve, en ESO se mide y en Bachillerato se calcula. Un tema puede repetirse en otro nivel, pero con otra actividad.
- **Es verdad.** Los datos se comprueban antes de ponerlos, y se dice qué se ha simplificado.
- **Es de la misma web.** La [guía de estilo](GUIA-DE-ESTILO.md) explica el aspecto y la forma de escribir, y acaba con una lista de comprobación.

## Cuando un `lab` o un `taller` no bastan

Se puede hacer una página propia con Vue: un juego, algo en 3D o una animación con muchas piezas. Es más trabajo, así que pregunta antes en una propuesta. La plantilla está en la [guía de estilo](GUIA-DE-ESTILO.md#con-página-propia).

## Cambiar o añadir un componente

- Los componentes están en `src/componentes/` y las funciones de dibujo, en `src/motor/trazos.js`. Muchas actividades los comparten: después de tocar uno, pasa todos los tests.
- Cada componente empieza con un comentario que dice para qué sirve y qué recibe. La biblioteca lo enseña.
- Uno nuevo necesita un ejemplo con su mismo nombre en `docs/ejemplos/componentes/`. Una función de dibujo nueva, uno en `docs/ejemplos/trazos.js`. Después, `npm run biblioteca` rehace el documento. Si falta algo, un test avisa.
- Añádelo solo si va a servir en más de un sitio.

## Cómo se escribe el código

- En español, con nombres que se entiendan solos. Los archivos y carpetas van sin tildes.
- El formato lo pone Prettier con `npm run formato`: no hay que discutirlo.
- Los comentarios explican por qué se hace algo, no lo que ya se lee.
- Sin cookies, sin guardar datos de quien usa la web y sin conectarse a otros servidores. Es una web para estudiantes, y un test lo vigila.
- Sin librerías nuevas, salvo que se hable antes en una incidencia.

## Enviar el cambio

1. Haz un [fork](https://github.com/ezezstudio/turboneurona/fork) y una rama con un nombre que diga qué cambia.
2. Un pull request, un tema. Es más fácil de revisar.
3. Rellena la plantilla. Si cambia algo que se ve, añade capturas.
4. Los tests se pasan solos. Si fallan, no pasa nada: se arregla y se vuelve a enviar.

## Licencia de lo que aportas

Al enviar un pull request aceptas que tu aportación se publique con las mismas licencias que el resto: la del código, [PolyForm Noncommercial 1.0.0](LICENSE.md); la de los textos y dibujos, [CC BY-NC-SA 4.0](LICENSE-TEXTOS-Y-DIBUJOS.txt). Sigues siendo su autor. Si usas algo de otra persona, di de quién es y qué licencia tiene.
