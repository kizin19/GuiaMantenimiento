<script setup>
defineProps({ tipo: String })
</script>

<template>
  <figure class="fig" v-if="tipo">
    <!-- PLACA BASE -->
    <svg v-if="tipo === 'placa'" viewBox="0 0 600 300" role="img" aria-label="Placa base con sus componentes principales">
      <rect x="10" y="10" width="580" height="280" rx="12" class="placa" />
      <rect x="40" y="40" width="110" height="110" rx="8" class="cpu" />
      <text x="95" y="100" class="t c">CPU</text>
      <rect x="200" y="30" width="14" height="120" class="ram" />
      <rect x="225" y="30" width="14" height="120" class="ram" />
      <rect x="250" y="30" width="14" height="120" class="ram" />
      <rect x="275" y="30" width="14" height="120" class="ram" />
      <text x="245" y="170" class="t c">Ranuras de RAM</text>
      <rect x="40" y="200" width="300" height="22" rx="4" class="slot" />
      <text x="190" y="240" class="t c">Ranura de video (PCIe)</text>
      <rect x="380" y="40" width="80" height="40" rx="4" class="bios" />
      <text x="420" y="64" class="t c">BIOS</text>
      <circle cx="500" cy="60" r="18" class="bat" />
      <text x="500" y="100" class="t c">Pila CMOS</text>
      <rect x="380" y="130" width="130" height="18" rx="3" class="sata" />
      <text x="445" y="168" class="t c">Conectores SATA</text>
      <rect x="540" y="130" width="35" height="110" rx="4" class="pwr" />
      <text x="557" y="260" class="t c">Energía</text>
    </svg>

    <!-- ARRANQUE -->
    <svg v-else-if="tipo === 'arranque'" viewBox="0 0 720 130" role="img" aria-label="Etapas del arranque">
      <g v-for="(e, i) in [
        ['Fuente', 'Power Good'],
        ['CPU', 'ejecuta BIOS'],
        ['POST', 'autoprueba'],
        ['Busca disco', 'orden de arranque'],
        ['Cargador', 'sector de arranque'],
        ['Sistema', 'operativo'],
      ]" :key="i">
        <rect :x="10 + i * 118" y="30" width="100" height="60" rx="8" class="caja" />
        <text :x="60 + i * 118" y="56" class="t c b">{{ e[0] }}</text>
        <text :x="60 + i * 118" y="74" class="t c s">{{ e[1] }}</text>
        <text v-if="i < 5" :x="114 + i * 118" y="64" class="t c b">→</text>
        <text :x="60 + i * 118" y="20" class="t c s">{{ i + 1 }}</text>
      </g>
      <text x="360" y="115" class="t c s">Si se detiene en una etapa, el fallo está en ese componente.</text>
    </svg>

    <!-- HERRAMIENTAS -->
    <svg v-else-if="tipo === 'herramientas'" viewBox="0 0 600 160" role="img" aria-label="Herramientas de mantenimiento">
      <!-- destornillador -->
      <rect x="40" y="40" width="16" height="50" rx="6" class="caja" />
      <rect x="46" y="90" width="4" height="35" class="metal" />
      <text x="48" y="148" class="t c s">Destornillador</text>
      <!-- pulsera antiestática -->
      <circle cx="195" cy="70" r="28" class="caja" />
      <circle cx="195" cy="70" r="16" class="vacio" />
      <path d="M223 70 Q260 70 260 110" class="cable" />
      <text x="205" y="148" class="t c s">Pulsera antiestática</text>
      <!-- multímetro -->
      <rect x="320" y="25" width="70" height="100" rx="8" class="caja" />
      <rect x="330" y="35" width="50" height="20" rx="3" class="pantalla" />
      <circle cx="355" cy="85" r="16" class="vacio" />
      <text x="355" y="148" class="t c s">Multímetro</text>
      <!-- aire comprimido -->
      <rect x="470" y="40" width="40" height="85" rx="8" class="caja" />
      <rect x="480" y="25" width="20" height="15" class="metal" />
      <text x="490" y="148" class="t c s">Aire comprimido</text>
    </svg>

    <!-- MANTENIMIENTO -->
    <svg v-else-if="tipo === 'mantenimiento'" viewBox="0 0 640 150" role="img" aria-label="Frecuencia de mantenimiento">
      <line x1="40" y1="60" x2="600" y2="60" class="cable" />
      <g v-for="(m, i) in [
        ['Semanal', 'Respaldos y antivirus'],
        ['Mensual', 'Limpiar periféricos'],
        ['3-6 meses', 'Polvo interno'],
        ['Anual', 'Disco, pila CMOS'],
      ]" :key="i">
        <circle :cx="90 + i * 150" cy="60" r="12" class="punto" />
        <text :x="90 + i * 150" y="95" class="t c b">{{ m[0] }}</text>
        <text :x="90 + i * 150" y="115" class="t c s">{{ m[1] }}</text>
      </g>
    </svg>

    <!-- SOLUCIÓN -->
    <svg v-else-if="tipo === 'solucion'" viewBox="0 0 700 220" role="img" aria-label="Árbol de decisión de fallas">
      <g v-for="(q, i) in ['¿Enciende?', '¿Hay video?', '¿Carga el SO?']" :key="i">
        <rect :x="20 + i * 230" y="20" width="130" height="44" rx="22" class="caja" />
        <text :x="85 + i * 230" y="48" class="t c b">{{ q }}</text>
        <text v-if="i < 2" :x="170 + i * 230" y="38" class="t c s">Sí →</text>
        <text :x="85 + i * 230" y="88" class="t c s">No ↓</text>
      </g>
      <rect x="20" y="100" width="130" height="70" rx="8" class="aviso" />
      <text x="85" y="128" class="t c s">Cable, regulador,</text>
      <text x="85" y="146" class="t c s">fuente de poder</text>
      <rect x="250" y="100" width="130" height="70" rx="8" class="aviso" />
      <text x="315" y="128" class="t c s">RAM, tarjeta de</text>
      <text x="315" y="146" class="t c s">video, monitor</text>
      <rect x="480" y="100" width="130" height="70" rx="8" class="aviso" />
      <text x="545" y="128" class="t c s">Disco, cables,</text>
      <text x="545" y="146" class="t c s">orden en BIOS</text>
      <text x="350" y="205" class="t c s">Si todo carga, revisa software y controladores.</text>
    </svg>

    <figcaption><slot /></figcaption>
  </figure>
