<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { animo, IMPUESTOS, nivel, SERVICIOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({
  imp: 'medios',
  r: Object.fromEntries(SERVICIOS.map((s, i) => [s.id, [24, 10, 8, 20, 12, 4, 14, 22][i]])),
  tormenta: false,
});
const entra = computed(() => IMPUESTOS.find(i => i.id === E.imp).da),
  gasta = computed(() => SERVICIOS.reduce((a, s) => a + E.r[s.id], 0) + (E.tormenta ? 15 : 0)),
  queda = computed(() => entra.value - gasta.value),
  a = computed(() => animo(E.r, E.imp));
const estado = s => {
  const n = nivel(s, E.r[s.id]);
  return n < 0.6 ? 'mal' : n < 1 ? 'justo' : 'bien';
};
</script>

<template>
  <Simulador
    titulo="El presupuesto del ayuntamiento"
    pestana="La ciudad"
    :misiones="MISIONES"
    :estado="
      () => ({
        queda,
        imp: E.imp,
        tormenta: E.tormenta,
        animo: a,
        peor: Math.min(...SERVICIOS.map(s => nivel(s, E.r[s.id]))),
      })
    "
  >
    <div class="cuentas3">
      <div>
        <p>Entra</p>
        <strong>{{ entra }}</strong>
      </div>
      <div>
        <p>Se gasta</p>
        <strong>{{ gasta }}</strong>
      </div>
      <div :class="{ debe: queda < 0 }">
        <p>{{ queda < 0 ? 'Falta' : 'Queda' }}</p>
        <strong>{{ Math.abs(queda) }}</strong>
      </div>
    </div>
    <div class="imp">
      <strong>Impuestos</strong><Opciones v-model="E.imp" :opciones="IMPUESTOS" etiqueta="Impuestos" />
    </div>
    <div class="servicios">
      <div v-for="s in SERVICIOS" :key="s.id" class="serv">
        <Paso v-model="E.r[s.id]" :nombre="s.nombre" :min="0" :max="60" :salto="2" />
        <div class="barra" aria-hidden="true">
          <span :class="estado(s)" :style="{ width: `${Math.min(100, 80 * nivel(s, E.r[s.id]))}%` }"></span><i></i>
        </div>
        <p :class="{ rojo: estado(s) === 'mal' }">
          {{ estado(s) === 'mal' ? s.mal : estado(s) === 'justo' ? 'Funciona, pero va justo.' : s.ok }}
        </p>
      </div>
    </div>
    <div class="mandos">
      <Button
        :label="E.tormenta ? 'Un año sin tormenta' : 'Llega una tormenta'"
        :icon="E.tormenta ? 'pi pi-sun' : 'pi pi-bolt'"
        severity="secondary"
        @click="E.tormenta = !E.tormenta"
      />
    </div>
    <Message v-if="E.tormenta" severity="warn" class="sep"
      >La tormenta ha roto tejados y farolas. Repararlo cuesta 15 monedas.</Message
    >
    <template #principal>
      <p>La gente está contenta al</p>
      <p class="cifra">{{ a }} %</p>
      <p>{{ IMPUESTOS.find(i => i.id === E.imp).dice }}</p>
      <h2 class="lema sep">{{ queda < 0 ? `Faltan ${-queda} monedas` : 'Las cuentas salen' }}</h2>
      <p>
        {{
          queda < 0
            ? 'El ayuntamiento tendría que pedir un préstamo y devolverlo con intereses.'
            : queda > 10
              ? 'Sobra dinero que podrías usar en algún servicio.'
              : 'Lo que se gasta no supera lo que entra.'
        }}
      </p>
      <p class="nota sep">La raya de cada barra marca dónde empieza a funcionar bien.</p>
    </template>
    <template #mas
      ><h2>Quién se encarga de qué</h2>
      <p>
        El ayuntamiento se ocupa de las calles, la basura, los parques o el autobús. Los hospitales y los profesores los
        paga la comunidad autónoma, y la defensa o las pensiones, el Estado.
      </p>
      <p class="nota">
        Las cantidades son inventadas. En un ayuntamiento de verdad hay muchas más partidas, y el presupuesto lo vota el
        pleno.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.cuentas3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.cuentas3 div {
  padding: 12px 18px;
  background: #ecfdf5;
  border-radius: 6px;
}
.cuentas3 strong {
  font-size: 2rem;
  line-height: 1.1;
}
.cuentas3 .debe {
  background: #fee2e2;
  color: #991b1b;
}
.imp {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  margin: 16px 0;
}
.servicios {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 14px 32px;
}
.serv p {
  color: var(--p-surface-600);
  min-height: 1.5em;
}
.serv .rojo {
  color: #b91c1c;
}
.barra {
  position: relative;
  height: 14px;
  margin: 4px 0;
  background: var(--p-surface-100);
  border-radius: 4px;
  overflow: hidden;
}
.barra span {
  display: block;
  height: 100%;
  transition: width 0.25s;
}
.mal {
  background: #dc2626;
}
.justo {
  background: #e0a52e;
}
.bien {
  background: #15803d;
}
.barra i {
  position: absolute;
  left: 80%;
  top: 0;
  width: 3px;
  height: 100%;
  background: #0f172a;
}
.sep {
  margin-top: 16px;
}
@media (max-width: 640px) {
  .servicios {
    grid-template-columns: 1fr;
  }
  .cuentas3 div {
    padding: 10px 12px;
  }
  .cuentas3 strong {
    font-size: 1.5rem;
  }
}
</style>
