<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { numero } from '../../../motor/lienzo.js';
import { PRODUCTOS, SECTORES } from './modelo.js';
import { MISIONES } from './misiones.js';

const baraja = l => {
  const a = [...l];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const E = reactive({
  que: 'pan',
  puestos: 0,
  mezcla: baraja(PRODUCTOS[0].pasos),
  sector: false,
  fallos: 0,
  aviso: null,
  hechos: [],
  perfectos: [],
  racha: 0,
  mejor: 0,
});
const prod = computed(() => PRODUCTOS.find(p => p.id === E.que)),
  hechos = computed(() => prod.value.pasos.slice(0, E.puestos)),
  ultimo = computed(() => hechos.value.at(-1)),
  fin = computed(() => E.puestos === prod.value.pasos.length && !E.sector);
const euros = c => `${numero(c / 100, 2)} €`,
  precio = computed(() => hechos.value.reduce((a, p) => a + p.suma, 0)),
  quedan = computed(() => E.mezcla.filter(p => !hechos.value.includes(p)));
function abre(id) {
  Object.assign(E, { que: id, puestos: 0, sector: false, fallos: 0, aviso: null });
  E.mezcla = baraja(prod.value.pasos);
}
function pon(p) {
  if (p.id === prod.value.pasos[E.puestos].id) {
    E.puestos++;
    E.sector = true;
    E.aviso = null;
  } else {
    E.fallos++;
    E.aviso = { tipo: 'warn', texto: `«${p.nombre}» va más tarde. ¿Qué tiene que pasar antes?` };
  }
}
function sector(n) {
  const p = ultimo.value;
  if (n !== p.s) {
    E.racha = 0;
    E.fallos++;
    E.aviso = { tipo: 'warn', texto: `No es del sector ${SECTORES[n].nombre.toLowerCase()}, que ${SECTORES[n].que}.` };
    return;
  }
  E.racha++;
  E.mejor = Math.max(E.mejor, E.racha);
  E.sector = false;
  E.aviso = { tipo: 'success', texto: `Sí: sector ${SECTORES[n].nombre.toLowerCase()}, ${SECTORES[n].que}.` };
  if (E.puestos === prod.value.pasos.length) {
    if (!E.hechos.includes(E.que)) E.hechos.push(E.que);
    if (!E.fallos && !E.perfectos.includes(E.que)) E.perfectos.push(E.que);
  }
}
</script>

<template>
  <Simulador
    titulo="Del campo a la mesa"
    pestana="El precio"
    :misiones="MISIONES"
    :estado="() => ({ hechos: [...E.hechos], perfectos: [...E.perfectos], racha: E.mejor, va: E.racha })"
  >
    <template #titular
      ><Opciones :model-value="E.que" :opciones="PRODUCTOS" etiqueta="Alimento" @update:model-value="abre"
    /></template>
    <ol class="camino">
      <li
        v-for="(p, i) in prod.pasos"
        :key="p.id"
        :class="{ vacio: i >= E.puestos }"
        :style="
          i < E.puestos && !(E.sector && i === E.puestos - 1)
            ? { '--c': SECTORES[p.s].color, '--f': SECTORES[p.s].fondo }
            : null
        "
      >
        <template v-if="i < E.puestos"
          ><strong>{{ p.nombre }}</strong
          ><span>{{ p.quien }}</span
          ><small v-if="!(E.sector && i === E.puestos - 1)"
            >Sector {{ SECTORES[p.s].nombre.toLowerCase() }}</small
          ></template
        ><template v-else>{{ i + 1 }}</template>
      </li>
    </ol>
    <div v-if="E.sector" class="zona">
      <h2>¿De qué sector es este trabajo: {{ ultimo.quien.toLowerCase() }}?</h2>
      <div class="botones">
        <Button v-for="(s, n) in SECTORES" :key="n" :label="s.nombre" severity="secondary" @click="sector(+n)" />
      </div>
    </div>
    <div v-else-if="!fin" class="zona">
      <h2>{{ E.puestos ? '¿Y después?' : '¿Por dónde empieza?' }}</h2>
      <div class="botones">
        <Button v-for="p in quedan" :key="p.id" :label="p.nombre" severity="secondary" @click="pon(p)" />
      </div>
    </div>
    <div v-else class="zona">
      <h2>¡Listo! {{ prod.una }} ha llegado a la mesa.</h2>
    </div>
    <div role="status" class="aviso">
      <Message v-if="E.aviso" :severity="E.aviso.tipo">{{ E.aviso.texto }}</Message>
    </div>
    <div class="mandos">
      <Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="abre(E.que)" />
    </div>
    <template #principal>
      <p>{{ prod.una }} cuesta ya</p>
      <p class="cifra">{{ euros(precio) }}</p>
      <div class="barra" aria-hidden="true">
        <span v-for="p in hechos" :key="p.id" :style="{ flexGrow: p.suma, background: SECTORES[p.s].color }"></span>
      </div>
      <Datos :filas="hechos.map(p => [p.quien, `+ ${euros(p.suma)}`])" />
      <p v-if="!hechos.length">Cada paso añade algo al precio.</p>
    </template>
    <template #mas
      ><h2>Los tres sectores</h2>
      <p v-for="s in SECTORES" :key="s.nombre">
        <strong>{{ s.nombre }}:</strong> {{ s.que }}.
      </p>
      <p class="nota">
        Los precios son inventados, para entender la idea. Los de verdad cambian según el lugar y el momento.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.camino {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
}
.camino li {
  display: flex;
  flex-direction: column;
  min-height: 122px;
  padding: 12px 14px;
  background: var(--f, #f1f5f9);
  border-left: 6px solid var(--c, #94a3b8);
  border-radius: 4px;
}
.camino span {
  color: var(--p-surface-700);
}
.camino small {
  margin-top: auto;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--c);
}
.camino .vacio {
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: var(--p-surface-500);
  background: none;
  border: 2px dashed var(--p-surface-300);
}
.zona {
  margin-top: 20px;
}
.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}
.barra {
  display: flex;
  gap: 2px;
  height: 22px;
  margin: 10px 0;
}
.barra span {
  flex-basis: 0;
}
@media (max-width: 640px) {
  .camino {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
