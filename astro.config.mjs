import { defineConfig } from 'astro/config';

export default defineConfig({
  // Cuando haya dominio, añadir: site: 'https://…'
  trailingSlash: 'always',
  // Español sin prefijo. Para inglés: añadir 'en' a locales y crear src/pages/en/.
  i18n: { defaultLocale: 'es', locales: ['es'], routing: { prefixDefaultLocale: false } },
  build: { inlineStylesheets: 'never' },
});
