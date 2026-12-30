import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  // Las páginas son estáticas; solo /api/contacto/ se ejecuta en el servidor.
  adapter: vercel(),
  // Cuando haya dominio, añadir: site: 'https://…'
  trailingSlash: 'always',
  // Español sin prefijo. Para inglés: añadir 'en' a locales y crear src/pages/en/.
  i18n: { defaultLocale: 'es', locales: ['es'], routing: { prefixDefaultLocale: false } },
  build: { inlineStylesheets: 'never' },
});
