/** Datos de la empresa, según la presentación corporativa 2026. */
export const sitio = {
  nombre: 'Braicorp',
  razonSocial: 'BRAICORP INGENIEROS S.A.C.',
  ruc: '20600956419',
  concepto: 'Ingeniería y desarrollo de ecosistemas tecnológicos',
  direccion: 'Calle Los Cedros 285, San Isidro, Lima',
  cobertura: 'Proyectos en todo el Perú',
  /** El primero de la lista recibe los mensajes del formulario; los demás van en copia. */
  contactos: [
    { nombre: 'Fiorella Rochabrum Sánchez', cargo: 'Ejecutivo de Desarrollo de Negocios', telefono: '+51 962 575 636', correo: 'fiorella.rochabrum@braicorp.com' },
    { nombre: 'Oscar Frank Rodríguez Bravo', cargo: 'Gerente General', telefono: '+51 993 738 697', correo: 'frodriguez@braicorp.com' },
  ],
};

export const cifras = [
  ['2016', 'año de fundación'],
  ['300+', 'proyectos y servicios'],
  ['20+', 'clientes públicos y privados'],
  ['5,600+', 'puntos de red certificados'],
];

export const clientes = {
  /** Archivo en public/img/clientes, nombre, ancho y alto. */
  logos: [
    ['securitas', 'Securitas', 300, 153],
    ['onpe', 'ONPE, Oficina Nacional de Procesos Electorales', 211, 105],
    ['contraloria', 'La Contraloría General de la República del Perú', 318, 135],
    ['san-martin-de-porres', 'Municipalidad de San Martín de Porres', 235, 236],
    ['industrias-del-envase', 'Industrias del Envase', 185, 235],
  ] as [string, string, number, number][],
  nombres: ['MINSUR', 'Kellyplastic', 'Talma', 'Bodytech', 'OAC', 'E-Business Distribution Perú', 'DEE Consultores', 'One Touch Solutions', 'JRC Ingeniería y Construcción'],
};

export const menu = [
  { href: '/', texto: 'Inicio' },
  { href: '/soluciones/', texto: 'Soluciones', pilares: true },
  { href: '/proyectos/', texto: 'Proyectos' },
  { href: '/lab/', texto: 'Lab' },
  { href: '/nosotros/', texto: 'Nosotros' },
];
