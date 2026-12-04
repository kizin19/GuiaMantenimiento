export const estadoInicialOk = {
  cable: 'ok', fuente: 'ok', ram: 'ok', video: 'ok', disco: 'ok', disipador: 'ok',
}

export const textosBase = { ok: 'Bien conectada', floja: 'Mal asentada', ausente: 'Ausente' }
export const accionesBase = [
  { label: 'Conectar / reasentar', estado: 'ok' },
  { label: 'Aflojar', estado: 'floja' },
  { label: 'Quitar', estado: 'ausente' },
]

export const herramientas = [
  { id: 'manos', icono: '✋', nombre: 'Manos', desc: 'Conecta, reasienta, limpia, reemplaza o quita piezas.' },
  { id: 'inspeccion', icono: '🔍', nombre: 'Inspección visual', desc: 'Revisa a simple vista cómo está la pieza. Siempre es el primer paso.' },
  { id: 'multimetro', icono: '⚡', nombre: 'Multímetro', desc: 'Mide voltaje y continuidad. Sirve para cables y alimentación, no para chips.' },
  { id: 'post', icono: '🔢', nombre: 'Tarjeta POST', desc: 'Muestra el código del POST en su display cuando enciendes el equipo.' },
]

const noRam = 'El multímetro no sirve para probar memoria RAM. Usa MemTest86 o cambia el módulo por uno que sepas que funciona.'
const noVideo = 'El multímetro tampoco sirve para una tarjeta de video. Prueba reemplazándola por otra buena.'
const noDisipador = 'El multímetro no detecta polvo ni problemas de enfriamiento. Aquí sirve más la inspección visual y un monitor de temperaturas.'

export const piezas = [
  {
    id: 'cable',
    nombre: 'Cable de corriente',
    lecturas: {
      multimetro: {
        ok: 'Hay continuidad en el cable y la toma entrega voltaje (aprox. 120 V). La corriente llega bien.',
        floja: 'La lectura sube y baja: el conector hace mal contacto.',
        ausente: '0 V en la entrada de la fuente. No llega corriente al equipo.',
      },
      inspeccion: {
        ok: 'El cable está firme en la fuente y en la toma.',
        floja: 'El conector está a medio insertar.',
        ausente: 'El cable no está conectado a la fuente.',
      },
    },
  },
  {
    id: 'fuente',
    nombre: 'Fuente de poder',
    textos: { ok: 'Voltajes correctos', floja: 'Voltajes bajos', ausente: 'Sin salida' },
    acciones: [
      { label: 'Reemplazar por una fuente buena', estado: 'ok' },
      { label: 'Poner una fuente vieja', estado: 'floja' },
    ],
    lecturas: {
      multimetro: {
        ok: '+3.3 V → 3.31 V · +5 V → 5.02 V · +12 V → 12.05 V. Todo dentro de la tolerancia de ±5 %.',
        floja: '+3.3 V → 3.28 V · +5 V → 4.71 V · +12 V → 10.40 V. El +12 V queda por debajo del mínimo aceptable (11.4 V). La fuente no entrega suficiente potencia.',
        ausente: '0 V en todas las salidas.',
      },
      inspeccion: {
        ok: 'La fuente luce normal. Su ventilador gira y los conectores están firmes.',
        floja: 'A simple vista se ve normal. Una fuente débil no siempre da señales visibles: por eso hay que medirla.',
        ausente: 'No hay fuente instalada.',
      },
    },
  },
  {
    id: 'ram',
    nombre: 'Memoria RAM',
    lecturas: {
      multimetro: { ok: noRam, floja: noRam, ausente: noRam },
      inspeccion: {
        ok: 'Módulos bien asentados y con los seguros cerrados.',
        floja: 'Un extremo del módulo está levantado y un seguro quedó abierto.',
        ausente: 'La ranura está vacía: falta el módulo.',
      },
    },
  },
  {
    id: 'video',
    nombre: 'Tarjeta de video',
    lecturas: {
      multimetro: { ok: noVideo, floja: noVideo, ausente: noVideo },
      inspeccion: {
        ok: 'Tarjeta bien insertada en la ranura, con su tornillo y su conector de energía firmes.',
        floja: 'La tarjeta está inclinada: no hace contacto completo con la ranura.',
        ausente: 'La ranura PCIe está vacía.',
      },
    },
  },
  {
    id: 'disco',
    nombre: 'Disco duro',
    lecturas: {
      multimetro: {
        ok: 'El conector de energía entrega +5 V y +12 V, dentro de tolerancia.',
        floja: 'El voltaje es intermitente: el conector está flojo.',
        ausente: 'No hay voltaje en el disco porque no está conectado a la fuente.',
      },
      inspeccion: {
        ok: 'Cable de datos y cable de energía conectados.',
        floja: 'El cable de datos está a medio conectar.',
        ausente: 'El disco está desconectado.',
      },
    },
  },
  {
    id: 'disipador',
    nombre: 'Disipador y ventilador',
    textos: { ok: 'Limpio', floja: 'Tapado de polvo', ausente: 'Sin disipador' },
    acciones: [
      { label: 'Limpiar con aire comprimido', estado: 'ok' },
      { label: 'Dejar que se llene de polvo', estado: 'floja' },
    ],
    lecturas: {
      multimetro: { ok: noDisipador, floja: noDisipador, ausente: noDisipador },
      inspeccion: {
        ok: 'Las aletas están limpias y el ventilador gira libremente.',
        floja: 'Una capa gruesa de polvo tapa las aletas y el ventilador. El aire casi no circula.',
        ausente: 'No hay disipador sobre el procesador.',
      },
    },
  },
]

