<script setup>
import { computed, reactive } from 'vue';
import { CAPAS, COLS, FILAS, HERRAMIENTAS, OBJETOS, PRIMERO, yacimiento } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({
  util: 'paletin',
  sitio: PRIMERO,
  tierra: {},
  rotos: [],
  horas: 0,
  dice: 'Elige una herramienta y toca un cuadro de la capa de arriba.',
  sel: null,
  aciertos: 0,
  n: 0,
});
const W = 112,
  H = 116,
  X = 32,
  Y = 90,
  obj = id => OBJETOS.find(o => o.id === id),
  est = (c, f) => E.tierra[`${c}-${f}`] ?? 0;
const cuadros = Array.from({ length: COLS * FILAS }, (_, i) => ({
  c: i % COLS,
  f: Math.floor(i / COLS),
  id: `${i % COLS}-${Math.floor(i / COLS)}`,
}));
const sacados = computed(() => cuadros.filter(q => E.sitio[q.id] && est(q.c, q.f) === 2).map(q => E.sitio[q.id])),
  enteros = computed(() => sacados.value.filter(o => !E.rotos.includes(o)));
const fondo = computed(() => Math.max(0, ...cuadros.filter(q => est(q.c, q.f) === 2).map(q => q.f + 1))),
  sel = computed(() => obj(E.sel));
function toca({ c, f, id }) {
  const o = obj(E.sitio[id]),
    e = est(c, f),
    u = HERRAMIENTAS.find(h => h.id === E.util);
  if (e === 2) {
    if (o) {
      E.sel = o.id;
      E.dice = E.rotos.includes(o.id) ? `${o.nombre}. Está roto.` : `${o.nombre}. ${o.dice}`;
    }
    return;
  }
  if (f && est(c, f - 1) !== 2) {
    E.dice = 'Primero hay que quitar la tierra de encima.';
    return;
  }
  if (u.id === 'brocha' && !e) {
    E.dice = 'La tierra está dura. La brocha sirve para el final, cuando el objeto ya asoma.';
    return;
  }
  E.horas += u.horas;
  if (!o) {
    E.tierra[id] = 2;
    E.dice = 'Aquí no había nada.';
    return;
  }
  if (u.id === 'brocha') {
    E.tierra[id] = 2;
    E.sel = o.id;
    E.dice = `¡Has encontrado algo! ${o.nombre}. ${o.dice}`;
  } else if (u.id === 'paletin' && !e) {
    E.tierra[id] = 1;
    E.dice = 'Asoma algo. Termina de limpiarlo con la brocha.';
  } else {
    E.tierra[id] = 2;
    E.rotos.push(o.id);
    E.sel = o.id;
    E.dice = `¡Crac! Se ha roto: ${o.nombre.toLowerCase()}. Cerca de un objeto hay que ir con cuidado.`;
  }
}
function otro() {
  Object.assign(E, {
    sitio: yacimiento(Math.random),
    tierra: {},
    rotos: [],
    horas: 0,
    sel: null,
    dice: 'Un yacimiento nuevo. Los objetos están en otros sitios.',
  });
}
const duda = computed(() => {
  const l = sacados.value.map(obj);
  if (l.length < 2) return null;
  const a = l[E.n % l.length],
    b = l.find((o, i) => o.capa !== a.capa && i >= E.n % 2) ?? l.find(o => o.capa !== a.capa);
  if (!b || E.n % 2)
    return {
      p: `¿De qué época es: ${a.nombre.toLowerCase()}?`,
      o: CAPAS.map(c => c.nombre),
      c: CAPAS[a.capa].nombre,
      x: `Estaba en la capa ${a.capa + 1}, ${CAPAS[a.capa].hace}.`,
    };
  const v = a.capa > b.capa ? a : b;
  return { p: '¿Cuál es más antiguo?', o: [a.nombre, b.nombre], c: v.nombre, x: 'Estaba en una capa más profunda.' };
});
</script>

