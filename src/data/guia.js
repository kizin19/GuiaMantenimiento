export const secciones = [
  {
    id: 'diagnostico',
    titulo: 'Diagnóstico del PC',
    pagina: 959,
    ilustracion: 'placa',
    leyenda: 'Componentes de la placa base que intervienen en el diagnóstico.',
    objetivo: 'Explicar qué hace el POST y qué herramientas permiten diagnosticar fallas.',
    intro: [
      'Diagnosticar es averiguar qué componente falla y por qué, antes de cambiar nada. Un buen diagnóstico ahorra tiempo y dinero, porque evita reemplazar piezas que estaban bien.',
      'El diagnóstico se apoya en tres niveles: lo que hace el hardware solo al encender (el POST), las pruebas dedicadas a cada dispositivo y las herramientas del sistema operativo.',
    ],
    temas: [
      {
        titulo: 'El POST',
        pagina: 960,
        texto: [
          'El POST (Power-On Self Test) es una rutina guardada en el BIOS que se ejecuta cada vez que enciendes el equipo, antes de cargar el sistema operativo. Comprueba lo esencial: procesador, memoria, controlador de video, teclado y otros dispositivos básicos.',
          'Si el POST detecta un problema, intenta avisarte. Cuando el video ya funciona, muestra un mensaje en pantalla. Pero si la falla está en la memoria o en el video, no puede mostrar nada, y por eso usa una secuencia de pitidos.',
          'Cada fabricante de BIOS (AMI, Award, Phoenix) define sus propios patrones de pitidos. Por eso lo correcto es anotar el patrón exacto y buscarlo en el manual de la placa base.',
        ],
      },
      {
        titulo: 'Diagnóstico de periféricos',
        pagina: 972,
        texto: [
          'Los periféricos (teclado, mouse, impresora, discos) suelen incluir sus propias pruebas. Por ejemplo, una impresora imprime una página de prueba y un disco duro puede revisarse con la utilidad de su fabricante, que lee su sistema de autodiagnóstico (SMART).',
          'Probar un periférico en otro equipo es una forma sencilla de saber si el problema está en el dispositivo o en el PC.',
        ],
      },
      {
        titulo: 'Diagnóstico del sistema operativo',
        pagina: 973,
        texto: [
          'Windows incluye varias herramientas. El Administrador de dispositivos muestra el hardware detectado y marca con un signo de advertencia los que no tienen controlador. El Visor de eventos guarda un registro de errores con fecha y hora.',
          'Desde la línea de comandos, chkdsk revisa el sistema de archivos del disco y sfc /scannow verifica y repara archivos protegidos del sistema.',
        ],
      },
      {
        titulo: 'Software comercial y gratuito',
        pagina: 974,
        texto: [
          'Las suites comerciales de diagnóstico están pensadas para talleres: ejecutan muchas pruebas y generan reportes. Son útiles, pero no siempre necesarias.',
          'Hay buenas alternativas gratuitas: MemTest86 para la memoria, CrystalDiskInfo para el estado del disco, HWMonitor para temperaturas y voltajes, y Prime95 para someter al procesador a una carga alta.',
        ],
      },
    ],
    claves: [
      'El POST se ejecuta antes que el sistema operativo.',
      'Si no hay video, los errores se anuncian con pitidos.',
      'Anota el patrón de pitidos y consulta el manual de la placa.',
      'Probar una pieza en otro equipo ayuda a aislar la falla.',
    ],
    aviso: { tipo: 'tip', texto: 'Prueba el laboratorio virtual: ahí puedes escuchar pitidos y usar una tarjeta POST simulada.' },
    laboratorio: 'pitidos',
  },
  {
    id: 'arranque',
    titulo: 'El proceso de arranque',
    pagina: 975,
    ilustracion: 'arranque',
    leyenda: 'Etapas del arranque, de la fuente de poder al sistema operativo.',
    objetivo: 'Ordenar las etapas del arranque e identificar en cuál falla un equipo.',
    intro: [
      'El arranque es una cadena: cada etapa depende de que la anterior haya salido bien. Por eso, el punto donde el equipo se detiene te dice qué componente revisar.',
      'Las primeras etapas dependen solo del hardware y son iguales sin importar el sistema operativo. Las últimas cambian según la versión de Windows.',
    ],
    temas: [
      {
        titulo: 'Arranque de hardware',
        pagina: 975,
        texto: [
          'Al presionar el botón de encendido, la fuente estabiliza sus voltajes y envía a la placa la señal Power Good. Mientras esa señal no llega, el procesador se mantiene en reinicio y no ejecuta nada.',
          'Con la señal recibida, el procesador salta a una dirección fija donde está el BIOS y empieza a ejecutarlo. Lo primero que corre es el POST.',
          'Terminado el POST, el BIOS consulta el orden de arranque, lee el primer sector del dispositivo elegido (el sector de arranque, o MBR en discos con ese esquema) y le cede el control.',
        ],
      },
      {
        titulo: 'DOS y Windows 9x/Me',
        pagina: 979,
        texto: [
          'DOS carga sus archivos de sistema y luego procesa CONFIG.SYS (controladores y configuración) y AUTOEXEC.BAT (comandos de inicio). Es un arranque simple y fácil de seguir paso a paso.',
          'Windows 9x/Me arranca primero con la base de DOS y después carga el entorno gráfico. Por eso conserva parte de ese comportamiento.',
        ],
      },
      {
        titulo: 'Windows 2000/XP',
        pagina: 980,
        texto: [
          'Estos sistemas usan un cargador llamado NTLDR, que lee el archivo boot.ini para saber qué sistemas hay instalados y mostrar el menú de selección si hay más de uno.',
        ],
      },
      {
        titulo: 'Windows Vista/7',
        pagina: 981,
        texto: [
          'Cambian el esquema anterior por el Administrador de arranque (bootmgr), que lee la configuración desde el almacén BCD en lugar de boot.ini. Es más flexible y se repara con herramientas de recuperación del propio sistema.',
        ],
      },
    ],
    claves: [
      'Power Good → CPU ejecuta BIOS → POST → busca dispositivo de arranque → cargador → sistema operativo.',
      'Sin video ni pitidos: revisa fuente, placa o CPU.',
      'POST correcto pero no carga el sistema: revisa disco, orden de arranque o cargador.',
    ],
    aviso: { tipo: 'tip', texto: 'Si conoces el orden de las etapas, puedes deducir la causa solo viendo en qué punto se detiene el equipo.' },
    laboratorio: 'sin-disco',
  },
  {
    id: 'herramientas',
    titulo: 'Herramientas de mantenimiento',
    pagina: 982,
    ilustracion: 'herramientas',
    leyenda: 'Herramientas básicas para armar, limpiar y medir.',
    objetivo: 'Elegir la herramienta adecuada y trabajar con seguridad.',
    intro: [
      'Con pocas herramientas bien elegidas se resuelve la mayoría de los casos. Lo más importante no es la herramienta, sino trabajar de forma segura, tanto para ti como para los componentes.',
    ],
    temas: [
      {
        titulo: 'Herramientas manuales',
        pagina: 982,
        texto: [
          'Lo básico: destornilladores Phillips y Torx, pinzas de punta fina, una linterna y un recipiente para no perder tornillos. Conviene que las puntas sean magnéticas, pero lejos de discos y medios magnéticos.',
          'También son útiles bolsas antiestáticas para guardar piezas y cinchos para ordenar cables.',
        ],
      },
      {
        titulo: 'Seguridad',
        pagina: 986,
        texto: [
          'La descarga electrostática (ESD) puede dañar chips con voltajes que ni siquiera sientes. Usa una pulsera antiestática conectada a tierra, o toca el chasis metálico antes de manipular piezas, y sujeta las tarjetas por los bordes.',
          'Apaga y desconecta el equipo antes de abrirlo. No abras la fuente de poder ni monitores CRT: pueden conservar carga peligrosa aun apagados.',
        ],
      },
      {
        titulo: 'Equipo de prueba',
        pagina: 987,
        texto: [
          'El multímetro mide voltaje, corriente y continuidad. En una fuente ATX se esperan +3.3 V, +5 V y +12 V con una tolerancia de alrededor del 5 %.',
          'El probador de fuente hace esa comprobación de forma rápida. La tarjeta POST muestra códigos numéricos cuando no hay video, y los conectores loopback permiten probar puertos de red, serie o paralelo.',
        ],
      },
      {
        titulo: 'Herramientas para el entusiasta',
        pagina: 992,
        texto: [
          'Para quienes arman y optimizan equipos: pasta térmica, aire comprimido, alcohol isopropílico y kits de limpieza de contactos.',
        ],
      },
    ],
    claves: [
      'Equipo apagado y desconectado antes de abrirlo.',
      'Protégete de la ESD con pulsera antiestática.',
      'Cada herramienta sirve para algo específico: el multímetro mide, no prueba chips.',
    ],
    aviso: { tipo: 'seguridad', texto: 'Nunca abras una fuente de poder. Aun desconectada, puede retener carga peligrosa.' },
    laboratorio: 'fuente-debil',
  },
  {
    id: 'mantenimiento',
    titulo: 'Mantenimiento preventivo',
    pagina: 993,
    ilustracion: 'mantenimiento',
    leyenda: 'Frecuencia sugerida de las tareas activas.',
    objetivo: 'Distinguir el mantenimiento activo del pasivo y planear su frecuencia.',
    intro: [
      'Prevenir cuesta menos que reparar. El mantenimiento preventivo combina tareas que tú realizas periódicamente (activo) con condiciones del entorno que reducen el desgaste (pasivo).',
    ],
    temas: [
      {
        titulo: 'Procedimientos activos',
        pagina: 994,
        texto: [
          'Incluyen limpiar el polvo interno, revisar que los conectores y tarjetas sigan bien asentados, limpiar contactos, respaldar datos y mantener actualizados el sistema y el antivirus.',
          'El polvo es el enemigo principal: tapa disipadores y ventiladores, sube la temperatura y acorta la vida de los componentes. Al usar aire comprimido, sujeta el ventilador para que no gire libremente y sopla en ráfagas cortas.',
          'Cambia la pasta térmica solo si el procesador se sobrecalienta, ya que desmontar el disipador sin necesidad también tiene riesgos.',
        ],
      },
      {
        titulo: 'Procedimientos pasivos',
        pagina: 999,
        texto: [
          'Se refieren al entorno: temperatura moderada, buena ventilación, humedad ni muy baja (estática) ni muy alta (corrosión) y un lugar sin golpes, vibración ni luz solar directa.',
          'La protección eléctrica también cuenta: un regulador o supresor de picos protege contra variaciones de voltaje, y un UPS además mantiene el equipo encendido unos minutos si se va la luz.',
        ],
      },
    ],
    claves: [
      'Activo: lo haces tú de forma periódica.',
      'Pasivo: condiciones del entorno que reducen el desgaste.',
      'El polvo y el calor son las principales causas de fallas evitables.',
    ],
    aviso: { tipo: 'seguridad', texto: 'No uses aspiradora doméstica dentro del equipo: genera estática. Usa aire comprimido o una aspiradora antiestática.' },
    laboratorio: 'sobrecalentamiento',
  },
  {
    id: 'solucion',
    titulo: 'Solución de problemas',
    pagina: 1003,
    ilustracion: 'solucion',
    leyenda: 'Razonamiento básico para ubicar una falla.',
    objetivo: 'Aplicar un método ordenado para aislar la causa de una falla.',
    intro: [
      'Solucionar problemas es un método, no adivinar. Se parte de lo más simple, se cambia una sola cosa a la vez y se anota lo que se hace. Así sabes qué funcionó y puedes deshacer lo que no.',
    ],
    temas: [
      {
        titulo: '¿Reparar o reemplazar?',
        pagina: 1003,
        texto: [
          'Compara el costo de la reparación con el de un reemplazo equivalente. Si reparar cuesta más de la mitad, o la pieza ya es obsoleta, normalmente conviene reemplazar. Considera también tu tiempo y la garantía.',
        ],
      },
      {
        titulo: 'Reemplazo de piezas',
        pagina: 1004,
        texto: [
          'Consiste en sustituir la pieza sospechosa por otra que sepas que funciona. Si el problema desaparece, encontraste la causa. Hazlo con una pieza a la vez; si cambias dos, no sabrás cuál era la culpable.',
        ],
      },
      {
        titulo: 'Método bootstrap',
        pagina: 1004,
        texto: [
          'Se arranca el equipo solo con lo mínimo: fuente, placa, procesador, memoria y video. Si funciona, se agregan los demás componentes uno por uno. El que haga fallar el arranque al agregarse es el culpable.',
          'Es especialmente útil en equipos recién armados o con fallas que no logras ubicar.',
        ],
      },
      {
        titulo: 'Problemas durante el POST',
        pagina: 1006,
        texto: [
          'Anota los pitidos o mensajes exactos y consúltalos en el manual de la placa. Las causas más comunes son memoria mal asentada, tarjeta de video floja o un teclado defectuoso.',
        ],
      },
      {
        titulo: 'Problemas con software y tarjetas',
        pagina: 1006,
        texto: [
          'Si falla un programa, revisa la memoria, el disco, la presencia de malware y los controladores. Si una tarjeta de expansión no funciona, comprueba que esté bien insertada, que tenga su controlador y que no tenga conflicto con otro dispositivo.',
        ],
      },
    ],
    claves: [
      'Parte de lo simple: cables, conexiones, corriente.',
      'Cambia una sola cosa a la vez.',
      'Anota todo lo que pruebas y respalda tus datos antes de intervenir.',
    ],
    aviso: { tipo: 'tip', texto: 'Pon en práctica el método en el laboratorio virtual: tres casos con herramientas y pistas.' },
    laboratorio: 'bootstrap',
  },
]