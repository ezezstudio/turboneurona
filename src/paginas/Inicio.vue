<script setup>
/* Primera página: se elige nivel y, si se quiere, curso. */
import { NIVELES } from '../simuladores/niveles.js';
import { CATALOGO, SIMULADORES, simuladoresDe } from '../simuladores/catalogo.js';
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
    <h1>Elige un nivel</h1>
    <div class="lema">
      <p>Monta circuitos, mueve la Luna o suelta una montaña rusa y descubre el porqué.</p>
      <p>
        {{ SIMULADORES.length }} actividades interactivas de todas las asignaturas, con retos y explicaciones para cada
        curso.
      </p>
    </div>
    <ul>
      <li v-for="n in niveles" :key="n.id" :data-nivel="n.id">
        <router-link :to="direccion(n.id)" class="entra"
          ><Portadilla :ficha="n.ficha" />
          <h2>{{ n.nombre }}</h2></router-link
        >
        <p class="edad">
          {{ n.edad }}<span>. {{ plural(n.total, 'actividad', 'actividades') }}.</span>
        </p>
        <p class="resumen">{{ n.texto }}</p>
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
    <section class="origen">
      <h2>Una web hecha para nuestros hijos</h2>
      <p>
        La hicimos para que nuestros hijos estudiaran, y la siguen usando. Va creciendo con lo que necesitan en clase.
        Si a ti también te sirve, es tuya: gratis y sin anuncios.
      </p>
    </section>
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
.lema {
  margin-top: 10px;
  font-size: 1.1rem;
}
.lema p:first-child {
  color: inherit;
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
.origen {
  max-width: 760px;
  margin-top: 44px;
  padding-top: 20px;
  border-top: 1px solid var(--p-surface-200);
}
.origen h2 {
  margin: 0 0 4px;
  font-size: 1.15rem;
}
/* En el móvil caben los tres niveles: el dibujo, pequeño, y a su lado el nombre */
@media (max-width: 640px) {
  .inicio {
    padding: 18px 16px 40px;
  }
  h1 {
    font-size: 1.7rem;
  }
  .lema {
    margin-top: 6px;
    font-size: 1rem;
    line-height: 1.4;
  }
  ul {
    margin-top: 12px;
    gap: 0;
  }
  li {
    display: grid;
    grid-template-columns: 104px 1fr;
    column-gap: 14px;
    padding: 14px 0;
    border-top: 1px solid var(--p-surface-200);
  }
  .entra {
    display: contents;
  }
  .entra .portadilla {
    grid-row: 1 / 3;
    align-self: start;
    aspect-ratio: 4 / 3;
  }
  h2 {
    margin: 0;
    font-size: 1.4rem;
  }
  .resumen,
  .edad span,
  .areas {
    display: none;
  }
  .edad {
    grid-column: 2;
    margin: 0;
    font-weight: 400;
  }
  .cursos {
    grid-column: 1 / -1;
    margin: 10px 0 0;
  }
  .cursos a {
    flex: 1;
    min-width: 44px;
  }
  .origen {
    margin-top: 10px;
    padding-top: 18px;
  }
  .origen h2 {
    font-size: 1.1rem;
  }
}
</style>