</template>

<style scoped>
.fig { margin: 20px 0; background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); padding: 16px; }
svg { width: 100%; height: auto; display: block; }
figcaption { color: var(--texto-suave); font-size: 0.85rem; text-align: center; margin-top: 8px; }
.t { font-family: 'Inter', sans-serif; font-size: 12px; fill: var(--texto); }
.c { text-anchor: middle; }
.b { font-weight: 700; }
.s { font-size: 10.5px; fill: var(--texto-suave); }
.placa { fill: #dff3e8; stroke: var(--correcto); stroke-width: 2; }
.cpu { fill: #c9d6fb; stroke: var(--acento); stroke-width: 2; }
.ram { fill: #1b2430; }
.slot { fill: #eaf0ff; stroke: var(--acento); }
.bios { fill: #fff4e0; stroke: var(--aviso); stroke-width: 2; }
.bat { fill: #e2e8f0; stroke: var(--texto-suave); stroke-width: 2; }
.sata { fill: #1b2430; }
.pwr { fill: #fde4e6; stroke: var(--error); stroke-width: 2; }
.caja { fill: #eaf0ff; stroke: var(--acento); stroke-width: 2; }
.aviso { fill: #fff4e0; stroke: var(--aviso); stroke-width: 2; }
.metal { fill: #9aa5b4; }
.vacio { fill: var(--superficie); stroke: var(--acento); stroke-width: 2; }
.pantalla { fill: #0b1118; }
.cable { fill: none; stroke: var(--acento); stroke-width: 3; }
.punto { fill: var(--acento); }
</style>