// Cadena de arranque: se evalúa en orden y se detiene en la primera falla.
// "codigo" es el que mostraría una tarjeta POST (valores didácticos).
export const cadena = [
  {
    pieza: 'cable', beeps: [], pantalla: '', codigo: null,
    que: 'No llega corriente a la fuente: el equipo no hace nada (sin luces, sin ventilador, sin pitidos, y la tarjeta POST ni siquiera enciende).',
    haz: 'Verifica que el cable esté bien conectado al PC y al regulador o toma de corriente.',
    pagina: 993,
  },
  {
    pieza: 'fuente', beeps: ['c'], pantalla: '', codigo: '00',
    que: 'La fuente enciende, pero sus voltajes caen cuando el equipo exige potencia. El PC se reinicia en bucle o ni siquiera termina el POST.',
    haz: 'Mide los voltajes con el multímetro. Si están fuera de tolerancia (±5 %), reemplaza la fuente. Nunca la abras para repararla.',
    pagina: 987,
  },
  {
    pieza: 'ram', beeps: ['c', 'c', 'c'], pantalla: '', codigo: 'C1',
    que: 'El POST no encuentra memoria funcional y avisa con pitidos porque aún no puede usar el video.',
    haz: 'Apaga, desconecta y reasienta los módulos de RAM hasta oír el clic de los seguros.',
    pagina: 960,
  },
  {
    pieza: 'video', beeps: ['l', 'c', 'c'], pantalla: '', codigo: 'D0',
    que: 'El POST detecta que la tarjeta de video no responde. Hay pitidos y pantalla negra.',
    haz: 'Reasienta la tarjeta de video en su ranura y revisa el cable del monitor.',
    pagina: 960,
  },
  {
    pieza: 'disco', beeps: [], codigo: 'B2',
    pantalla: 'No bootable device found.\nInsert boot disk and press any key.',
    que: 'El POST termina bien, pero el BIOS no encuentra un dispositivo con sector de arranque.',
    haz: 'Revisa los cables de datos y de energía del disco y el orden de arranque en el BIOS.',
    pagina: 975,
  },
  {
    pieza: 'disipador', beeps: [], codigo: '7E',
    pantalla: 'Iniciando sistema...\n\nTemperatura CPU: 96 °C\nProtección térmica activada.\nApagando equipo.',
    que: 'El equipo arranca, pero el polvo impide que el procesador se enfríe. Al llegar a una temperatura crítica, la protección térmica lo apaga para evitar daños.',
    haz: 'Apaga y desconecta, limpia disipador y ventilador con aire comprimido (sujetando el ventilador) y revisa la ventilación del lugar.',
    pagina: 994,
  },
]

