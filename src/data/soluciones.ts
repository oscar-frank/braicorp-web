type Fila = [dato: string, valor: string, alerta?: boolean];
export interface Solucion {
  id: string; pilar: string; arte: string; nombre: string; resumen: string;
  /** Recorrido del dato: qué se capta, qué hace el sistema y qué se decide. */
  campo: string; sistema: string; decision: string;
  /** Qué hacemos, según la presentación corporativa y la arquitectura de la web. */
  incluye: [string, string][];
  marcas?: string;
  /** Otras soluciones con las que se combina: id y para qué. */
  conecta: [string, string][];
  /** Ejemplo ilustrado. `foco` es [izquierda, arriba, ancho, alto] en % del encuadre. */
  ejemplo: { lugar: string; foco?: [number, number, number, number]; lectura: string; filas: Fila[]; cambia: [string, string, string]; accion: string };
}

/** Una solución nueva aquí crea su página y aparece en el menú, el catálogo y su pilar. */
export const soluciones: Solucion[] = [
  { id: 'plataformas', pilar: 'software', arte: 'panel', nombre: 'Plataformas web especializadas',
    resumen: 'Sistemas a medida para registrar, consultar y gestionar tu operación.',
    campo: 'Cada área registra su información desde el navegador.',
    sistema: 'La plataforma valida los datos y aplica las reglas del proceso.',
    decision: 'Todos trabajan sobre la misma versión y ven qué está pendiente.',
    incluye: [['Sitios y portales web', 'Desde la web corporativa hasta portales con usuarios, permisos y contenidos propios.'], ['Plataformas a medida', 'Sistemas especializados que siguen tu proceso, en lugar de obligarte a cambiarlo.'], ['Ingeniería completa', 'El mismo equipo cubre el software, los equipos y la red donde funciona.']],
    conecta: [['dashboards', 'Para ver los indicadores de la plataforma en un tablero.'], ['procesos', 'Para que cada registro avance a su siguiente responsable.'], ['alcoholimetro', 'Para guardar los ingresos y sus resultados.']],
    ejemplo: { lugar: 'Registro de servicios', foco: [34, 69, 65, 13], lectura: 'Falta un documento', filas: [['Servicio', 'Mantenimiento'], ['Informe técnico', 'Pendiente', true]], cambia: ['Responsable', 'Sin avisar', 'Avisado'], accion: 'Avisar al responsable' } },
  { id: 'dashboards', pilar: 'software', arte: 'grafico', nombre: 'Integraciones API y dashboards',
    resumen: 'Tus sistemas conectados y sus indicadores reunidos en una pantalla.',
    campo: 'Los datos ya existen, repartidos en varios sistemas.',
    sistema: 'Las integraciones los reúnen y los mantienen actualizados.',
    decision: 'Un tablero muestra el estado de la operación y sus desvíos.',
    incluye: [['Integraciones API', 'Conectamos los sistemas que ya usas para que el dato se registre una sola vez.'], ['Dashboards', 'Indicadores y alertas en una pantalla que se entiende sin pedir un reporte.'], ['Datos de campo', 'Lecturas de equipos y ambientes reunidas en una misma plataforma.']],
    conecta: [['plataformas', 'Para mostrar lo que cada área registra.'], ['epp', 'Para seguir las alertas de seguridad por zona.'], ['redes', 'Para que los datos lleguen desde todo el sitio.']],
    ejemplo: { lugar: 'Tablero de operación', foco: [85, 58, 12, 42], lectura: 'Sobre lo habitual', filas: [['Fuentes conectadas', '3 sistemas'], ['Indicador', 'Desvío', true]], cambia: ['Detalle', 'Sin abrir', 'Abierto'], accion: 'Ver el detalle' } },
  { id: 'procesos', pilar: 'software', arte: 'flujo', nombre: 'Automatización de procesos',
    resumen: 'Solicitudes, aprobaciones y avisos que avanzan solos.',
    campo: 'Una solicitud entra por formulario, correo u otro sistema.',
    sistema: 'El flujo la asigna, la valida y avisa a cada responsable.',
    decision: 'Cada caso tiene un estado visible y un historial completo.',
    incluye: [['Aprobaciones y avisos', 'Avanzan sin perseguir correos ni hojas de cálculo.'], ['Registro único', 'Cada caso conserva sus datos, su responsable y su historial.'], ['Conexión con tus sistemas', 'El flujo recibe y entrega información por integraciones API.']],
    conecta: [['plataformas', 'Para iniciar un flujo desde un registro.'], ['dashboards', 'Para ver qué casos están detenidos.'], ['salas', 'Para preparar la sala al confirmar una reunión.']],
    ejemplo: { lugar: 'Solicitud de compra', foco: [80, 70, 20, 21], lectura: 'Espera aprobación', filas: [['Solicitud', 'Validada'], ['Aprobación', 'Pendiente', true]], cambia: ['Estado', 'En revisión', 'Aprobada'], accion: 'Aprobar solicitud' } },
  { id: 'epp', pilar: 'hardware-ia', arte: 'epp', nombre: 'Control de uso de EPP por video',
    resumen: 'Las cámaras verifican casco y chaleco, y avisan cuando falta alguno.',
    campo: 'Las cámaras observan la zona de trabajo.',
    sistema: 'La IA reconoce a cada persona y comprueba si lleva casco y chaleco.',
    decision: 'El supervisor recibe la alerta y puede activar un aviso por perifoneo.',
    incluye: [['Verificación de EPP', 'Casco y chaleco, comprobados sobre la imagen de las cámaras.'], ['Más eventos de video', 'Cruce de línea, conteo de personas y detección de eventos.'], ['Cámaras y red', 'Diseñamos, suministramos e instalamos los equipos que la analítica necesita.']],
    marcas: 'Hikvision, Dahua, Axis y Bosch',
    conecta: [['perifoneo', 'Para avisar por voz en la zona donde falta el casco.'], ['dashboards', 'Para seguir las alertas por zona.'], ['redes', 'Para llevar el video hasta donde se analiza.']],
    ejemplo: { lugar: 'Zona de carga', lectura: 'Persona 2: falta casco', filas: [['Persona 1', 'Casco y chaleco'], ['Persona 2', 'Falta casco', true]], cambia: ['Aviso por perifoneo', 'Sin enviar', 'Enviado'], accion: 'Enviar aviso' } },
  { id: 'alcoholimetro', pilar: 'hardware-ia', arte: 'acceso', nombre: 'Alcoholímetro para ingreso a planta',
    resumen: 'La prueba se hace en el punto de acceso y el torniquete responde al resultado.',
    campo: 'La persona se identifica y sopla en el equipo del ingreso.',
    sistema: 'El sistema asocia el resultado con la persona y aplica la regla definida.',
    decision: 'El acceso se habilita o se detiene, y el registro queda guardado.',
    incluye: [['Identificación', 'Lectores biométricos, faciales y RFID en el punto de ingreso.'], ['Alcoholímetro integrado', 'El resultado llega al control de acceso, sin pasos manuales.'], ['Control de personal', 'Registro de asistencia conectado con el control de acceso.']],
    marcas: 'ZKTeco y HID',
    conecta: [['seguridad', 'Para verlo junto a las cámaras y alarmas del ingreso.'], ['plataformas', 'Para consultar los registros por persona y turno.'], ['procesos', 'Para avisar al responsable cuando se detiene un ingreso.']],
    ejemplo: { lugar: 'Ingreso principal', foco: [53, 15, 15, 44], lectura: 'Resultado: 0,00 g/L', filas: [['Identidad', 'Verificada'], ['Alcoholímetro', '0,00 g/L']], cambia: ['Torniquete', 'Cerrado', 'Abierto'], accion: 'Habilitar acceso' } },
  { id: 'salas', pilar: 'hardware-ia', arte: 'sala', nombre: 'Automatización de salas con IA',
    resumen: 'La sala prepara pantalla, audio, luz y clima cuando empieza la reunión.',
    campo: 'Los sensores detectan que la sala está en uso.',
    sistema: 'El sistema elige la configuración adecuada para la reunión.',
    decision: 'Pantalla, audio, luz y clima se ajustan, y se apagan al terminar.',
    incluye: [['Pantalla y audio', 'Salas de reuniones con audio, video y pantallas.'], ['Luz y clima', 'Responden al uso real de la sala.'], ['Videoconferencia', 'Integrada con las comunicaciones de la empresa.']],
    conecta: [['redes', 'Para dar conexión a la videoconferencia.'], ['procesos', 'Para preparar la sala según la agenda.'], ['dashboards', 'Para conocer el uso de cada sala.']],
    ejemplo: { lugar: 'Sala de reuniones', foco: [51, 3, 39, 62], lectura: 'Reunión en curso', filas: [['Ocupación', 'En uso'], ['Configuración', 'Presentación']], cambia: ['Pantalla y audio', 'Apagados', 'Encendidos'], accion: 'Preparar sala' } },
  { id: 'seguridad', pilar: 'infraestructura', arte: 'camara', nombre: 'Seguridad electrónica',
    resumen: 'Videovigilancia, accesos y alarmas que funcionan como un solo sistema.',
    campo: 'Cámaras, lectores y sensores cubren los puntos críticos.',
    sistema: 'Los eventos de todos los equipos llegan a una sola consola.',
    decision: 'El personal ve qué ocurrió y dónde, y responde con contexto.',
    incluye: [['CCTV y videovigilancia', 'Cámaras IP, analógicas, PTZ y térmicas, con grabación y almacenamiento.'], ['Control de acceso', 'Lectores biométricos, RFID y faciales, cerraduras y controladoras.'], ['Detección y alarma contra incendios', 'Detectores, centrales, sirenas y estrobos según NFPA.'], ['Intrusión y alarmas', 'Sensores, barreras infrarrojas y notificación remota.']],
    marcas: 'Hikvision, Dahua, Axis, Bosch, ZKTeco, HID, Honeywell y Notifier',
    conecta: [['epp', 'Para que las mismas cámaras verifiquen el uso de EPP.'], ['perifoneo', 'Para avisar por voz cuando salta una alarma.'], ['alcoholimetro', 'Para sumar la prueba al control de acceso.']],
    ejemplo: { lugar: 'Perímetro norte', foco: [32, 11, 30, 46], lectura: 'Cámara en línea', filas: [['Video', 'Grabando'], ['Barrera infrarroja', 'Activada', true]], cambia: ['Evento', 'Por revisar', 'Revisado'], accion: 'Marcar como revisado' } },
  { id: 'perifoneo', pilar: 'infraestructura', arte: 'perifoneo', nombre: 'Perifoneo y comunicaciones',
    resumen: 'Mensajes claros por zona, programados o activados por un evento.',
    campo: 'Los altavoces cubren cada zona del sitio.',
    sistema: 'La consola dirige el mensaje a las zonas que correspondan.',
    decision: 'El aviso llega a quien debe oírlo, sin interrumpir al resto.',
    incluye: [['Perifoneo', 'Audio y notificación por voz para plantas y oficinas.'], ['Telefonía IP', 'Centrales IP PBX, SIP trunk, IVR y comunicaciones unificadas.'], ['Radiocomunicaciones', 'Instalación y mantenimiento de equipos de radio.'], ['Alarmas industriales', 'Alarmas de grúa, circulinas y señalización visual.']],
    conecta: [['epp', 'Para responder a una alerta de EPP con un aviso.'], ['seguridad', 'Para acompañar una alarma con instrucciones.'], ['redes', 'Para llevar el audio a cada zona.']],
    ejemplo: { lugar: 'Patio de maniobras', foco: [30, 24, 38, 40], lectura: 'Zona 3 seleccionada', filas: [['Altavoces', 'En línea'], ['Zona', 'Patio de maniobras']], cambia: ['Mensaje', 'Listo', 'Emitido'], accion: 'Emitir mensaje' } },
  { id: 'redes', pilar: 'infraestructura', arte: 'redes', nombre: 'Redes e instalaciones',
    resumen: 'Cableado, conectividad y montaje listos para crecer.',
    campo: 'Relevamos el sitio, los equipos y los puntos de conexión.',
    sistema: 'La red separa y protege el tráfico de cada servicio.',
    decision: 'Se pueden sumar equipos y áreas sin rehacer la instalación.',
    incluye: [['Cableado y fibra', 'Puntos Cat 6, 6A y 7, fusión de fibra y mediciones OTDR.'], ['Certificación', 'Cobre y fibra con Fluke DSX-8000, con nuestra marca Validación Integral.'], ['Redes y Wi-Fi', 'Switching, routing, VLAN, seguridad perimetral y access points.'], ['Energía', 'Tableros, canalizaciones, UPS y protección eléctrica.']],
    marcas: 'Panduit, CommScope, Furukawa, Cisco, Ubiquiti, MikroTik y Grandstream',
    conecta: [['seguridad', 'Para dar a las cámaras una red propia.'], ['salas', 'Para dar conexión a las videoconferencias.'], ['dashboards', 'Para reunir los datos de todo el sitio.']],
    ejemplo: { lugar: 'Cuarto de comunicaciones', foco: [12, 6, 50, 87], lectura: 'Enlace medido', filas: [['Enlace', 'Fibra entre edificios'], ['Medición', 'PASS']], cambia: ['Informe', 'Pendiente', 'Entregado'], accion: 'Entregar informe' } },
];
export const ruta = (s: Solucion) => `/soluciones/${s.pilar}/${s.id}/`;
