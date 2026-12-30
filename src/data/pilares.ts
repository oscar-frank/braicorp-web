/** Un pilar nuevo aquí crea su página, su filtro, su entrada de menú y su opción en el formulario. */
export const pilares = [
  {
    id: 'software',
    nombre: 'Software y plataformas',
    filtro: 'Software',
    necesidad: 'Software y sistemas especializados',
    arte: 'panel',
    resumen: 'Sistemas a medida, portales web y tableros que ordenan la información y automatizan el trabajo.',
    titulo: 'Software hecho para cómo trabaja tu operación',
    intro: 'Desarrollamos la capa digital: la plataforma donde se registran los datos, se conectan los sistemas y se toman las decisiones.',
    capacidades: [
      ['Sitios y portales web', 'Desde la web corporativa hasta portales con usuarios, permisos y contenidos propios.'],
      ['Plataformas a medida', 'Sistemas especializados que siguen tu proceso, en lugar de obligarte a cambiarlo.'],
      ['Integraciones API', 'Conectamos los sistemas que ya usas para que el dato se registre una sola vez.'],
      ['Dashboards', 'Indicadores y alertas en una pantalla que se entiende sin pedir un reporte.'],
      ['Automatización de procesos', 'Aprobaciones, avisos y registros que avanzan sin perseguir correos ni hojas de cálculo.'],
    ],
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
    capacidades: [
      ['Analítica de video', 'Detección del uso de equipos de protección personal (EPP) sobre la imagen de las cámaras.'],
      ['Control inteligente de acceso', 'Biometría y alcoholímetro integrados al punto de ingreso.'],
      ['Automatización de salas', 'Pantallas, audio, iluminación y climatización que responden al uso de la sala.'],
      ['Sensores e IoT', 'Lecturas de equipos y ambientes reunidas en una misma plataforma.'],
    ],
  },
  {
    id: 'infraestructura',
    nombre: 'Infraestructura y comunicaciones',
    filtro: 'Infraestructura',
    necesidad: 'Infraestructura y comunicaciones',
    arte: 'redes',
    resumen: 'Redes, perifoneo, seguridad electrónica e instalaciones: la base física que sostiene todo lo demás.',
    titulo: 'La base física que sostiene todo lo demás',
    intro: 'Diseñamos e instalamos las redes y los equipos en campo, pensados desde el inicio para conectarse con el software.',
    capacidades: [
      ['Seguridad electrónica', 'Videovigilancia, control de acceso y alarmas como parte de un sistema, no como equipos aislados.'],
      ['Perifoneo', 'Avisos y mensajes por zonas, manuales o activados por un evento.'],
      ['Redes', 'Cableado, conectividad inalámbrica y equipos de red para oficinas y plantas.'],
      ['Comunicaciones', 'Enlaces entre áreas, sedes y personal en campo.'],
      ['Instalaciones generales', 'Canalizaciones, tableros y montaje de los equipos que el proyecto necesita.'],
    ],
  },
] as const;

export type PilarId = (typeof pilares)[number]['id'];
