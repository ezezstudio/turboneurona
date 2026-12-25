<script setup>
import { computed, reactive } from 'vue';
import { MISIONES } from './misiones.js';

/* Todo en céntimos, para no tener errores con los decimales */
const COSAS = [
  ['libreta', 'Libreta', 235],
  ['lapiz', 'Lápiz', 80],
  ['goma', 'Goma', 65],
  ['estuche', 'Estuche', 695],
  ['libro', 'Libro', 1250],
  ['mochila', 'Mochila', 2400],
];
const DINERO = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
const COLOR = { 5000: '#f0b27a', 2000: '#9ec5ee', 1000: '#f1a5a0', 500: '#c3cfc6' };
const DESC = [0, 10, 25, 50].map(d => ({ id: d, nombre: d ? `−${d} %` : 'Sin rebaja' }));
const E = reactive({ cesta: {}, dinero: [], descuento: 0 });
const eur = c => (c / 100).toLocaleString('es-ES', { minimumFractionDigits: 2 }) + ' €';
const corto = c => (c >= 100 ? `${c / 100} €` : `${c} ct`);
const suma = computed(() => COSAS.reduce((a, [id, , p]) => a + p * (E.cesta[id] || 0), 0));
const total = computed(() => Math.round((suma.value * (100 - E.descuento)) / 100));
const pagado = computed(() => E.dinero.reduce((a, b) => a + b, 0));
const cambio = computed(() => {
  let r = pagado.value - total.value;
  const o = [];
  for (const d of DINERO)
    while (r >= d) {
      o.push(d);
      r -= d;
    }
  return o;
});
const falta = computed(() => total.value - pagado.value);
const mete = (id, k) => {
  E.cesta[id] = Math.max(0, Math.min(9, (E.cesta[id] || 0) + k));
};
const piezas = computed(() => Object.values(E.cesta).reduce((a, b) => a + b, 0));
</script>

<template>
  <Simulador
    titulo="La tienda"
    pestana="La cuenta"
    :misiones="MISIONES"
    :estado="() => ({ cesta: { ...E.cesta }, dinero: [...E.dinero], descuento: E.descuento, total, pagado, piezas })"
  >
    <template #titular><Opciones v-model="E.descuento" :opciones="DESC" etiqueta="Descuento" /></template>
    <ul class="cosas">
      <li v-for="[id, n, p] in COSAS" :key="id">
        <div>
          <strong>{{ n }}</strong><span>{{ eur(p) }}</span>
        </div>
        <div class="cuantos">
          <Button
            icon="pi pi-minus"
            severity="secondary"
            :aria-label="`Quitar ${n}`"
            :disabled="!E.cesta[id]"
            @click="mete(id, -1)"
          /><b>{{ E.cesta[id] || 0 }}</b
          ><Button icon="pi pi-plus" severity="secondary" :aria-label="`Añadir ${n}`" @click="mete(id, 1)" />
        </div>
      </li>
    </ul>
    <h2>Tu monedero: toca para pagar</h2>
    <div class="monedero">
      <button
        v-for="d in DINERO"
        :key="d"
        type="button"
        :class="d >= 500 ? 'billete' : 'moneda'"
        :data-v="d"
        :style="{ background: COLOR[d] }"
        :aria-label="`Pagar con ${corto(d)}`"
        @click="E.dinero.length < 40 && E.dinero.push(d)"
      >
        {{ corto(d) }}
      </button>
    </div>
    <h2>En el mostrador: {{ eur(pagado) }}</h2>
    <div class="monedero mostrador">
      <button
        v-for="(d, i) in E.dinero"
        :key="i"
        type="button"
        :class="d >= 500 ? 'billete' : 'moneda'"
        :data-v="d"
        :style="{ background: COLOR[d] }"
        :aria-label="`Recoger ${corto(d)}`"
        @click="E.dinero.splice(i, 1)"
      >
        {{ corto(d) }}
      </button>
      <p v-if="!E.dinero.length" class="nota">Todavía no has puesto dinero.</p>
    </div>
    <div class="mandos">
      <Button
        label="Recoger el dinero"
        severity="secondary"
        :disabled="!E.dinero.length"
        @click="E.dinero = []"
      /><Button
        label="Vaciar la cesta"
        icon="pi pi-trash"
        severity="secondary"
        :disabled="!piezas"
        @click="E.cesta = {}"
      />
    </div>
    <template #principal>
      <Datos
        v-if="piezas"
        :filas="[
          ...COSAS.filter(c => E.cesta[c[0]]).map(([id, n, p]) => [`${E.cesta[id]} × ${n}`, eur(p * E.cesta[id])]),
          ...(E.descuento
            ? [
                ['Suma', eur(suma)],
                [`Descuento del ${E.descuento} %`, `−${eur(suma - total)}`],
              ]
            : []),
        ]"
      />
      <p v-else>La cesta está vacía. Añade algo para empezar.</p>
      <template v-if="piezas"
        ><p class="cifra">Total: {{ eur(total) }}</p>
        <p v-if="falta > 0">Faltan {{ eur(falta) }}.</p>
        <p v-else-if="!falta"><strong>¡Pagado justo!</strong></p>
        <template v-else
          ><p>
            Te devuelven <strong>{{ eur(-falta) }}</strong>:
          </p>
          <div class="monedero vuelta">
            <span
              v-for="(d, i) in cambio"
              :key="i"
              :class="d >= 500 ? 'billete' : 'moneda'"
              :data-v="d"
              :style="{ background: COLOR[d] }"
              >{{ corto(d) }}</span
            >
          </div></template
        ></template
      >
    </template>
    <template #mas>
      <h2>Dar el cambio contando</h2>
      <p>
        Si algo cuesta 3,60 € y te dan 5 €, cuenta desde 3,60: 40 céntimos hasta 4 y 1 euro hasta 5. El cambio es 1,40
        €.
      </p>
      <h2>Las rebajas</h2>
      <p>Un 50 % es la mitad. Un 25 % es la cuarta parte. Para un 10 %, divide entre 10.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.cosas {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 0 28px;
  margin-bottom: 22px;
}
.cosas li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 0;
  border-bottom: 1px solid var(--p-surface-200);
}
.cosas span {
  display: block;
  color: var(--p-surface-600);
}
.cuantos {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cuantos b {
  min-width: 1.2em;
  text-align: center;
  font-size: 1.25rem;
}
.monedero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
}
.mostrador {
  min-height: 86px;
  padding: 12px;
  background: #f3e5d3;
  border-radius: 6px;
}
.vuelta {
  margin-top: 10px;
}
.billete,
.moneda {
  display: grid;
  place-items: center;
  padding: 0;
  font-weight: 700;
  color: #1e293b;
  border: 2px solid rgb(0 0 0 / 0.3);
}
button {
  cursor: pointer;
}
.billete {
  width: 104px;
  height: 56px;
  font-size: 1.1rem;
  border-radius: 4px;
}
.moneda {
  width: 58px;
  height: 58px;
  font-size: 0.95rem;
  border-radius: 50%;
  background: #e8c258;
}
.moneda[data-v='200'] {
  background: #e8c258;
  border: 7px solid #a8b2bf;
}
.moneda[data-v='100'] {
  background: #cdd4dc;
  border: 7px solid #d9ae3c;
}
.moneda[data-v='5'],
.moneda[data-v='2'],
.moneda[data-v='1'] {
  width: 50px;
  height: 50px;
  background: #d08a5c;
}
</style>
