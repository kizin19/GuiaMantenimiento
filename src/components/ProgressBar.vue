<script setup>
import { useProgresoStore } from '../stores/progreso'
const progreso = useProgresoStore()
</script>

<template>
  <div class="barra" role="progressbar" :aria-valuenow="progreso.porcentaje">
    <div class="relleno" :style="{ width: progreso.porcentaje + '%' }"></div>
  </div>
</template>

<style scoped>
.barra { height: 6px; background: var(--borde); border-radius: 99px; overflow: hidden; }
.relleno { height: 100%; background: var(--acento); transition: width 0.3s; }
</style>
