# Web de Braicorp

[![Portada de la web de Braicorp](docs/portada.webp)](docs/capturas.md)

**[Ver las capturas de todas las páginas](docs/capturas.md)**

Sitio estático hecho con [Astro](https://astro.build).

```sh
npm install
npm run dev          # desarrollo en http://localhost:4321
npm run build        # genera dist/
npm run vista-unica  # todas las páginas en un solo HTML para compartir una vista previa
```

## Dónde se cambia cada cosa

- `src/data/sitio.ts`: contactos, dirección, cifras, clientes y menú.
- `src/data/pilares.ts`: los pilares y sus servicios. Añadir uno crea su página, filtro, entrada de menú y opción de contacto.
- `src/data/soluciones.ts`: las soluciones. Añadir una crea su página y la suma al menú, al catálogo y a su pilar.
- `src/data/sectores.ts`: la entrada por tipo de organización.
- `src/components/planta.ts`: ilustración de la planta, sus encuadres y los objetos del catálogo.
- `src/styles/global.css`: colores y estilos.
- `public/img/`: logotipo, fotos y logos de clientes, tomados de la presentación corporativa 2026.

## Enlace para compartir (GitHub Pages)

Cada cambio en `main` actualiza https://oscar-frank.github.io/braicorp-web/ mediante `.github/workflows/pages.yml`. Requiere elegir **GitHub Actions** en Settings, Pages, Source.

Esa versión es para recibir comentarios: no aparece en buscadores y su formulario avisa de que no envía.

## Formulario de contacto

`src/pages/api/contacto.ts` envía cada mensaje por SMTP al primer contacto de `src/data/sitio.ts`, con copia a los demás. Al responder, el correo va al visitante.

La web está preparada para Vercel. Define allí estas variables de entorno (también en `.env` para probar en local); están descritas en `.env.example`:

- `SMTP_HOST`, `SMTP_PORT`: servidor de correo saliente. El puerto es 465 o 587.
- `SMTP_USER`, `SMTP_PASS`: buzón que envía y su contraseña de aplicación.

`vercel.json` pide a los buscadores que no muestren las direcciones `.vercel.app`, que se usan para pruebas. No afecta al dominio definitivo.

Sin ellas, el formulario responde que no está disponible y muestra el correo de contacto. Nunca subas la contraseña al repositorio.
