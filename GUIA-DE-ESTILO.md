# Guía de estilo

Para que cualquier página nueva parezca de la misma web. Los pasos para crear una actividad están en [CONTRIBUTING.md](CONTRIBUTING.md); aquí se explica cómo tiene que verse, comportarse y hablar.

## En pocas palabras

1. La escena es la protagonista: grande, a la izquierda, y se puede tocar.
2. Fondo blanco, colores planos y un solo azul para lo importante. Sin degradados en los mandos, sin sombras y sin adornos. Cada nivel pone su letra y su color de cabecera.
3. Todo se hace con las piezas que ya existen. Si algo parecido está en otra página, se hace igual.
4. Frases cortas, de tú, y que nunca riñan.
5. Tiene que funcionar con el dedo, en un móvil de 390 px, y con el teclado.

## Cómo se reparte la página

La pone `<Simulador>`; no hay que maquetarla a mano.

| Zona | Qué va ahí |
| --- | --- |
| Título (`titulo`) | El nombre, corto. A su derecha, en `#titular`, como mucho un selector. |
| Escena (hueco principal) | El dibujo y, debajo, los mandos. |
| Primera pestaña (`#principal`) | Lo que está pasando ahora: una idea en grande, una o dos frases y los datos. |
| «Explicación» (`cursos.js` y `#mas`) | La teoría, distinta para cada curso. |
| «Misiones» (`misiones.js`) | De 4 a 6 retos que se resuelven usando la escena. |

En un móvil o una tableta en vertical no hay pestañas, porque quedarían debajo de todo:

- La **misión** va en una barra fija abajo, siempre a la vista. Al conseguirla, la barra se pone verde y ofrece la siguiente.
- La **explicación**, con el curso, se abre en un panel desde un botón junto al título.
- **Lo que está pasando** queda debajo de los mandos, con el nombre de la primera pestaña como rótulo.
- El **dibujo** se queda arriba al bajar por los mandos, si solo hay uno y ocupa menos de la mitad de la pantalla.

Por eso, en los textos no se dice «la primera pestaña» ni «a la derecha»: se dice el nombre, como «Mira en «Tus datos»». Y el texto de una misión es corto, de una o dos líneas en el móvil.

El orden dentro de la escena es siempre el mismo: selector, si no cabe junto al título; dibujo; instrucción o mensaje; mandos. En un ordenador, el dibujo y los mandos principales deben caber sin bajar por la página.

## Cómo se llega a una actividad

Se elige una sola cosa en cada pantalla: nivel, curso, asignatura y actividad. Cada elección tiene su dirección, y desde cualquiera se puede volver a la anterior. No se ponen filtros encima de una lista: si hace falta elegir algo más, es otra pantalla.

## Tres niveles, una misma web

El logo, los botones, los nombres y la forma de moverse son iguales en Primaria, ESO y Bachillerato. Cambian la profundidad y el estilo.

La profundidad:

| Nivel | Qué se hace | Números y fórmulas |
| --- | --- | --- |
| Primaria | Tocar, ordenar y ver qué pasa | Los justos, sin fórmulas |
| ESO | Medir, cambiar una cosa cada vez y sacar la ley | Fórmulas sencillas, con unidades y gráficas |
| Bachillerato | Usar el modelo completo y ver dónde falla | Ecuaciones, varias variables y datos reales |

Un tema que se repite tiene una actividad distinta en cada nivel. No basta con cambiar la explicación.

El estilo, que está entero en `src/niveles.css`:

| Nivel | Color | Esquinas | Títulos | Texto y dibujos |
| --- | --- | --- | --- | --- |
| Primaria | Amarillo, con tarjetas de seis colores | Muy redondas; botones con canto | Baloo 2 | Andika |
| ESO | El azul de la web | Algo redondas | Figtree | Figtree |
| Bachillerato | Negro | Rectas | Archivo | IBM Plex Sans |

- El fondo de color es solo para la cabecera y las pantallas de elegir. Dentro de una actividad, el fondo es blanco en los tres: los dibujos están hechos para verse así.
- Una página nueva no hace nada: recibe el estilo de su nivel. No escribas reglas para un nivel dentro de una actividad.
- La primera página, «Colabora» y «Privacidad» no son de ningún nivel y llevan Andika.
- Si cambias la letra de un nivel, que no sea más ancha que Andika: los rótulos de los dibujos están medidos con ella.

## Qué pieza usar

Todas están, con una imagen y su código, en la [biblioteca de componentes](docs/COMPONENTES.md).

Casi todo se hace con un `lab` o un `taller`, que ya usan estas piezas:

