<template>
  <section class="portada">
    <p class="materia">Arquitectura de Computadoras</p>
    <h1>Guía de diagnóstico y mantenimiento de PC</h1>
    <p class="ref">Basada en Upgrading and Repairing PCs, Capítulo 20</p>
    <RouterLink to="/seccion/diagnostico" class="boton">Comenzar</RouterLink>
  </section>
</template>

<style scoped>
.portada { padding: 48px 0; max-width: 640px; }
.materia { color: var(--acento); font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; }
h1 { font-size: 2.2rem; margin: 8px 0; }
.ref { color: var(--texto-suave); }
.boton {
  display: inline-block; margin-top: 24px; padding: 12px 24px;
  background: var(--acento); color: #fff; border-radius: var(--radio);
  text-decoration: none; font-weight: 600;
}
</style>