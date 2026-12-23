<script setup>
/* Primera página: se elige nivel y, si se quiere, curso. */
import { NIVELES } from '../simuladores/niveles.js';
import { CATALOGO, simuladoresDe } from '../simuladores/catalogo.js';
import { direccion } from '../paginas.js';
import { plural } from '../motor/usos.js';
import Portadilla from '../componentes/Portadilla.vue';

const MUESTRA = {
  primaria: 'primaria/sistema-solar',
  eso: 'eso/montana-rusa',
  bachillerato: 'bachillerato/doble-rendija',
};
const niveles = NIVELES.map(n => {
  const l = simuladoresDe(n.id);
  return {
    ...n,
    total: l.length,
    ficha: l.find(s => s.id === MUESTRA[n.id]) ?? l[0],
    areas: CATALOGO[n.id].areas.map(a => a.nombre).join(', '),
  };
});
</script>

<template>
  <main class="inicio">
    <h1>¿En qué nivel estás?</h1>
    <p class="limpia">
      Simuladores para aprender moviendo las cosas y viendo qué pasa. Gratis, sin anuncios, sin cookies y sin registro.
      <router-link :to="direccion('privacidad')">Privacidad y seguridad</router-link>
    </p>
    <ul>
      <li v-for="n in niveles" :key="n.id">
        <router-link :to="direccion(n.id)" class="entra"
          ><Portadilla :ficha="n.ficha" />
          <h2>{{ n.nombre }}</h2></router-link
        >
        <p class="edad">{{ n.edad }}. {{ plural(n.total, 'simulador', 'simuladores') }}.</p>
        <p>{{ n.texto }}</p>
        <div class="cursos" role="group" :aria-label="`Cursos de ${n.nombre}`">
          <router-link
            v-for="c in n.cursos"
            :key="c"
            :to="{ path: direccion(n.id), query: { curso: c } }"
            :aria-label="`${c}.º de ${n.nombre}`"
            >{{ c }}.º</router-link
          >
        </div>
        <p class="areas">{{ n.areas }}</p>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.inicio {
  max-width: 1320px;
  margin: 0 auto;
  padding: 36px 28px 64px;
}
h1 {
  font-size: 2.1rem;
}
ul {
  list-style: none;
  padding: 0;
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 40px 32px;
}
.entra {
  display: block;
  color: inherit;
  text-decoration: none;
}
h2 {
  margin-top: 14px;
  font-size: 1.6rem;
}
.entra:hover h2 {
  color: var(--p-primary-color);
  text-decoration: underline;
  text-underline-offset: 5px;
}
p {
  color: var(--p-surface-600);
}
.limpia {
  margin-top: 8px;
}
.limpia a {
  display: inline-block;
  padding: 10px 0;
}
.edad {
  font-weight: 700;
  color: inherit;
  margin-bottom: 4px;
}
.cursos {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 14px 0;
}
.cursos a {
  display: grid;
  place-items: center;
  min-width: 48px;
  min-height: 44px;
  font-weight: 700;
  text-decoration: none;
  background: var(--p-surface-100);
  border-radius: 6px;
}
.cursos a:hover {
  background: var(--p-surface-200);
}
.areas {
  font-size: 0.95rem;
}
@media (max-width: 640px) {
  .inicio {
    padding: 24px 16px 48px;
  }
  h1 {
    font-size: 1.7rem;
  }
}
</style>