| Quiero… | Uso |
| --- | --- |
| Mover mandos y ver un dibujo o una gráfica | `lab`, con las funciones de `motor/trazos.js` |
| Repartir, ordenar, construir frases o analizar un texto | `taller`: `clasifica`, `ordena`, `compone`, `analiza` |
| Preguntar, señalar en un dibujo o tomar decisiones | `taller`: `responde`, `senala`, `decide` |

En una página propia:


| Quiero… | Uso |
| --- | --- |
| Elegir una opción entre varias | `Opciones` (con `hecho: true` en las que ya se han completado) |
| Cambiar una cantidad a ojo | `Deslizador`, con el valor escrito en palabras o con su unidad |
| Poner un número exacto | `Paso` |
| Hacer algo | `Button` |
| Enseñar datos | `Datos`; si hay varias columnas, una `<table>` normal |
| Preguntar algo con respuestas | `Respuesta` |
| Repartir cosas en grupos | `Clasifica` |
| Tocar partes de un texto | `Subraya` |
| Avisar de un acierto o de un error | `Message`, dentro de `.aviso` |
| Dibujar con piezas que se tocan | `Tablero` (SVG), con `recorta` |
| Dibujar muchas cosas en movimiento | `Escena` (canvas) |
| Poner un animal o una planta suelta | `Animal` |

`Subraya`, `Animal` y `Message` se importan; las demás ya están disponibles en todas las páginas.

## Botones

- **Azul** (sin `severity`): solo la acción principal, la que hace avanzar la escena.
- **Gris** (`severity="secondary"`): todo lo demás.
- Las respuestas a una pregunta van todas en gris, para no dar pistas.
- Un botón suelto nunca sirve para elegir: para eso está `Opciones`.

El mismo gesto se llama siempre igual y lleva el mismo icono:

| Gesto | Texto | Icono |
| --- | --- | --- |
| Volver al estado inicial | Empezar de nuevo | `pi pi-undo` |
| Cambiar a otro ejemplo al azar | Otro… / Otra… | `pi pi-refresh` |
| Quitar lo que ha puesto el alumno | Vaciar… / Borrar… | `pi pi-trash` |
| Deshacer el último paso | Deshacer | `pi pi-arrow-left` |
| Poner en marcha una animación | un verbo: Girar, Dar la vuelta | `pi pi-play` |
| Detenerla un momento | Pausa | `pi pi-pause` |
| Escuchar y callar un sonido | Escuchar / Parar | `pi pi-volume-up` / `pi pi-stop` |
| Añadir y quitar | Añadir… / Quitar… | `pi pi-plus` / `pi pi-minus` |

## Colores

| Uso | Color |
| --- | --- |
| Acción principal, enlaces, lo seleccionado | `var(--p-primary-color)`, que es `#0369a1` (`#2743d6` en Bachillerato) |
| Texto | `var(--p-surface-800)`; dentro de los dibujos, `#1e293b` |
| Texto secundario | `var(--p-surface-600)`; dentro de los dibujos, `#475569` |
| Fondo de mandos y barras vacías | `var(--p-surface-100)` |
| Líneas y separadores | `var(--p-surface-200)` |
| Bien | `#15803d` |
| Mal | `#b91c1c` en texto, `#dc2626` en dibujos |

En los dibujos se pueden usar otros colores, planos y con sentido: el agua azul, la hierba verde, el calor rojo. Para distinguir cosas, además del color hace falta una forma, un rótulo o un número, porque hay quien no distingue algunos colores.

## Letra

La letra depende del nivel y se pone sola. En un `canvas`, usa `FUENTE` o `rotulo()`, de `src/motor/lienzo.js`, en vez de escribir su nombre. Solo se usan estos tamaños:

| Tamaño | Para qué |
| --- | --- |
| .95rem | Letra pequeña, dentro de una pieza |
| 1rem | Texto normal |
| 1.1rem | Mensaje bajo la escena (`.dice`) |
| 1.25rem | Texto de una misión, preguntas |
| 1.5rem | Idea principal de la pestaña (`h2.lema`) |
| 2rem | Un número importante (`.cifra`) |
| 2.5rem | Letras o números que son la propia escena |

El título de la página mide 1.6rem (1.9rem en Primaria) y ya lo pone `<Simulador>`. En un dibujo de 960 de ancho, los rótulos van entre 18 y 24, en negrita. En el móvil, los rótulos pequeños crecen solos hasta un 45 % sobre su punto de anclaje: deja aire a su alrededor y no pegues dos rótulos.

## Espacios y esquinas

- Entre el dibujo y lo que tiene debajo, 14 o 16 px; entre botones pegados, 8 px.
- Las esquinas de escenas y paneles las pone el nivel. En las piezas propias de una página, 6 px, o 4 px si son pequeñas. Solo son redondos los círculos de verdad.
- Lo que se toca mide al menos 44 px de alto.
- Un mensaje que aparece y desaparece guarda su sitio, para que nada salte.

