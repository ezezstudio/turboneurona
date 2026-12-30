<!-- Este archivo lo escribe «npm run biblioteca». Para cambiarlo, cambia los comentarios de las piezas o docs/ejemplos/. -->

# Biblioteca de componentes

Las piezas con las que se hacen las actividades, con su código para copiar. Los pasos para crear una están en [CONTRIBUTING.md](../CONTRIBUTING.md), y el aspecto que tiene que tener, en la [guía de estilo](../GUIA-DE-ESTILO.md).

Para tocarlas en vez de verlas, ejecuta `npm run dev` y abre `/docs/ejemplos/galeria.html`.

- **[Un `lab`](#un-lab):** un dibujo con mandos. Funciones para dibujar: [`rect`](#formas-básicas) · [`circ`](#formas-básicas) · [`elipse`](#formas-básicas) · [`segmento`](#líneas-y-figuras-con-varios-puntos) · [`linea`](#líneas-y-figuras-con-varios-puntos) · [`poli`](#líneas-y-figuras-con-varios-puntos) · [`camino`](#curvas-con-las-órdenes-de-svg) · [`texto`](#rótulos-el-último-dato-dice-qué-parte-del-texto-está-en-ese-punto) · [`rotulo`](#un-rótulo-con-borde-blanco-para-escribir-encima-de-otras-cosas) · [`flecha`](#flechas-para-fuerzas-y-sentidos) · [`muelle`](#muelles-y-sectores) · [`sector`](#muelles-y-sectores) · [`serie`](#repetir-y-girar) · [`gira`](#repetir-y-girar) · [`grafica`](#gráficas-con-x-e-y-se-colocan-cosas-encima)
- **[Un `taller`](#un-taller):** varias actividades. Tipos: [`analiza`](#actividad-analiza) · [`clasifica`](#actividad-clasifica) · [`compone`](#actividad-compone) · [`decide`](#actividad-decide) · [`ordena`](#actividad-ordena) · [`responde`](#actividad-responde) · [`senala`](#actividad-senala)
- **[Componentes](#componentes)** para páginas propias: [`Animal`](#animal) · [`Clasifica`](#clasifica) · [`Climograma`](#climograma) · [`Datos`](#datos) · [`Deslizador`](#deslizador) · [`Escena`](#escena) · [`Escucha`](#escucha) · [`Muestra`](#muestra) · [`Opciones`](#opciones) · [`Paso`](#paso) · [`Respuesta`](#respuesta) · [`Subraya`](#subraya) · [`Tablero`](#tablero)

## Un `lab`

Es la forma normal de hacer una actividad. `npm run nuevo` crea una completa, con cada parte explicada.

```text
Página de un simulador que se describe con datos. El objeto `lab` va en su index.js:
  inicio      estado al entrar
  mandos      ['id', 'Nombre', mínimo, máximo, paso, unidad | v => texto, condición?], { id, nombre, opciones: [[id, nombre]] } o { boton, icono, hace(E), principal?, si?, no? }
  titular     un mando de opciones que va junto al título (opcional)
  calcula(E)  lo que sale de las cuentas; se junta con el estado para dibujar y para las misiones
  dibuja(s)   el dibujo, como texto SVG de 960 × alto, con las funciones de motor/trazos.js
  anima(E, segundos)  si algo se mueve; con `continuo` lleva además un botón de pausa
  toca(E, x, y), mueve(E, pieza, x, y), pulsa(E, x, y)  si el dibujo se toca
  etiqueta(s), nota, dice(s)  descripción del dibujo, instrucción fija y mensaje de lo que pasa
  oye(s)      frase en inglés que se puede escuchar (opcional)
  panel(s, curso)  primera pestaña: { lema, cifra: [rótulo, valor], texto, datos }
  misiones    [texto, pista, logro, prueba(s)]
```

Las funciones para dibujar se importan de `src/motor/trazos.js`. Cada una devuelve un trozo de SVG, y se suman.

### Formas básicas

![Formas básicas](imagenes/dibujo-formas.png)

```js
rect(120, 50, 160, 100, AZUL, { r: 6 }) + circ(480, 100, 55, NARANJA) + elipse(740, 100, 100, 45, VERDE)
```

### Bordes, transparencia y líneas de puntos

![Bordes, transparencia y líneas de puntos](imagenes/dibujo-opciones.png)

```js
rect(120, 50, 160, 100, AGUA, { trazo: AZUL, g: 5 }) +
circ(440, 100, 55, NARANJA, { op: 0.4 }) +
circ(500, 100, 55, NARANJA, { op: 0.4 }) +
rect(660, 50, 160, 100, 'none', { trazo: GRIS, guion: true })
```

### Líneas y figuras con varios puntos

![Líneas y figuras con varios puntos](imagenes/dibujo-puntos.png)

```js
segmento(100, 150, 280, 50, TINTA, 4) +
linea([[380, 150], [440, 60], [500, 130], [560, 50]], ROJO, 5) +
poli([[660, 150], [750, 40], [840, 150]], MORADO)
```

### Curvas, con las órdenes de SVG

![Curvas, con las órdenes de SVG](imagenes/dibujo-curva.png)

```js
camino('M200 150C350 -50 600 250 760 50', 'none', { trazo: AZUL, g: 6 })
```

### Rótulos: el último dato dice qué parte del texto está en ese punto

![Rótulos: el último dato dice qué parte del texto está en ese punto](imagenes/dibujo-rotulos.png)

```js
segmento(480, 20, 480, 180, GRIS, 2, { guion: true }) +
texto('empieza aquí', 480, 60, 22, TINTA, 'start') +
texto('centrado', 480, 110, 22, AZUL) +
texto('acaba aquí', 480, 160, 22, TINTA, 'end')
```

### Un rótulo con borde blanco, para escribir encima de otras cosas

![Un rótulo con borde blanco, para escribir encima de otras cosas](imagenes/dibujo-encima.png)

```js
segmento(200, 105, 760, 105, ROJO, 8) + rotulo('se lee bien', 480, 112, 26)
```

### Flechas, para fuerzas y sentidos

![Flechas, para fuerzas y sentidos](imagenes/dibujo-flechas.png)

```js
flecha(200, 100, 380, 100, ROJO, 6, 'peso') + flecha(700, 170, 700, 60, AZUL, 6, 'empuje')
```

### Muelles y sectores

![Muelles y sectores](imagenes/dibujo-piezas.png)

```js
muelle(120, 100, 420, 100, GRIS) + sector(700, 100, 80, 0, 90, NARANJA) + sector(700, 100, 80, 90, 360, AZUL)
```

### Repetir y girar

![Repetir y girar](imagenes/dibujo-repetir.png)

```js
serie(6, i => circ(120 + i * 60, 100, 22, COLORES[i])) + gira(30, 740, 100, rect(660, 70, 160, 60, VERDE))
```

### Gráficas. Con X e Y se colocan cosas encima

![Gráficas. Con X e Y se colocan cosas encima](imagenes/dibujo-curvas.png)

```js
{
const g = grafica({
  x: 120,
  y: 30,
  w: 720,
  h: 120,
  ejeX: [0, 10, 2, 'tiempo (s)'],
  ejeY: [0, 50, 25, 'velocidad (m/s)'],
  curvas: [{ f: t => 5 * t }],
  puntos: [[6, 30, ROJO]],
});
return g + segmento(g.X(6), g.Y(30), g.X(6), g.Y(0), ROJO, 2, { guion: true });
}
```

## Un `taller`

```text
Página con varias actividades de palabras, fechas o decisiones que se describen con datos. El objeto `taller` va en su index.js:
  retos: [{ nombre, tipo, pide, mision: [texto, pista, logro], texto?, ayuda?: [[nombre, valor]], … }]
Según el tipo, cada reto lleva además:
  clasifica  cajas: [[id, nombre, texto?]], cosas: [[nombre, caja, porqué, pista?]]
  ordena     cosas: [[nombre, detalle]], ya en su orden
  compone    frases: [{ pide, piezas: [], sobran?: [], junta?, vale?: [], explica }]
  analiza    etiquetas: [[id, nombre]], textos: [[[trozo, etiqueta | null, porqué?], …]]
  responde   preguntas: [{ p, ops: [la correcta, …], explica, falla?, dibujo?, cita?, oye? }], con el texto que hay que leer en `cita`
  senala     puntos: [[nombre, x, y, porqué]], dibujo (SVG) o mapa: [oeste, norte, este, sur], alto?
  decide     medidores: [[id, nombre, inicio]], pasos: [{ texto, ops: [[qué hago, { id: cambio }, qué pasa]] }], meta(m), fin(m)
En Inglés, `oye: true` en un reto de componer o señalar, o `oye: 'frase'` en una pregunta, pone un botón para escucharlo.
```

Cada actividad es un objeto de la lista `retos`. Se pueden mezclar tipos.

### Actividad analiza

![Actividad de tipo analiza](imagenes/actividad-analiza.png)

```js
export default {
  nombre: 'Sujeto y predicado',
  tipo: 'analiza',
  mision: ['Marca las dos partes.', 'Busca primero el verbo.', 'El verbo es el núcleo del predicado.'],
  etiquetas: [
    ['s', 'Sujeto'],
    ['p', 'Predicado'],
  ],
  /* Cada trozo: [texto, etiqueta o null, por qué] */
  textos: [
    [
      ['Mi hermana', 's', 'Concuerda con «juega».'],
      ['juega al ajedrez', 'p', 'Lleva el verbo.'],
      ['.', null],
    ],
  ],
};
```

### Actividad clasifica

![Actividad de tipo clasifica](imagenes/actividad-clasifica.png)

```js
export default {
  nombre: 'Divisibles',
  tipo: 'clasifica',
  mision: ['Separa los múltiplos de 3.', 'Suma las cifras.', 'Si las cifras suman un múltiplo de 3, el número lo es.'],
  cajas: [
    ['si', 'Múltiplo de 3'],
    ['no', 'No lo es'],
  ],
  cosas: [
    ['27', 'si', '2 + 7 = 9.'],
    ['41', 'no', '4 + 1 = 5.'],
    ['111', 'si', '1 + 1 + 1 = 3.', 'Suma sus tres cifras.'],
  ],
};
```

### Actividad compone

![Actividad de tipo compone](imagenes/actividad-compone.png)

```js
export default {
  nombre: 'En inglés',
  tipo: 'compone',
  mision: ['Construye la frase.', 'El sujeto va primero.', 'En inglés el sujeto casi nunca se calla.'],
  frases: [
    {
      pide: 'Ella bebe leche.',
      piezas: ['She', 'drinks', 'milk'],
      sobran: ['drink'],
      explica: 'Con she, el verbo lleva una -s.',
    },
  ],
};
```

### Actividad decide

![Actividad de tipo decide](imagenes/actividad-decide.png)

```js
export default {
  nombre: 'La paga',
  tipo: 'decide',
  mision: [
    'Llega al final con ahorros.',
    'Compara lo que cuesta y lo que te aporta.',
    'Gastar no es malo si lo decides tú.',
  ],
  medidores: [
    ['ahorro', 'Ahorro', 40],
    ['animo', 'Ánimo', 50],
  ],
  pasos: [
    {
      texto: 'Es sábado y tus amigos van al cine.',
      /* [qué hago, cuánto cambia cada medidor, qué pasa] */
      ops: [
        ['Voy', { ahorro: -20, animo: 20 }, 'Lo pasas muy bien.'],
        ['Propongo ir al parque', { animo: 15 }, 'Os divertís sin gastar.'],
      ],
    },
  ],
  meta: m => m.ahorro >= 30 && m.animo >= 50,
  fin: m => (m.ahorro >= 30 ? 'Has guardado para otro día.' : 'Te has quedado casi sin nada.'),
};
```

### Actividad ordena

![Actividad de tipo ordena](imagenes/actividad-ordena.png)

```js
export default {
  nombre: 'De más corto a más largo',
  tipo: 'ordena',
  pide: 'Toca las longitudes de menor a mayor.',
  mision: ['Ordena cuatro longitudes.', 'Pásalas todas a metros.', 'Con la misma unidad, comparar es fácil.'],
  /* Ya en su orden: la página las baraja */
  cosas: [
    ['50 mm', '0,05 m'],
    ['20 cm', '0,2 m'],
    ['3 m', '3 m'],
    ['1 km', '1.000 m'],
  ],
};
```

### Actividad responde

![Actividad de tipo responde](imagenes/actividad-responde.png)

```js
export default {
  nombre: 'Capitales',
  tipo: 'responde',
  mision: ['Acierta la capital.', 'No es la ciudad más poblada.', 'Muchas capitales no son la ciudad más grande.'],
  preguntas: [
    {
      p: '¿Cuál es la capital de Australia?',
      /* La primera es la correcta: la página las baraja */
      ops: ['Camberra', 'Sídney', 'Melbourne'],
      explica: 'Se construyó para ser la capital.',
    },
  ],
};
```

### Actividad senala

![Actividad de tipo senala](imagenes/actividad-senala.png)

```js
import { AZUL, circ, rect } from '../../../motor/trazos.js';

export default {
  nombre: 'El sistema solar',
  tipo: 'senala',
  mision: ['Señala los planetas.', 'Fíjate en el orden.', 'Mercurio es el más cercano al Sol.'],
  alto: 300,
  dibujo:
    rect(0, 0, 960, 300, '#0f172a') +
    circ(0, 150, 90, '#fbbf24') +
    circ(330, 150, 16, '#94a3b8') +
    circ(620, 150, 30, AZUL),
  /* [nombre, x, y, por qué] */
  puntos: [
    ['Mercurio', 330, 210, 'Es el primero.'],
    ['Tierra', 620, 220, 'Es el tercero.'],
  ],
};
```

## Componentes

Para las páginas propias, las que no caben en un `lab` ni en un `taller`. Los que no se importan en el ejemplo están disponibles en todas partes.

### Animal

```text
Animal o planta dibujado, igual en todos los dispositivos. Dentro de otro SVG, colócalo con x, y, width y height.
```

Datos que recibe: `id`.

![Ejemplo de Animal](imagenes/componente-animal.png)

```vue
<script setup>
import Animal from '../../../componentes/Animal.vue';
</script>

<template>
  <Animal id="hierba" style="width: 90px" />
</template>
```

### Clasifica

```text
Cosas que se reparten en cajas. Se arrastra la ficha a su caja, o se toca la ficha y luego la caja.
cosas = [{ id, nombre, caja, porque }]; cajas = [{ id, nombre, color, texto? }].
Emite cambio({ bien, mal, faltan, puestas }). El slot #cosa recibe cada cosa, para dibujarla.
```

Datos que recibe: `cosas`, `cajas`.

![Ejemplo de Clasifica](imagenes/componente-clasifica.png)

```vue
<script setup>
const CAJAS = [
  { id: 'v', nombre: 'Vertebrados', color: '#0369a1', texto: 'tienen columna' },
  { id: 'i', nombre: 'Invertebrados', color: '#d97706' },
];
const ANIMALES = [
  { id: 1, nombre: 'Rana', caja: 'v', porque: 'es un anfibio, y tiene columna.' },
  { id: 2, nombre: 'Pulpo', caja: 'i', porque: 'es un molusco, sin huesos.' },
  { id: 3, nombre: 'Abeja', caja: 'i', porque: 'es un insecto.' },
];
</script>

<template>
  <Clasifica :cosas="ANIMALES" :cajas="CAJAS" />
</template>
```

### Climograma

```text
Climograma escolar: barras de lluvia y línea de temperatura. La escala de la lluvia
es el doble que la de la temperatura (P = 2T), como en los libros de texto.
```

Datos que recibe: `t`, `p`, `titulo`, `tope`, `marca`.

![Ejemplo de Climograma](imagenes/componente-climograma.png)

```vue
<script setup>
import { CIUDADES } from '../../../datos/climas.js';

/* t y p: temperatura en °C y lluvia en mm, de enero a diciembre */
const [lugar] = CIUDADES;
</script>

<template>
  <Climograma :t="lugar.t" :p="lugar.p" :titulo="lugar.nombre" />
</template>
```

### Datos

```text
Lista de datos: [[nombre, valor], ...]
```

Datos que recibe: `filas`.

![Ejemplo de Datos](imagenes/componente-datos.png)

```vue
<template>
  <Datos
    :filas="[
      ['Fuerza', '1,96 N'],
      ['Alargamiento', '7,8 cm'],
    ]"
  />
</template>
```

### Deslizador

```text
Deslizador de PrimeVue con su nombre y su valor en palabras.
```

Datos que recibe: `nombre`, `valor`, `min`, `max`, `step`, `modelValue`.

![Ejemplo de Deslizador](imagenes/componente-deslizador.png)

```vue
<script setup>
import { ref } from 'vue';

const masa = ref(200);
</script>

<template>
  <Deslizador v-model="masa" nombre="Masa" :valor="`${masa} g`" :min="0" :max="500" :step="50" />
</template>
```

### Escena

```text
Canvas que se vuelve a pintar solo cuando cambia algo de lo que lee `pinta`.
pinta(ctx, ancho, alto)
agarra = { toca(x, y, w, h) -> bool, mueve(x, y, dx, dy, w, h) } para arrastrar cosas
@pulsa(x, y, w, h) al hacer clic
```

Datos que recibe: `pinta`, `etiqueta`, `agarra`, `alto`.

![Ejemplo de Escena](imagenes/componente-escena.png)

```vue
<script setup>
import { ref } from 'vue';
import { useReloj } from '../../../motor/usos.js';

const t = ref(0);
useReloj(segundos => {
  t.value += segundos;
});
/* Se repinta sola cuando cambia `t`, porque la lee */
function pinta(ctx, ancho, alto) {
  ctx.fillStyle = '#e0f2fe';
  ctx.fillRect(0, 0, ancho, alto);
  ctx.strokeStyle = '#0369a1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let x = 0; x <= ancho; x += 4) ctx.lineTo(x, alto / 2 + 40 * Math.sin(x / 40 - t.value * 3));
  ctx.stroke();
}
</script>

<template>
  <Escena :pinta="pinta" alto="200px" etiqueta="Una onda que avanza" />
</template>
```

### Escucha

```text
Botón que lee una frase en inglés. Si el dispositivo no tiene voz en inglés, no sale.
```

Datos que recibe: `texto`.

![Ejemplo de Escucha](imagenes/componente-escucha.png)

```vue
<script setup>
import Escucha from '../../../componentes/Escucha.vue';
</script>

<template>
  <p>Where is the library?</p>
  <Escucha texto="Where is the library?" />
  <p class="nota">El botón sale solo si el dispositivo tiene una voz en inglés.</p>
</template>
```

### Muestra

```text
Un dibujo con sus mandos, suelto, sin pestañas ni misiones. Para probar algo en mitad de un texto.
Se describe como un `lab` pequeño: { inicio, mandos, calcula?, dibuja, etiqueta, dice?, alto? }.
```

Datos que recibe: `lab`.

![Ejemplo de Muestra](imagenes/componente-muestra.png)

```vue
<script setup>
import Muestra from '../../../componentes/Muestra.vue';
import { AZUL, circ, rect } from '../../../motor/trazos.js';

const lab = {
  inicio: { r: 60 },
  mandos: [['r', 'Radio', 20, 120, 10, 'px']],
  alto: 280,
  etiqueta: s => `Círculo de radio ${s.r}`,
  dibuja: s => rect(0, 0, 960, 280, '#f8fafc') + circ(480, 140, s.r, AZUL),
};
</script>

<template>
  <Muestra :lab="lab" />
</template>
```

### Opciones

```text
Botones para elegir una opción entre varias: [{ id, nombre, hecho? }]. Es la única forma de elegir en toda la web:
los botones sueltos son para hacer cosas. Con `hecho`, la opción lleva una marca.
```

Datos que recibe: `opciones`, `etiqueta`, `modelValue`.

![Ejemplo de Opciones](imagenes/componente-opciones.png)

```vue
<script setup>
import { ref } from 'vue';

const PLANETAS = [
  { id: 'luna', nombre: 'Luna' },
  { id: 'tierra', nombre: 'Tierra', hecho: true },
  { id: 'marte', nombre: 'Marte' },
];
const planeta = ref('luna');
</script>

<template>
  <Opciones v-model="planeta" :opciones="PLANETAS" etiqueta="Planeta" />
</template>
```

### Paso

```text
Número con botones de menos y más.
```

Datos que recibe: `nombre`, `min`, `max`, `decimales`, `salto`, `modelValue`.

![Ejemplo de Paso](imagenes/componente-paso.png)

```vue
<script setup>
import { ref } from 'vue';

const filas = ref(3);
</script>

<template>
  <Paso v-model="filas" nombre="Filas" :min="1" :max="10" />
</template>
```

### Respuesta

```text
Pregunta con botones: dice al momento si se acierta y deja volver a intentarlo.
opciones = [{ id, nombre }]; correcta = id; explica = texto al acertar; falla = texto (o función del id) al fallar.
Se reinicia sola cuando cambia `clave`. Emite acierto y fallo(id).
```

Datos que recibe: `pregunta`, `opciones`, `correcta`, `explica`, `falla`, `clave`.

![Ejemplo de Respuesta](imagenes/componente-respuesta.png)

```vue
<template>
  <Respuesta
    pregunta="¿Qué gas toman las plantas para la fotosíntesis?"
    :opciones="[
      { id: 'o2', nombre: 'Oxígeno' },
      { id: 'co2', nombre: 'Dióxido de carbono' },
      { id: 'n2', nombre: 'Nitrógeno' },
    ]"
    correcta="co2"
    explica="Con él, agua y luz fabrican azúcar, y sueltan oxígeno."
    falla="Ese no. Piensa en el gas que soltamos al respirar."
  />
</template>
```

### Subraya

```text
Texto en el que se tocan trozos. trozos = [{ t, ... }]; marcados = { índice: 'bien' | 'mal' }. Emite toca(índice).
```

Datos que recibe: `trozos`, `marcados`, `etiqueta`.

![Ejemplo de Subraya](imagenes/componente-subraya.png)

```vue
<script setup>
import { ref } from 'vue';
import Subraya from '../../../componentes/Subraya.vue';

const TROZOS = [{ t: 'El perro' }, { t: 'corre', verbo: true }, { t: 'por el parque' }];
const marcados = ref({});
const marca = i => {
  marcados.value = { ...marcados.value, [i]: TROZOS[i].verbo ? 'bien' : 'mal' };
};
</script>

<template>
  <p>Toca el verbo.</p>
  <Subraya :trozos="TROZOS" :marcados="marcados" etiqueta="Frase" @toca="marca" />
</template>
```

### Tablero

```text
Dibujo SVG con coordenadas propias (ancho × alto) y piezas que se arrastran.
toca(x, y) devuelve qué pieza hay ahí, o null; mueve(pieza, x, y) la mueve.
recorta: no deja que el dibujo se salga de sus límites.
@pulsa(x, y) al tocar sin arrastrar.
```

Datos que recibe: `ancho`, `alto`, `etiqueta`, `toca`, `mueve`, `recorta`.

![Ejemplo de Tablero](imagenes/componente-tablero.png)

```vue
<script setup>
import { reactive } from 'vue';
import { limita } from '../../../motor/usos.js';

const p = reactive({ x: 480, y: 150 });
/* Qué pieza hay en ese punto, o null */
const toca = (x, y) => (Math.hypot(x - p.x, y - p.y) < 60 ? 'bola' : null);
function mueve(pieza, x, y) {
  p.x = limita(x, 40, 920);
  p.y = limita(y, 40, 260);
}
</script>

<template>
  <Tablero recorta :ancho="960" :alto="300" etiqueta="Una bola que se arrastra" :toca="toca" :mueve="mueve">
    <rect width="960" height="300" fill="#f8fafc" />
    <circle class="asa" :cx="p.x" :cy="p.y" r="36" stroke-width="6" />
  </Tablero>
  <p class="nota">Arrastra la bola.</p>
</template>
```
