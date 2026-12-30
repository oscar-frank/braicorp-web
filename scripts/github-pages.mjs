// Adapta la compilación para GitHub Pages (github-pages/), que sirve la web dentro de una carpeta: /braicorp-web/.
import { cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = '/' + (process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'braicorp-web');
const salida = 'github-pages';
cpSync('.vercel/output/static', salida, { recursive: true });

let paginas = 0;
for (const f of readdirSync(salida, { recursive: true }).map(String)) {
  const ruta = join(salida, f);
  if (f.endsWith('.css')) writeFileSync(ruta, readFileSync(ruta, 'utf8').replace(/url\((["']?)\/(?!\/)/g, `url($1${base}/`));
  if (!f.endsWith('.html')) continue;
  const html = readFileSync(ruta, 'utf8')
    .replace(/(\s(?:href|src|action)=")\/(?!\/)/g, `$1${base}/`)
    // Es una versión para recibir comentarios: que no salga en buscadores.
    .replace('</head>', '<meta name="robots" content="noindex"></head>')
    // Aquí no hay servidor: el formulario avisa de que no envía.
    .replace(/data-contacto(?=[\s>])/, 'data-contacto="vista"');
  writeFileSync(ruta, html);
  paginas++;
}
console.log(`${salida}/: ${paginas} páginas para ${base}/`);