Estas clases ya están en `src/estilo.css`. Úsalas antes de escribir estilos nuevos:

| Clase | Para qué |
| --- | --- |
| `.mandos` | Fila de mandos bajo la escena |
| `.fila` | Botones pegados |
| `.doble` | Dos escenas, una al lado de la otra |
| `.nota` | Instrucción fija o aclaración, en gris |
| `.dice` | Lo que acaba de pasar |
| `.aviso` | Hueco para un `Message` |
| `.lema` y `.cifra` | Idea y número principales |

## Dibujos

- Planos, con formas sencillas y pocos detalles. Contornos oscuros solo si ayudan a separar piezas.
- Sin emojis del sistema: cambian en cada dispositivo. Para añadir animales, `herramientas/animales.mjs`.
- Sin imágenes de internet: la web funciona sin conexión.
- Si algo no está a escala o se ha simplificado, se dice en una `.nota`.
- El dibujo de la portada se hace con `lamina()`: un fondo de color y una sola idea que se reconozca en pequeño.

## Cómo se escribe

- De tú, en presente y con frases cortas: «Toca un planeta», no «El usuario deberá seleccionar un planeta».
- Las palabras habituales en España: «zumo», «patata», «nevera», «móvil», «paro». Sin dobles como «patata o papa», y sin expresiones que solo se usen en una región. «Coger» se evita si otro verbo suena natural, porque en buena parte de América es malsonante: «elegir», «tomar», «usar». Al lector se le habla de tú, nunca de «vosotros».
- Los ejemplos no dependen de una ciudad o de una región. Si algo vale solo para un país, como una ley o un impuesto, se dice cuál.
- Una idea por frase. Una palabra nueva se explica la primera vez que sale.
- «Actividad» o «actividad interactiva» vale para cualquier página y para hablar de todas. «Simulador» es solo la que imita algo real, como un circuito, un ecosistema o un mercado: se cambia algo y un modelo responde. Construir una figura, calcular, clasificar u ordenar es una actividad. Lo decide `simulador: true` en la ficha de cada página; en las carpetas y en el código, `simulador` vale para todas.
- La web se llama «Turboneurona», en una palabra. En el código se escribe `sitio.nombre`, de `sitio.config.js`.
- Los títulos y botones llevan mayúscula solo al principio: «Efecto invernadero».
- El error explica qué mirar: «No encaja. Vuelve a mirar las pistas», nunca «Incorrecto».
- El acierto cuenta algo: además de «¡Bien!», por qué.
- Números a la española: coma decimal, punto en los millares (`1.000`) menos en los años (`1492`), espacio antes de la unidad (`3,5 kg`, `40 %`). La función `numero()` de `src/motor/lienzo.js` lo hace.
- Comillas «así». Sin emojis en los textos.
- Los datos son de verdad y se comprueban antes de ponerlos.

**Por curso.** Cada curso añade algo al anterior; no repite lo mismo con otras palabras. En Primaria, por ejemplo: en 4.º, la idea con palabras de todos los días. En 5.º se añaden los nombres correctos y la causa. En 6.º, cómo se mide o se calcula, y casos que sorprenden. Los detalles de `mas5` se ven en 5.º y 6.º; los de `mas6`, solo en 6.º.

**Misiones.** Van de fácil a difícil. Cada una pide conseguir algo en la escena, no contestar de memoria. La pista ayuda sin dar la solución, y el logro explica qué se ha aprendido. Ninguna puede estar ya resuelta al entrar.

## Para todos

- Cada `Escena` y cada `Tablero` llevan una `etiqueta` que cuenta lo que se ve.
- Lo que se arrastra también se puede hacer tocando, con un mando o con el teclado.
- Los mensajes que cambian llevan `role="status"`.
- Las animaciones decorativas se quitan con `prefers-reduced-motion`.
- El sonido nunca empieza solo.

## Plantilla

Una actividad hecha con datos se crea con `npm run nuevo -- <nivel>/<tema> "<materia>"`. Las plantillas, con cada parte explicada, están en `herramientas/plantillas/`: `lab.js` y `taller.js`. En `Laboratorio.vue` y `Taller.vue` está todo lo que admiten.

En un `lab`, `muestra` es el estado que se dibuja en la portada; si no queda claro en pequeño, añade `dibujo: lamina(…)`.

### Con página propia

Una página completa que cumple la guía. Cópiala en `src/simuladores/<nivel>/<tema>/` y cambia el contenido.

`Muelle.vue`:

