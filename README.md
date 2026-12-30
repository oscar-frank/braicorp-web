# Web de Braicorp

Sitio estático hecho con [Astro](https://astro.build).

```sh
npm install
npm run dev          # desarrollo en http://localhost:4321
npm run build        # genera dist/
npm run vista-unica  # todas las páginas en un solo HTML para compartir una vista previa
```

## Dónde se cambia cada cosa

- `src/data/sitio.ts`: correo, teléfono, ubicación, menú y destino del formulario. Lo que vale `null` aparece como «Por confirmar».
- `src/data/pilares.ts`: los pilares. Añadir uno crea su página, filtro, entrada de menú y opción de contacto.
- `src/data/soluciones.ts`: las tarjetas de la vitrina.
- `src/components/Logo.astro`: logotipo provisional.
- `src/components/planta.ts`: ilustración de la planta y sus encuadres.
- `src/styles/global.css`: colores y estilos.

## Pendiente

- Logotipo oficial, datos de contacto, alianzas y casos con cliente.
- Destino del formulario: sin `formulario` en `sitio.ts` no envía mensajes y lo avisa.
