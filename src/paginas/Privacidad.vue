<script setup>
/* Qué hace y qué no hace la web con los datos de quien la usa. */
import Texto from '../componentes/Texto.vue';
import { PRIVACIDAD } from '../textos/privacidad.js';
</script>

<template>
  <Texto :entrada="PRIVACIDAD.entrada" :apartados="PRIVACIDAD.apartados" />
</template>
