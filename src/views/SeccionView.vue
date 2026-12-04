<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { secciones } from '../data/guia'
import { useProgresoStore } from '../stores/progreso'

const route = useRoute()
const progreso = useProgresoStore()

const indice = computed(() => secciones.findIndex((s) => s.id === route.params.id))
const seccion = computed(() => secciones[indice.value])
const anterior = computed(() => secciones[indice.value - 1])
const siguiente = computed(() => secciones[indice.value + 1])

watch(seccion, (s) => s && progreso.marcarVista(s.id), { immediate: true })
</script>

<template>
  <article v-if="seccion">
    <p class="pag">Libro, p. {{ seccion.pagina }}</p>
    <h1>{{ seccion.titulo }}</h1>

    <div v-if="seccion.objetivo" class="objetivo">
      <strong>Objetivo:</strong> {{ seccion.objetivo }}
    </div>
    <p v-for="(p, i) in seccion.intro" :key="i">{{ p }}</p>

    <Ilustracion :tipo="seccion.ilustracion">{{ seccion.leyenda }}</Ilustracion>

    <BeepDemo v-if="seccion.id === 'diagnostico'" />

    <div v-for="t in seccion.temas" :key="t.titulo" class="tarjeta">
      <h3>{{ t.titulo }} <small>p. {{ t.pagina }}</small></h3>
      <p v-for="(p, i) in t.texto" :key="i">{{ p }}</p>
    </div>

    <div v-if="seccion.claves" class="claves">
      <h3>Puntos clave</h3>
      <ul>
        <li v-for="c in seccion.claves" :key="c">{{ c }}</li>
      </ul>
    </div>

    <div v-if="seccion.aviso" class="nota" :class="seccion.aviso.tipo">
      <strong>{{ seccion.aviso.tipo === 'seguridad' ? '⚠ Seguridad' : '💡 Tip' }}:</strong>
      {{ seccion.aviso.texto }}
    </div>

    <RouterLink
  v-if="seccion.laboratorio"
  :to="{ path: '/laboratorio', query: { caso: seccion.laboratorio } }"
  class="boton-lab"
>
  🔧 Probar en el laboratorio: practica esta lección
</RouterLink>

    <div class="nav">
      <RouterLink v-if="anterior" :to="`/seccion/${anterior.id}`">← {{ anterior.titulo }}</RouterLink>
      <RouterLink v-if="siguiente" :to="`/seccion/${siguiente.id}`" class="der">{{ siguiente.titulo }} →</RouterLink>
    </div>
  </article>
  <p v-else>Sección no encontrada.</p>
</template>

<style scoped>
.pag { color: var(--texto-suave); font-size: 0.9rem; margin: 0; }
.objetivo { background: #eaf0ff; border-left: 4px solid var(--acento); padding: 12px 16px; border-radius: 8px; margin: 16px 0; }
.tarjeta { background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); padding: 4px 20px; margin: 12px 0; }
small { color: var(--texto-suave); font-weight: 400; }
.nav { display: flex; margin-top: 32px; }
.nav a { color: var(--acento); text-decoration: none; font-weight: 600; }
.der { margin-left: auto; }
.claves { background: #e3f6ee; border-left: 4px solid var(--correcto); border-radius: 8px; padding: 4px 20px 12px; margin: 20px 0; }
.nota { border-radius: 8px; padding: 12px 16px; margin: 16px 0; }
.nota.tip { background: #eaf0ff; border-left: 4px solid var(--acento); }
.nota.seguridad { background: #fff4e0; border-left: 4px solid var(--aviso); }
.boton-lab { display: inline-block; margin-top: 8px; padding: 10px 18px; background: var(--acento); color: #fff !important; border-radius: var(--radio); text-decoration: none; font-weight: 600; }
</style>