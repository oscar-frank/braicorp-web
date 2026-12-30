/** Datos generales de la empresa. Un valor null se muestra en la web como «Por confirmar». */
export const sitio = {
  nombre: 'Braicorp',
  concepto: 'Ingeniería y desarrollo de ecosistemas tecnológicos',
  correo: null as string | null,
  telefono: null as string | null,
  ubicacion: null as string | null,
  /** URL que recibe el formulario por POST (JSON). Con null, el formulario no envía y lo dice. */
  formulario: null as string | null,
};

export const menu = [
  { href: '/', texto: 'Inicio' },
  { href: '/soluciones/', texto: 'Soluciones', pilares: true },
  { href: '/proyectos/', texto: 'Proyectos' },
  { href: '/lab/', texto: 'Lab' },
  { href: '/nosotros/', texto: 'Nosotros' },
];
