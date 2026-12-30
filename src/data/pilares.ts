/** Un pilar nuevo aquí crea su página, su filtro, su entrada de menú y su opción en el formulario. */
export interface Grupo { titulo?: string; nota?: string; items: [string, string][] }
export interface Pilar {
  id: string; nombre: string; filtro: string; necesidad: string; arte: string; foto?: [string, string];
  resumen: string; titulo: string; intro: string; grupos: Grupo[];
}

export const pilares: Pilar[] = [
  {
    id: 'software',
    nombre: 'Software y plataformas',
    filtro: 'Software',
    necesidad: 'Software y sistemas especializados',
    arte: 'panel',
    resumen: 'Sistemas a medida, portales web y tableros que ordenan la información y automatizan el trabajo.',
    titulo: 'Software hecho para cómo trabaja tu operación',
    intro: 'Desarrollamos la capa digital: la plataforma donde se registran los datos, se conectan los sistemas y se toman las decisiones.',
    grupos: [{ items: [
      ['Sitios y portales web', 'Desde la web corporativa hasta portales con usuarios, permisos y contenidos propios.'],
      ['Plataformas a medida', 'Sistemas especializados que siguen tu proceso, en lugar de obligarte a cambiarlo.'],
      ['Integraciones API', 'Conectamos los sistemas que ya usas para que el dato se registre una sola vez.'],
      ['Dashboards', 'Indicadores y alertas en una pantalla que se entiende sin pedir un reporte.'],
      ['Automatización de procesos', 'Aprobaciones, avisos y registros que avanzan sin perseguir correos ni hojas de cálculo.'],
    ] }],
  },
  {
    id: 'hardware-ia',
    nombre: 'Hardware + IA',
    filtro: 'IA + Hardware',
    necesidad: 'Integración Hardware + IA',
    arte: 'epp',
    resumen: 'Cámaras, sensores y equipos que interpretan lo que ocurre en el sitio y actúan en el momento.',
    titulo: 'Equipos que entienden lo que pasa en el sitio',
    intro: 'Unimos visión computacional, sensores e IoT con el software que los interpreta, para que un evento en planta se convierta en una acción.',
    grupos: [{ items: [
      ['Analítica de video', 'Uso de EPP, cruce de línea, conteo de personas y detección de eventos sobre la imagen de las cámaras.'],
      ['Control inteligente de acceso', 'Lectores biométricos, faciales y RFID, con alcoholímetro integrado al punto de ingreso.'],
      ['Control de personal', 'Registro de asistencia conectado con el control de acceso.'],
      ['Automatización de salas', 'Pantallas, audio, iluminación y climatización que responden al uso de la sala.'],
      ['Automatización y control', 'Integración de módulos de E/S para controlar y monitorear procesos.'],
      ['Sensores e IoT', 'Lecturas de equipos y ambientes reunidas en una misma plataforma.'],
    ] }],
  },
  {
    id: 'infraestructura',
    nombre: 'Infraestructura y comunicaciones',
    filtro: 'Infraestructura',
    necesidad: 'Infraestructura y comunicaciones',
    arte: 'redes',
    foto: ['equipo-certificacion', 'Técnico de Braicorp con casco y chaleco certifica el cableado de un gabinete de red'],
    resumen: 'Redes, energía, perifoneo y seguridad electrónica: la base física que sostiene todo lo demás.',
    titulo: 'La base física que sostiene todo lo demás',
    intro: 'Diseñamos, suministramos, instalamos y mantenemos las redes, la energía y los equipos en campo, listos para conectarse con el software.',
    grupos: [
      { titulo: 'Redes y telecomunicaciones', nota: 'Panduit, CommScope, Furukawa, Cisco, Ubiquiti, MikroTik y Grandstream.', items: [
        ['Cableado estructurado', 'Puntos de datos Cat 6, 6A y 7, gabinetes, patch panels y rotulado.'],
        ['Fibra óptica', 'Tendido, fusión, mediciones OTDR y enlaces entre edificios.'],
        ['Certificación de cableado', 'Cobre y fibra con Fluke DSX-8000, con nuestra marca Validación Integral.'],
        ['Redes inalámbricas', 'Site survey, access points y Wi-Fi empresarial.'],
        ['Networking', 'Switching, routing, VLAN, QoS y seguridad perimetral.'],
        ['Data center y servidores', 'Cuartos de comunicaciones, racks, PDU e instalación de servidores.'],
        ['Telefonía IP y videoconferencia', 'Centrales IP PBX, SIP trunk, IVR y salas con audio, video y pantallas.'],
        ['Radiocomunicaciones', 'Instalación y mantenimiento de equipos de radio.'],
      ] },
      { titulo: 'Energía e instalaciones', items: [
        ['Instalaciones eléctricas', 'Tubería IMC/EMT y cableado para alimentar los equipos.'],
        ['Bandejas y canalizaciones', 'Montaje de bandejas portacables y canalizaciones en planta.'],
        ['Tableros eléctricos', 'Armado, montaje y conexionado de tableros y gabinetes.'],
        ['UPS y respaldo de energía', 'Suministro e instalación de UPS y protección eléctrica.'],
        ['Trabajos electrónicos', 'Diagnóstico, reparación e integración de sistemas electrónicos.'],
      ] },
      { titulo: 'Seguridad electrónica y perifoneo', nota: 'Hikvision, Dahua, Axis, Bosch, ZKTeco, HID, Honeywell y Notifier.', items: [
        ['Perifoneo', 'Audio y notificación por voz para plantas y oficinas.'],
        ['CCTV y videovigilancia', 'Cámaras IP, analógicas, PTZ y térmicas, con grabación y almacenamiento.'],
        ['Detección y alarma contra incendios', 'Detectores, centrales, sirenas y estrobos según NFPA.'],
        ['Intrusión y alarmas', 'Sensores, barreras infrarrojas y notificación remota.'],
        ['Videoporteros e intercomunicadores', 'Control de ingreso en oficinas y edificios.'],
        ['Alarmas industriales', 'Alarmas de grúa, circulinas y señalización visual.'],
      ] },
      { titulo: 'Ingeniería y soporte', items: [
        ['Expedientes técnicos', 'Especialidades de detección y alarma contra incendios y comunicaciones.'],
        ['Especificaciones y planos', 'Especificaciones técnicas, memorias descriptivas y planos.'],
        ['Levantamiento y diagnóstico', 'Evaluación del estado de los sistemas y la infraestructura existente.'],
        ['Mantenimiento', 'Planes preventivos y atención correctiva, con informe técnico por servicio.'],
        ['Soporte TI bajo contrato', 'Mesa de ayuda, soporte en sitio y atención 24x7.'],
        ['Suministro de equipos', 'Equipos, repuestos y accesorios certificados.'],
      ] },
    ],
  },
];