<template>
  <Simulador
    titulo="Excavación arqueológica"
    pestana="El hallazgo"
    :misiones="MISIONES"
    :estado="() => ({ enteros: [...enteros], fondo, aciertos: E.aciertos })"
  >
    <template #titular><Opciones v-model="E.util" :opciones="HERRAMIENTAS" etiqueta="Herramienta" /></template>
    <Tablero recorta :ancho="960" :alto="560" etiqueta="Corte del terreno con cuatro capas">
      <rect width="960" height="560" fill="#dbeafe" /><rect y="84" width="960" height="8" fill="#4d7c0f" /><rect
        y="90"
        width="960"
        height="470"
        fill="#4a3a2e"
      />
      <g
        v-for="q in cuadros"
        :key="q.id"
        role="button"
        tabindex="0"
        :aria-label="`Columna ${q.c + 1}, capa ${q.f + 1}`"
        class="cuadro"
        @click="toca(q)"
        @keydown.enter="toca(q)"
      >
        <rect
          :x="X + q.c * W"
          :y="Y + q.f * H"
          :width="W"
          :height="H"
          :fill="est(q.c, q.f) === 2 ? '#efe6d8' : CAPAS[q.f].color"
          stroke="#3b2d22"
          stroke-width="1.500"
          :stroke-opacity="est(q.c, q.f) === 2 ? 0.2 : 0.6"
        />
        <g v-if="est(q.c, q.f) < 2" :transform="`translate(${X + q.c * W},${Y + q.f * H})`"
          ><path
            d="M18 24h12M70 40h16M30 88h14M80 92h10"
            stroke="#3b2d22"
            stroke-opacity=".35"
            stroke-width="4"
            stroke-linecap="round" /><path
            v-if="E.sitio[q.id] && !est(q.c, q.f)"
            d="M44 50h.1M58 42h.1M66 60h.1M50 66h.1M38 60h.1"
            stroke="#fdf3dc"
            stroke-width="7"
            stroke-linecap="round"
        /></g>
        <g
          v-if="E.sitio[q.id] && est(q.c, q.f)"
          :transform="`translate(${X + (q.c + 0.5) * W},${Y + (q.f + 0.5) * H}) scale(1.35)`"
          ><g v-if="!E.rotos.includes(E.sitio[q.id])" v-html="obj(E.sitio[q.id]).d" /><g v-else
            ><g transform="translate(-6,-3) rotate(-14)" opacity=".75" v-html="obj(E.sitio[q.id]).d" /><path
              d="M-22 -26L-4 -8L-10 4L8 14L2 32"
              fill="none"
              stroke="#efe6d8"
              stroke-width="8" /></g
          ><path v-if="est(q.c, q.f) === 1" d="M-36 2Q-18 -10 0 2T36 2V36H-36z" :fill="CAPAS[q.f].color"
        /></g>
        <rect
          v-if="E.sel && E.sitio[q.id] === E.sel"
          :x="X + q.c * W + 4"
          :y="Y + q.f * H + 4"
          :width="W - 8"
          :height="H - 8"
          fill="none"
          stroke="#0369a1"
          stroke-width="4"
        />
      </g>
      <text x="32" y="56" font-size="24" font-weight="700" fill="#1e293b"
        >Arriba, lo más nuevo. Abajo, lo más antiguo.</text
      >
    </Tablero>
    <p class="dice" role="status">{{ E.dice }}</p>
    <div class="mandos"><Button label="Otro yacimiento" icon="pi pi-refresh" severity="secondary" @click="otro" /></div>
    <template #principal>
      <template v-if="sel"
        ><h2 class="lema">{{ sel.nombre }}</h2>
        <p>
          <strong>{{ CAPAS[sel.capa].nombre }}</strong>, {{ CAPAS[sel.capa].hace }}.
        </p>
        <p>{{ sel.dice }}</p></template
      >
      <p v-else>Aún no has encontrado nada. Busca los puntitos claros en la tierra.</p>
      <Datos
        :filas="[
          ['Objetos enteros', `${enteros.length} de 8`],
          ['Rotos', E.rotos.length],
          ['Horas de trabajo', E.horas],
        ]"
      />
      <Respuesta
        v-if="duda"
        class="sep"
        :clave="`${E.n}-${sacados.length}`"
        :pregunta="duda.p"
        :opciones="duda.o.map(t => ({ id: t, nombre: t }))"
        :correcta="duda.c"
        :explica="duda.x"
        falla="Fíjate en la profundidad."
        @acierto="E.aciertos++"
      />
      <Button v-if="duda" class="sep" label="Otra pregunta" severity="secondary" @click="E.n++" />
    </template>
    <template #mas
      ><h2>Para qué sirve cada herramienta</h2>
      <p>La pala es rápida, pero rompe. El paletín descubre el objeto y la brocha lo termina de limpiar.</p>
      <p class="nota">
        En un yacimiento real las capas no son tan rectas, y a veces una obra o un animal las mezcla. Todo se dibuja y
        se fotografía antes de moverlo.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.cuadro {
  cursor: pointer;
}
.cuadro:hover > rect:first-child {
  filter: brightness(1.08);
}
.sep {
  margin-top: 16px;
}
</style>
