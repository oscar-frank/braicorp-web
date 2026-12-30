# Web de Braicorp

Sitio estático hecho con [Astro](https://astro.build).

```sh
npm install
npm run dev          # desarrollo en http://localhost:4321
npm run build        # genera dist/
npm run vista-unica  # todas las páginas en un solo HTML para compartir una vista previa
```

## Dónde se cambia cada cosa

- `src/data/sitio.ts`: contactos, dirección, cifras, clientes, menú y destino del formulario.
- `src/data/pilares.ts`: los pilares y sus servicios. Añadir uno crea su página, filtro, entrada de menú y opción de contacto.
- `src/data/soluciones.ts`: las tarjetas de la vitrina.
- `src/components/planta.ts`: ilustración de la planta y sus encuadres.
- `src/styles/global.css`: colores y estilos.
- `public/img/`: logotipo, fotos y logos de clientes, tomados de la presentación corporativa 2026.

## Formulario

Sin `formulario` en `sitio.ts`, abre el programa de correo del visitante con el mensaje preparado. Con una URL, envía los datos por POST.
