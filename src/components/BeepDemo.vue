<script setup>
import { useBeep } from '../composables/useBeep'
const { reproducir } = useBeep()

const patrones = [
  { nombre: 'Arranque normal', patron: ['c'], sig: 'El POST terminó sin errores.' },
  { nombre: 'Memoria RAM', patron: ['c', 'c', 'c'], sig: 'No detecta o no puede usar la RAM.' },
  { nombre: 'Tarjeta de video', patron: ['l', 'c', 'c'], sig: 'Falla la tarjeta de video.' },
]
</script>

<template>
  <div class="demo">
    <h3>Escucha los pitidos del POST</h3>
    <div v-for="p in patrones" :key="p.nombre" class="fila">
      <button @click="reproducir(p.patron)">🔊 {{ p.nombre }}</button>
      <span class="mono">{{ p.patron.map((b) => (b === 'l' ? '▬' : '●')).join(' ') }}</span>
      <span class="sig">{{ p.sig }}</span>
    </div>
    <p class="nota">Códigos didácticos. Los reales dependen del fabricante del BIOS (AMI, Award, Phoenix): consulta el manual de la placa.</p>
  </div>
</template>

<style scoped>
.demo { background: #fff4e0; border-left: 4px solid var(--aviso); border-radius: 8px; padding: 4px 20px 16px; margin: 20px 0; }
.fila { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin: 8px 0; }
button { font: inherit; cursor: pointer; padding: 8px 14px; border: 1px solid var(--borde); background: var(--superficie); border-radius: var(--radio); }
.sig { color: var(--texto-suave); }
.nota { font-size: 0.85rem; color: var(--texto-suave); }
</style>