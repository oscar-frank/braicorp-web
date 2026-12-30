# Web de Braicorp

[![Portada de la web de Braicorp](docs/portada.webp)](https://braicorp-web.vercel.app)

**[Abrir la web de pruebas](https://braicorp-web.vercel.app)** · [Capturas](docs/capturas.md) · [Versiones](docs/versiones.md) · [Publicación y formulario](docs/publicacion.md)

Sitio estático hecho con [Astro](https://astro.build) y publicado en Vercel.

## Dónde está cada cosa

| Carpeta | Contenido |
| --- | --- |
| `src/data/` | Textos y datos: es lo que más se edita |
| `src/pages/` | Una página por archivo, y el envío del formulario en `api/` |
| `src/components/` | Secciones que usan las páginas |
| `src/ilustraciones/` | Dibujos de la planta, los objetos y las pantallas |
| `src/layouts/` | Cabecera, menú y pie comunes |
| `src/styles/`, `src/scripts/` | Colores y estilos; menú, filtros y animaciones |
| `public/img/` | Logotipo, fotos y logos de clientes, de la presentación corporativa 2026 |
| `docs/` | Capturas, versiones y publicación |
| `scripts/` | Vista previa en un archivo y copia para GitHub Pages |
| `.claude/skills/` | Guías de diseño instaladas ([origen](.claude/skills/ORIGEN.md)) |

## Qué archivo cambiar

- `src/data/sitio.ts`: contactos, dirección, cifras, clientes y menú.
- `src/data/pilares.ts`: los pilares y sus servicios. Añadir uno crea su página, filtro, entrada de menú y opción de contacto.
- `src/data/soluciones.ts`: las soluciones. Añadir una crea su página y la suma al menú, al catálogo y a su pilar.
- `src/data/sectores.ts`: la entrada por tipo de organización.

## Trabajar en local

```sh
npm install
npm run dev          # desarrollo en http://localhost:4321
npm run build        # compila la web para Vercel
npm run vista-unica  # todas las páginas en un solo HTML para compartir una vista previa
```
