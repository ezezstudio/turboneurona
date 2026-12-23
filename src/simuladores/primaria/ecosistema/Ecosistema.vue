<script setup>
import { computed, reactive, ref, shallowRef } from 'vue';
import Button from 'primevue/button';
import Deslizador from '../../../componentes/Deslizador.vue';
import Escena from '../../../componentes/Escena.vue';
import Opciones from '../../../componentes/Opciones.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { calma } from '../../../motor/lienzo.js';
import { plural, useReloj } from '../../../motor/usos.js';
import { INICIO, avanza } from './modelo.js';
import { MISIONES } from './misiones.js';
import { prado } from './escena.js';
import Curva from './Curva.vue';

const RITMOS = [
  { id: 2, nombre: 'Normal' },
  { id: 8, nombre: 'Rápido' },
  { id: 32, nombre: 'Muy rápido' },
];
const CURVAS = [
  { clave: 'plantas', nombre: 'Plantas', color: '#008300' },
  { clave: 'conejos', nombre: 'Conejos', color: '#2a78d6' },
  { clave: 'zorros', nombre: 'Zorros', color: '#c2410c' },
];
const ANIMALES = [
  ['conejos', 20],
  ['zorros', 10],
];
const P = shallowRef({ ...INICIO }),
  historia = shallowRef([{ mes: 0, ...INICIO }]);
const E = reactive({ lluvia: 100, ritmo: 2, anda: !calma, mes: 0, ultimo: 0, huboZorros: true, maxZorros: 14 });
const t = ref(0);

function interviene(cambio) {
  P.value = { ...P.value, ...cambio };
  E.ultimo = E.mes;
  if (P.value.conejos > 0 && P.value.zorros > 0) E.huboZorros = true;
  E.maxZorros = Math.max(E.maxZorros, P.value.zorros);
  apunta();
}
function apunta() {
  historia.value = [...historia.value.filter(p => p.mes > E.mes - 121), { mes: E.mes, ...P.value }];
}
function reinicia() {
  E.mes = E.ultimo = 0;
  E.lluvia = 100;
  E.huboZorros = true;
  E.maxZorros = 14;
  P.value = { ...INICIO };
  historia.value = [{ mes: 0, ...INICIO }];
}
/* Quitar zorros a mano no cuenta como que hayan desaparecido por falta de comida */
function quita(quien) {
  interviene({ [quien]: 0 });
  if (quien === 'zorros') E.huboZorros = false;
}
const lluvia = computed({
  get: () => E.lluvia,
  set: v => {
    E.lluvia = v;
    E.ultimo = E.mes;
  },
});

useReloj(dt => {
  if (!E.anda) return;
  t.value += dt;
  const antes = Math.floor(E.mes * 2);
  P.value = avanza(P.value, dt * E.ritmo, E.lluvia / 100);
  E.mes += dt * E.ritmo;
  if (Math.floor(E.mes * 2) !== antes) apunta();
});

const consejo = computed(() => {
  const { plantas, conejos, zorros } = P.value;
  if (!conejos && !zorros)
    return ['Solo quedan plantas', 'Sin conejos que las coman, las plantas crecen hasta llenar el prado.'];
  if (!conejos) return ['Los zorros no tienen comida', 'Sin conejos, cada vez quedarán menos zorros.'];
  if (!zorros)
    return [
      'Nadie caza conejos',
      plantas < 250 ? 'Hay tantos conejos que apenas dejan crecer las plantas.' : 'Los conejos van a aumentar mucho.',
    ];
  if (conejos < 25) return ['Quedan pocos conejos', 'Los zorros empiezan a pasar hambre.'];
  if (zorros > 35) return ['Hay muchos zorros', 'Cazan más conejos de los que nacen.'];
  return ['Todos dependen de todos', 'Los conejos comen plantas y los zorros comen conejos.'];
});
const tiempo = computed(
  () => `${plural(Math.floor(E.mes / 12), 'año', 'años')} y ${plural(Math.floor(E.mes % 12), 'mes', 'meses')}`,
);
</script>

<template>
  <Simulador
    titulo="Equilibrio de un ecosistema"
    :misiones="MISIONES"
    :estado="
      () => ({ ...P, lluvia: E.lluvia, huboZorros: E.huboZorros, maxZorros: E.maxZorros, sinTocar: E.mes - E.ultimo })
    "
  >
    <template #titular>
      <dl class="contador">
        <div v-for="c in CURVAS" :key="c.clave">
          <i :style="{ background: c.color }"></i>
          <dt>{{ c.nombre }}</dt>
          <dd>{{ Math.round(P[c.clave]) }}</dd>
        </div>
      </dl>
    </template>
    <Escena
      :pinta="(...a) => prado(...a, P, E.lluvia, t)"
      alto="clamp(300px, calc(100vh - 380px), 520px)"
      :etiqueta="`Prado con ${Math.round(P.conejos)} conejos y ${Math.round(P.zorros)} zorros`"
    />
    <div class="mandos">
      <Button
        :icon="E.anda ? 'pi pi-pause' : 'pi pi-play'"
        :label="E.anda ? 'Pausa' : 'Seguir'"
        @click="E.anda = !E.anda"
      />
      <div class="ritmo">
        <span>Paso del tiempo</span><Opciones v-model="E.ritmo" :opciones="RITMOS" etiqueta="Paso del tiempo" />
      </div>
      <span class="tiempo">{{ tiempo }}</span>
      <Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="reinicia" />
      <Deslizador
        v-model="lluvia"
        nombre="Lluvia"
        :valor="E.lluvia === 100 ? 'normal' : `${E.lluvia} % de lo normal`"
        :min="10"
        :max="150"
        :step="10"
      />
    </div>
    <div class="mandos">
      <div v-for="[q, n] in ANIMALES" :key="q" class="fila">
        <Button
          :label="`Añadir ${n} ${q}`"
          icon="pi pi-plus"
          severity="secondary"
          :disabled="P[q] > 300"
          @click="interviene({ [q]: P[q] + n })"
        />
        <Button
          :label="`Quitar los ${q}`"
          icon="pi pi-times"
          severity="secondary"
          :disabled="!P[q]"
          @click="quita(q)"
        />
      </div>
    </div>
    <template #principal>
      <div aria-live="polite" class="consejo">
        <h2 class="lema">{{ consejo[0] }}</h2>
        <p>{{ consejo[1] }}</p>
      </div>
      <Curva v-for="c in CURVAS" :key="c.clave" v-bind="c" :historia="historia" />
      <p class="nota">Últimos 10 años. Cada gráfica tiene su propia escala.</p>
    </template>
    <template #mas>
      <h2>Una cadena alimentaria</h2>
      <p>
        Las plantas son <strong>productoras</strong>: fabrican su alimento con la luz del Sol. Los conejos son
        <strong>consumidores primarios</strong> y los zorros, <strong>consumidores secundarios</strong>.
      </p>
      <h2>Es un modelo</h2>
      <p>
        En un prado de verdad hay muchas más especies: insectos, aves, hongos que descomponen los restos… Aquí solo hay
        tres para que se vea bien la relación.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.contador {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 24px;
}
.contador div {
  display: flex;
  align-items: center;
  gap: 8px;
}
.contador i {
  width: 14px;
  height: 14px;
  border-radius: 4px;
}
.contador dd {
  min-width: 2.2em;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.ritmo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-weight: 700;
}
.tiempo {
  min-width: 9.5em;
  font-variant-numeric: tabular-nums;
}
.consejo {
  min-height: 7em;
  margin-bottom: 8px;
}
</style>
