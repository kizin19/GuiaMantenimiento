<script setup>
import { secciones } from '../data/guia'
import { useProgresoStore } from '../stores/Progreso'
const progreso = useProgresoStore()
</script>

<template>
  <nav class="sidebar">
    <RouterLink to="/">Inicio</RouterLink>

    <RouterLink v-for="(s, i) in secciones" :key="s.id" :to="`/seccion/${s.id}`">
      <span class="num">{{ i + 1 }}</span>
      {{ s.titulo }}
      <span v-if="progreso.vistas.includes(s.id)" class="ok">✓</span>
    </RouterLink>

    <RouterLink to="/laboratorio">🔧 Laboratorio virtual</RouterLink>
  </nav>
</template>

<style scoped>
.sidebar { display: flex; flex-direction: column; gap: 4px; }
a {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: var(--radio);
  color: var(--texto); text-decoration: none;
}
a:hover { background: var(--borde); }
a.router-link-exact-active { background: var(--acento); color: #fff; }
.num { font-weight: 700; opacity: 0.7; }
.ok { margin-left: auto; color: var(--correcto); font-weight: 700; }
a.router-link-exact-active .ok { color: #fff; }
</style>