```vue
<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { MISIONES } from './misiones.js';

const MUELLES = [{ id: 2, nombre: 'Blando' }, { id: 1, nombre: 'Duro' }];
const E = reactive({ k: 2, peso: 3 });
const estira = computed(() => E.k * E.peso), y = computed(() => 150 + estira.value * 11);
const muelle = computed(() => `M480 40${Array.from({ length: 11 }, (_, i) => `L${i % 2 ? 450 : 510} ${40 + (i + 1) * (y.value - 40) / 12}`).join('')}L480 ${y.value}`);
</script>

<template>
  <Simulador titulo="El muelle" pestana="Medidas" :misiones="MISIONES" :estado="() => ({ ...E, estira })">
    <template #titular><Opciones v-model="E.k" :opciones="MUELLES" etiqueta="Muelle" /></template>
    <Tablero recorta :ancho="960" :alto="480" :etiqueta="`Un muelle estirado ${numero(estira)} centímetros`">
      <rect width="960" height="480" fill="#eaf4fb" /><rect x="330" y="24" width="300" height="16" fill="#475569" />
      <path :d="muelle" fill="none" stroke="#64748b" stroke-width="7" stroke-linejoin="round" />
      <rect x="430" :y="y" width="100" height="70" rx="4" fill="#d97706" />
      <text x="480" :y="y + 43" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">{{ E.peso }} kg</text>
    </Tablero>
    <p class="nota">Cambia el peso y mira cuánto se estira.</p>
    <div class="mandos">
      <Deslizador v-model="E.peso" nombre="Peso" :valor="`${E.peso} kg`" :min="0" :max="10" />
      <Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="E.k = 2; E.peso = 3" />
    </div>
    <template #principal>
      <p>Se ha estirado</p><p class="cifra">{{ numero(estira) }} cm</p>
      <Datos :filas="[['Peso', `${E.peso} kg`], ['Por cada kilo', `${E.k} cm`]]" />
    </template>
    <template #mas><h2>Para qué sirve</h2><p>Algunas básculas llevan un muelle dentro: miden cuánto se mueve para saber el peso.</p></template>
  </Simulador>
</template>
```

`misiones.js` (aquí van dos; en una página de verdad, de 4 a 6):

```js
export const MISIONES = [
  { texto: 'Estira el muelle 10 centímetros.', pista: 'Mira cuánto se estira por cada kilo.', logro: 'El doble de peso lo estira el doble.', prueba: s => s.estira === 10 },
  { texto: 'Con el muelle duro, estíralo más de 8 centímetros.', pista: 'El duro necesita más peso.', logro: 'Cada muelle se estira de una manera, y siempre igual.', prueba: s => s.k === 1 && s.estira > 8 },
];
```

`cursos.js`:

```js
export default {
  4: ['Si cuelgas algo de un muelle, se estira. Cuanto más pesa, más se estira.'],
  5: ['El peso tira del muelle hacia abajo y el muelle tira hacia arriba. Se para cuando las dos fuerzas son iguales.'],
  6: ['Lo que se estira un muelle es proporcional al peso: con el doble de peso, el doble. Si te pasas, se deforma y ya no vuelve a su sitio.'],
  mas5: [['Elástico', 'Un cuerpo es elástico si recupera su forma cuando dejas de tirar de él.']],
  mas6: [['Ley de Hooke', 'Robert Hooke descubrió en el siglo XVII que el estiramiento es proporcional a la fuerza.']],
};
```

`index.js`:

```js
import { lamina } from '../../../motor/dibujo.js';

export default { titulo: 'El muelle', curso: '5.º y 6.º', pagina: () => import('./Muelle.vue'),
  texto: 'Cuelga pesos de un muelle y descubre cuánto se estira.',
  dibujo: lamina('#eaf4fb', d => {
    d.linea([[80, 8], [90, 14], [70, 22], [90, 30], [70, 38], [80, 46]], '#64748b', 3);
    d.caja(62, 46, 36, 28, '#d97706', { r: 3 });
  }) };
```

## Antes de darla por terminada

- [ ] Usa las piezas de siempre y no repite estilos que ya están en `estilo.css`.
- [ ] Los botones se llaman como en la tabla, y solo el principal es azul.
- [ ] Se ve bien a 1366 px y a 390 px de ancho, sin desplazarse hacia los lados.
- [ ] Todas las misiones se pueden resolver y ninguna sale hecha al entrar.
- [ ] El detalle es el de su nivel, y no repite la actividad de otro.
- [ ] Hay explicación para cada curso y los datos están comprobados.
- [ ] `npm test` pasa sin fallos.
- [ ] Puesta al lado de otras dos páginas, parece de la misma web.
