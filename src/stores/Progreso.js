import { defineStore } from 'pinia'

export const useProgresoStore = defineStore('progreso', {
  state: () => ({
    vistas: JSON.parse(localStorage.getItem('vistas') || '[]'),
  }),
  getters: {
    porcentaje: (state) => Math.round((state.vistas.length / 5) * 100),
  },
  actions: {
    marcarVista(id) {
      if (!this.vistas.includes(id)) {
        this.vistas.push(id)
        localStorage.setItem('vistas', JSON.stringify(this.vistas))
      }
    },
  },
})