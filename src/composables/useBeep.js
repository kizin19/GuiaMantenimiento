let ctx

export function useBeep() {
  async function reproducir(patron) {
    // patron: ['c','c','l'] -> c = corto, l = largo
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    let t = ctx.currentTime
    for (const tipo of patron) {
      const dur = tipo === 'l' ? 0.6 : 0.18
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.frequency.value = 880
      gain.gain.value = 0.15
      osc.connect(gain).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + dur)
      t += dur + 0.15
    }
  }
  return { reproducir }
}