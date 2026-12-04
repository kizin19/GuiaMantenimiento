<script setup>
import AppSidebar from './components/AppSidebar.vue'
import ProgressBar from './components/ProgressBar.vue'
</script>

<template>
  <header class="top">
    <strong>Guía de mantenimiento de PC</strong>
    <ProgressBar class="progreso" />
  </header>
  <div class="layout">
    <aside><AppSidebar /></aside>
    <main><RouterView /></main>
  </div>
</template>

<style scoped>
.top { display: flex; align-items: center; gap: 24px; padding: 14px 24px; background: var(--superficie); border-bottom: 1px solid var(--borde); }
.progreso { flex: 1; max-width: 300px; }
.layout { display: grid; grid-template-columns: 280px 1fr; gap: 24px; padding: 24px; max-width: 1200px; margin: 0 auto; }
aside { align-self: start; position: sticky; top: 24px; }
@media (max-width: 800px) {
  .layout { grid-template-columns: 1fr; }
  aside { position: static; }
}
</style>