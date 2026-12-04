import { createRouter, createWebHistory } from 'vue-router'
import PortadaView from '../views/PortadaView.vue'
import SeccionView from '../views/SeccionView.vue'
import LabView from '../views/LabView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'portada', component: PortadaView },
    { path: '/seccion/:id', name: 'seccion', component: SeccionView },
    { path: '/laboratorio', name: 'laboratorio', component: LabView },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition // botón "atrás" del navegador
    return { top: 0, behavior: 'smooth' }
  },
})