export const escenarios = [
  {
    id: 'no-enciende',
    titulo: 'El equipo no enciende',
    leccion: null,
    historia: 'Un compañero dice: "Presiono el botón y no pasa nada". Ni luces ni ventilador.',
    estado: { ...estadoInicialOk, cable: 'ausente' },
    pistas: [
      'Si no hay ninguna señal, piensa en lo primero de la cadena: ¿llega corriente?',
      'Prueba Inspección visual sobre las piezas externas y el Multímetro sobre el cable.',
      'Con Manos, selecciona el cable de corriente y conéctalo.',
    ],
    aprendizaje: 'Ante un equipo sin señales, se revisa primero lo más simple y externo (corriente) antes de abrirlo.',
  },
  {
    id: 'pitidos',
    titulo: 'Pitidos y pantalla negra',
    leccion: 'diagnostico',
    historia: 'El PC enciende y el ventilador gira, pero suena una serie de pitidos y no hay imagen.',
    estado: { ...estadoInicialOk, ram: 'floja' },
    pistas: [
      'Sin video, el POST usa pitidos para comunicarse. Cuenta cuántos son y de qué tipo.',
      'Tres pitidos cortos indican, en este simulador, un problema de memoria. Usa la Tarjeta POST para ver el código.',
      'Con Inspección visual verás que la RAM está levantada. Con Manos, reasiéntala.',
    ],
    aprendizaje: 'Los pitidos del POST avisan una falla cuando el video aún no funciona. Una RAM mal asentada es una causa muy común.',
  },
  {
    id: 'sin-disco',
    titulo: 'No encuentra el disco de arranque',
    leccion: 'arranque',
    historia: 'El POST pasa sin pitidos, pero el monitor muestra un mensaje de error.',
    estado: { ...estadoInicialOk, disco: 'ausente' },
    pistas: [
      'Sin pitidos, el hardware básico está bien: la falla está en una etapa posterior al POST.',
      'En la cadena de arranque, después del POST el BIOS busca un sector de arranque. Mide el disco con el Multímetro.',
      'Con Manos, selecciona el disco y conéctalo.',
    ],
    aprendizaje: 'Si el POST termina bien pero no carga el sistema, el problema está en el disco, sus cables o el orden de arranque.',
  },
  {
    id: 'fuente-debil',
    titulo: 'Fuente de poder débil',
    leccion: 'herramientas',
    historia: 'El PC se reinicia solo y a veces ni llega a mostrar imagen. Por fuera todo parece normal.',
    estado: { ...estadoInicialOk, fuente: 'floja' },
    pistas: [
      'Con Inspección visual la fuente se ve normal. Una falla eléctrica no siempre se ve.',
      'Cambia al Multímetro y mide la fuente. Compara cada voltaje con su valor esperado (±5 %).',
      'El +12 V está muy bajo. Con Manos, reemplaza la fuente por una buena.',
    ],
    aprendizaje: 'Las fallas eléctricas se confirman midiendo, no mirando. El multímetro sirve para voltajes, no para chips como la RAM.',
  },
  {
    id: 'sobrecalentamiento',
    titulo: 'El equipo se apaga solo',
    leccion: 'mantenimiento',
    historia: 'El PC funciona unos minutos y se apaga. Lleva dos años sin limpiarse y está pegado a la pared.',
    estado: { ...estadoInicialOk, disipador: 'floja' },
    pistas: [
      'Si arranca pero se apaga con el tiempo, sospecha de temperatura.',
      'Usa Inspección visual sobre el disipador y el ventilador.',
      'Con Manos, limpia el disipador con aire comprimido.',
    ],
    aprendizaje: 'El polvo y el calor son las causas más comunes de fallas evitables. La limpieza periódica es mantenimiento activo.',
  },
  {
    id: 'bootstrap',
    titulo: 'Equipo recién armado',
    leccion: 'solucion',
    historia: 'Armaste un PC nuevo y no arranca. Revisaste todo "rápido" y quedaron varias cosas mal. ¿Por dónde empiezas?',
    estado: { ...estadoInicialOk, ram: 'floja', video: 'floja', disco: 'ausente' },
    pistas: [
      'Hay más de una falla. Arréglalas de una en una y enciende después de cada cambio.',
      'La cadena avisa primero la falla más cercana al inicio. Escucha los pitidos y usa la Tarjeta POST.',
      'Orden probable: RAM, luego video, luego disco. Después de cada arreglo, vuelve a encender.',
    ],
    aprendizaje: 'Con el método bootstrap se corrige una cosa a la vez y se prueba tras cada cambio. Así sabes qué resolvió cada problema.',
  },
]