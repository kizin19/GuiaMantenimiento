<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { piezas, cadena, escenarios, herramientas, textosBase, accionesBase } from '../data/escenarios'
import { secciones } from '../data/guia'
import { useBeep } from '../composables/useBeep'

const route = useRoute()
const { reproducir } = useBeep()

const escenario = ref(escenarios[0])
const estado = ref({ ...escenarios[0].estado })
const seleccion = ref(null)
const herramienta = ref('manos')
const pistasVistas = ref(0)
const resultado = ref(null)
const encendiendo = ref(false)
const resueltos = ref([])

const indiceActual = computed(() => escenarios.findIndex((e) => e.id === escenario.value.id))
const siguienteCaso = computed(() => escenarios[indiceActual.value + 1])
const sel = computed(() => piezas.find((p) => p.id === seleccion.value))
const herr = computed(() => herramientas.find((h) => h.id === herramienta.value))

const lectura = computed(() => {
  if (!sel.value || ['manos', 'post'].includes(herramienta.value)) return null
  return sel.value.lecturas[herramienta.value][estado.value[sel.value.id]]
})

const codigoPost = computed(() => {
  if (!resultado.value) return '--'
  if (resultado.value.ok) return 'FF'
  return resultado.value.codigo ?? '--'
})

const pantalla = computed(() => {
  if (!resultado.value || resultado.value.ok) return ''
  return resultado.value.pantalla
})

function cargar(e) {
  escenario.value = e
  estado.value = { ...e.estado }
  seleccion.value = null
  herramienta.value = 'manos'
  pistasVistas.value = 0
  resultado.value = null
}

function cambiar(id, nuevo) {
  estado.value[id] = nuevo
  resultado.value = null
}

function encender() {
  encendiendo.value = true
  const falla = cadena.find((paso) => estado.value[paso.pieza] !== 'ok')
  setTimeout(() => {
    encendiendo.value = false
    resultado.value = falla ? { ok: false, ...falla } : { ok: true }
    if (falla?.beeps.length) reproducir(falla.beeps)
    if (!falla && !resueltos.value.includes(escenario.value.id)) {
      resueltos.value.push(escenario.value.id)
    }
  }, 600)
}

const leccion = computed(() => secciones.find((s) => s.id === escenario.value.leccion))

// Carga el caso indicado en la URL: /laboratorio?caso=pitidos
watch(
  () => route.query.caso,
  (id) => {
    const e = escenarios.find((x) => x.id === id)
    if (e) cargar(e)
  },
  { immediate: true },
)
</script>

<template>
  <div class="lab">
    <div class="casos">
      <button
        v-for="e in escenarios"
        :key="e.id"
        :class="{ activo: e.id === escenario.id }"
        @click="cargar(e)"
      >
        {{ resueltos.includes(e.id) ? '✔ ' : '' }}{{ e.titulo }}
      </button>
    </div>

    <p class="historia">{{ escenario.historia }}</p>
    <p v-if="leccion" class="suave">
  Caso de la lección:
  <RouterLink :to="`/seccion/${leccion.id}`">{{ leccion.titulo }}</RouterLink>
</p>

    <div class="herramientas">
      <button
        v-for="h in herramientas"
        :key="h.id"
        :class="{ activo: herramienta === h.id }"
        @click="herramienta = h.id"
      >
        {{ h.icono }} {{ h.nombre }}
      </button>
    </div>
    <p class="suave">{{ herr.desc }}</p>

    <div class="mesa">
      <div class="pc">
        <button
          v-for="p in piezas"
          :key="p.id"
          class="pieza"
          :class="[estado[p.id], { elegida: seleccion === p.id }]"
          @click="seleccion = p.id"
        >
          <strong>{{ p.nombre }}</strong>
          <small>{{ (p.textos ?? textosBase)[estado[p.id]] }}</small>
        </button>

        <button class="encender" :disabled="encendiendo" @click="encender">
          {{ encendiendo ? 'Encendiendo...' : 'Encender' }}
        </button>
      </div>

      <div>
        <div class="monitor" :class="{ funciona: resultado?.ok }">
          <div v-if="resultado?.ok" class="check">
            <span class="palomita">✔</span>
            <strong>Sistema iniciado</strong>
            <small>El equipo funciona correctamente</small>
          </div>
          <template v-else>
            <pre class="mono">{{ pantalla }}</pre>
            <p v-if="resultado && resultado.beeps?.length" class="mono beeps">
              🔊 {{ resultado.beeps.map((b) => (b === 'l' ? 'BIIIP' : 'bip')).join(' ') }}
            </p>
          </template>
        </div>

        <div v-if="herramienta === 'post'" class="postcard">
          <span class="etiqueta">Tarjeta POST</span>
          <span class="display mono">{{ codigoPost }}</span>
          <small>Códigos didácticos. Cada fabricante de BIOS usa los suyos.</small>
        </div>
      </div>
    </div>

    <!-- Panel de la herramienta activa -->
    <div v-if="herramienta === 'manos' && sel" class="acciones">
  <strong>{{ sel.nombre }}:</strong>
  <button v-for="a in sel.acciones ?? accionesBase" :key="a.label" @click="cambiar(sel.id, a.estado)">
    {{ a.label }}
  </button>
