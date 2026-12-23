<script setup>
/* Invitación a colaborar, con los enlaces a GitHub. */
import Texto from '../componentes/Texto.vue';
import { enRepositorio } from '../paginas.js';
import { COLABORAR } from '../textos/colaborar.js';
import sitio from '../../sitio.config.js';
</script>

<template>
  <Texto :entrada="COLABORAR.entrada" :apartados="COLABORAR.apartados">
    <div v-if="sitio.repositorio" class="mandos">
      <Button as="a" :href="sitio.repositorio" label="Ver el proyecto en GitHub" icon="pi pi-github" />
      <Button
        as="a"
        :href="enRepositorio('CONTRIBUTING.md')"
        label="Guía para colaborar"
        icon="pi pi-book"
        severity="secondary"
      />
    </div>
    <p v-else class="nota">{{ COLABORAR.pronto }}</p>
  </Texto>
</template>
