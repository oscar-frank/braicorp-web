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
  /** URL que recibe el formulario por POST (JSON). Con null se abre el programa de correo del visitante. */
  formulario: null as string | null,
};

export const cifras = [
  ['2016', 'año de fundación'],
  ['300+', 'proyectos y servicios'],
  ['20+', 'clientes públicos y privados'],
  ['5,600+', 'puntos de red certificados'],
];

export const clientes = {
  logos: [
    ['securitas', 'Securitas'],
    ['onpe', 'ONPE, Oficina Nacional de Procesos Electorales'],
    ['contraloria', 'La Contraloría General de la República del Perú'],
    ['san-martin-de-porres', 'Municipalidad de San Martín de Porres'],
    ['industrias-del-envase', 'Industrias del Envase'],
  ],
  nombres: ['MINSUR', 'Kellyplastic', 'Talma', 'Bodytech', 'OAC', 'E-Business Distribution Perú', 'DEE Consultores', 'One Touch Solutions', 'JRC Ingeniería y Construcción'],
};

export const menu = [
  { href: '/', texto: 'Inicio' },
  { href: '/soluciones/', texto: 'Soluciones', pilares: true },
  { href: '/proyectos/', texto: 'Proyectos' },
  { href: '/lab/', texto: 'Lab' },
  { href: '/nosotros/', texto: 'Nosotros' },
];
