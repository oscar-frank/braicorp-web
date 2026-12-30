# Publicación

## Vercel, en uso

- Entorno de pruebas: https://braicorp-web.vercel.app
- Cada cambio en `main` actualiza ese enlace.
- `vercel.json` pide a los buscadores que no muestren las direcciones `.vercel.app`. No afecta al dominio definitivo.

## Formulario de contacto

`src/pages/api/contacto.ts` envía cada mensaje por SMTP al primer contacto de `src/data/sitio.ts`, con copia a los demás. Al responder, el correo va al visitante.

Falta definir en Vercel estas variables de entorno, descritas en `.env.example` (para probar en local, en `.env`):

- `SMTP_HOST`, `SMTP_PORT`: servidor de correo saliente. El puerto es 465 o 587.
- `SMTP_USER`, `SMTP_PASS`: buzón que envía y su contraseña de aplicación.

Sin ellas, el formulario responde que no está disponible y muestra el correo de contacto. Nunca subas la contraseña al repositorio.

## GitHub Pages, sin uso

Se preparó antes que Vercel y no llegó a publicarse, porque GitHub dejó la publicación en su cola. Se conserva como alternativa:

- `npm run github-pages` genera la web para `/braicorp-web/`, con un formulario que avisa de que no envía.
- La rama `gh-pages` guarda esa web ya construida.
- `.github/workflows/pages.yml` la publica a mano desde Actions. Requiere elegir **GitHub Actions** en Settings, Pages, Source.

## Ramas

- `main`: la versión publicada.
- `claude/project-thread-21ovia`: rama de trabajo; sus cambios llegan a `main` mediante un PR.
- `gh-pages`: la copia para GitHub Pages.