</div>
    <div v-else-if="lectura" class="caja lectura">
      <strong>{{ herr.icono }} {{ herr.nombre }} sobre {{ sel.nombre }}:</strong>
      <p>{{ lectura }}</p>
      <p v-if="herramienta === 'multimetro' && ['cable', 'fuente'].includes(sel.id)" class="suave">
  ⚠ Seguridad: mide solo en los conectores externos y nunca abras la fuente de poder.
</p>
    </div>
    <p v-else-if="herramienta === 'post'" class="suave">
      Enciende el equipo y mira el display. Si no hay corriente, la tarjeta no muestra nada.
    </p>
    <p v-else class="suave">Haz clic en una pieza para usar la herramienta seleccionada.</p>

    <section class="guia">
      <h3>Guía</h3>

      <template v-if="resultado">
        <div v-if="resultado.ok" class="caja exito">
          <p class="grande">✔ ¡Funciona! Caso resuelto.</p>
          <p>Pasaron todas las etapas: corriente, memoria, video y disco.</p>
          <p><strong>Lo que aprendiste:</strong> {{ escenario.aprendizaje }}</p>
          <button v-if="siguienteCaso" class="siguiente" @click="cargar(siguienteCaso)">
            Pasar al siguiente caso →
          </button>
          <p v-else><strong>🎉 Completaste todos los casos.</strong> Puedes repetirlos o volver a las secciones de la guía.</p>
        </div>
        <div v-else class="caja aviso">
          <p><strong>Qué pasó:</strong> {{ resultado.que }}</p>
          <p><strong>Qué hacer:</strong> {{ resultado.haz }}</p>
          <p class="suave">Referencia: libro, p. {{ resultado.pagina }}</p>
        </div>
      </template>
      <p v-else class="suave">Enciende el equipo para ver cómo responde.</p>

      <div v-if="!resultado?.ok">
        <p v-for="(p, i) in escenario.pistas.slice(0, pistasVistas)" :key="i" class="pista">💡 {{ p }}</p>
        <button v-if="pistasVistas < escenario.pistas.length" @click="pistasVistas++">
          Pedir una pista
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.casos, .herramientas { display: flex; gap: 8px; flex-wrap: wrap; }
.herramientas { margin-top: 12px; }
button {
  font: inherit; cursor: pointer; padding: 8px 14px;
  border: 1px solid var(--borde); background: var(--superficie);
  border-radius: var(--radio);
}
.casos .activo, .herramientas .activo { background: var(--acento); color: #fff; border-color: var(--acento); }
.historia { background: #eaf0ff; border-left: 4px solid var(--acento); padding: 12px 16px; border-radius: 8px; }
.mesa { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.pc { display: grid; gap: 8px; align-content: start; }
.pieza { display: flex; flex-direction: column; align-items: flex-start; text-align: left; border-width: 2px; }
.pieza.ok { border-color: var(--correcto); }
.pieza.floja { border-color: var(--aviso); }
.pieza.ausente { border-color: var(--error); border-style: dashed; }
.pieza.elegida { box-shadow: 0 0 0 3px #2f5bea33; }
.encender { background: var(--texto); color: #fff; font-weight: 700; }
.monitor { background: #0b1118; color: #7cffb2; border-radius: var(--radio); padding: 16px; min-height: 200px; border: 6px solid #2a3340; display: flex; flex-direction: column; justify-content: center; }
.monitor.funciona { border-color: var(--correcto); }
.monitor pre { margin: 0; white-space: pre-wrap; }
.check { text-align: center; display: grid; gap: 4px; }
.palomita { font-size: 4rem; line-height: 1; color: #3ddc97; }
.check small { color: #9fb3c8; }
.beeps { color: var(--aviso); }
.postcard { margin-top: 12px; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; background: #1b2430; color: #fff; padding: 10px 14px; border-radius: var(--radio); }
.display { background: #000; color: #ff5c6c; font-size: 1.6rem; padding: 2px 12px; border-radius: 6px; letter-spacing: 0.1em; }
.etiqueta { font-weight: 600; }
.postcard small { color: #9fb3c8; }
.acciones { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 16px; }
.lectura { background: #eaf0ff; border-left: 4px solid var(--acento); margin-top: 16px; }
.guia { margin-top: 24px; background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); padding: 4px 20px 20px; }
.caja { padding: 12px 16px; border-radius: 8px; }
.exito { background: #e3f6ee; border-left: 4px solid var(--correcto); }
.aviso { background: #fff4e0; border-left: 4px solid var(--aviso); }
.grande { font-size: 1.3rem; font-weight: 700; color: var(--correcto); margin: 0 0 8px; }
.siguiente { background: var(--correcto); color: #fff; border-color: var(--correcto); font-weight: 700; }
.pista { margin: 8px 0; }
.suave { color: var(--texto-suave); }
@media (max-width: 800px) { .mesa { grid-template-columns: 1fr; } }
</style>