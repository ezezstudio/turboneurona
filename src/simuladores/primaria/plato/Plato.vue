<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { BEBIDAS, COMIDA, POSTRES, TIPOS, valora } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ plato: ['pasta', 'pasta', 'salchicha'], postre: 'tarta', bebida: 'refresco', menus: [] });
const v = computed(() => valora(E.plato, E.postre, E.bebida)),
  de = id => COMIDA.find(c => c.id === id),
  MAX = 6;
const clave = computed(() => [...E.plato].sort().join()),
  repetido = computed(() => E.menus.some(m => m.clave === clave.value));
const orden = ['verdura', 'cereal', 'proteina', 'extra'];
/* Cada ración es un trozo del plato; las del mismo tipo van juntas */
const trozos = computed(() => {
  const l = E.plato
      .map((id, k) => ({ id, k, ...de(id) }))
      .sort((a, b) => orden.indexOf(a.tipo) - orden.indexOf(b.tipo)),
    n = l.length;
  return l.map((q, i) => {
    const a = Math.PI / 2 + (i / n) * 6.2832,
      b = a + 6.2832 / n,
      m = (a + b) / 2,
      r = 150;
    return {
      ...q,
      d:
        n === 1
          ? 'M-150 0a150 150 0 1 0 300 0a150 150 0 1 0 -300 0z'
          : `M0 0L${r * Math.cos(a)} ${r * Math.sin(a)}A${r} ${r} 0 ${n < 2 ? 1 : 0} 1 ${r * Math.cos(b)} ${r * Math.sin(b)}z`,
      x: n === 1 ? 0 : 96 * Math.cos(m),
      y: n === 1 ? 0 : 96 * Math.sin(m),
    };
  });
});
const quita = k => {
  E.plato = E.plato.filter((_, i) => i !== k);
};
</script>

<template>
  <Simulador
    titulo="Un plato saludable"
    pestana="Tu menú"
    :misiones="MISIONES"
    :estado="() => ({ n: E.plato.length, plato: [...E.plato], p: v.p, bien: v.bien, menus: E.menus.length })"
  >
    <div class="mesa">
      <svg viewBox="-200 -200 400 400" role="group" aria-label="Tu plato">
        <circle r="190" fill="#fff" stroke="#cbd5e1" stroke-width="4" />
        <circle r="158" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2" />
        <g
          v-for="t in trozos"
          :key="t.k"
          role="button"
          tabindex="0"
          :aria-label="`Quitar ${t.nombre}`"
          @click="quita(t.k)"
          @keydown.enter="quita(t.k)"
          class="trozo"
        >
          <path :d="t.d" :fill="TIPOS[t.tipo].color" stroke="#fff" stroke-width="4" />
          <text :x="t.x" :y="t.y" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">
            <tspan v-for="(w, i) in t.nombre.split(' ')" :key="i" :x="t.x" :dy="i ? 19 : 0">{{ w }}</tspan>
          </text>
        </g>
        <text v-if="!E.plato.length" text-anchor="middle" font-size="20" fill="#64748b">Plato vacío</text>
      </svg>
      <div class="despensa">
        <div v-for="t in orden" :key="t">
          <strong :style="{ borderColor: TIPOS[t].color }">{{ TIPOS[t].nombre }}</strong>
          <div class="fila">
            <Button
              v-for="c in COMIDA.filter(c => c.tipo === t)"
              :key="c.id"
              :label="c.nombre"
              severity="secondary"
              :disabled="E.plato.length >= MAX"
              @click="E.plato.push(c.id)"
            />
          </div>
        </div>
        <div class="fila">
          <strong>Bebida</strong><Opciones v-model="E.bebida" :opciones="BEBIDAS" etiqueta="Bebida" />
        </div>
        <div class="fila">
          <strong>Postre</strong><Opciones v-model="E.postre" :opciones="POSTRES" etiqueta="Postre" />
        </div>
      </div>
    </div>
    <div class="mandos">
      <Button label="Vaciar el plato" icon="pi pi-trash" severity="secondary" @click="E.plato = []" /><Button
        label="Guardar el menú"
        icon="pi pi-check"
        :disabled="!v.bien || repetido"
        @click="E.menus.push({ clave, texto: [...new Set(E.plato)].map(i => de(i).nombre).join(', ') })"
      />
    </div>
    <template #principal
      ><div role="status">
        <Message v-if="v.bien" severity="success">¡Menú equilibrado!</Message>
        <ul v-else class="avisos">
          <li v-for="a in v.avisos" :key="a">{{ a }}</li>
        </ul>
      </div>
      <dl class="barras">
        <template v-for="t in orden" :key="t"
          ><dt>{{ TIPOS[t].nombre }}</dt>
          <dd>
            <span :style="{ width: v.p[t] + '%', background: TIPOS[t].color }"></span
            ><i v-if="TIPOS[t].ideal" :style="{ left: TIPOS[t].ideal + '%' }"></i></dd
        ></template>
      </dl>
      <p class="nota">La raya marca la cantidad recomendada.</p>
      <template v-if="E.menus.length"
        ><h2>Menús guardados</h2>
        <ol>
          <li v-for="m in E.menus" :key="m.clave">{{ m.texto }}</li>
        </ol></template
      ></template
    >
    <template #mas
      ><h2>El plato por mitades</h2>
      <p>La mitad, verdura. Un cuarto, cereales, mejor integrales. El otro cuarto, proteínas. Para beber, agua.</p>
      <h2>Qué da cada grupo</h2>
      <p v-for="t in orden" :key="t">
        <strong>{{ TIPOS[t].nombre }}:</strong> {{ TIPOS[t].da }}.
      </p>
      <h2>Y moverse</h2>
      <p>Se recomienda una hora de actividad al día: jugar, correr o ir en bici.</p>
      <p class="nota">
        Es una guía general. Si tienes alguna alergia o una dieta especial, manda lo que diga tu médico.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.mesa {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 28px;
  align-items: center;
}
.mesa svg {
  width: 100%;
  max-height: 58vh;
}
.trozo {
  cursor: pointer;
}
.despensa {
  display: grid;
  gap: 14px;
}
.despensa > div > strong {
  display: inline-block;
  padding-left: 10px;
  border-left: 8px solid transparent;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}
.avisos {
  padding-left: 20px;
}
.avisos li {
  padding: 4px 0;
}
.barras {
  margin: 16px 0 6px;
}
.barras dd {
  position: relative;
  height: 14px;
  margin: 2px 0 10px;
  background: var(--p-surface-100);
  border-radius: 4px;
}
.barras span {
  display: block;
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s;
}
.barras i {
  position: absolute;
  top: -3px;
  width: 3px;
  height: 22px;
  background: #0f172a;
}
@media (max-width: 640px) {
  .mesa {
    grid-template-columns: 1fr;
  }
  .mesa svg {
    max-height: 300px;
  }
}
</style>
