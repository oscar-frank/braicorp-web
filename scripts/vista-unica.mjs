// Reúne todas las páginas de dist/ en un solo HTML navegable (vista-unica/index.html) para compartir una vista previa.
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { buildSync } from 'esbuild';

const dist = existsSync('dist/client') ? 'dist/client' : 'dist';
const rutas = readdirSync(dist, { recursive: true }).map(String).filter((f) => f.endsWith('index.html')).map((f) => f.replace(/index\.html$/, ''));
rutas.sort((a, b) => a.length - b.length);
const ancla = (r) => r.replace(/\/$/, '').replaceAll('/', '-') || 'inicio';
const html = (r) => readFileSync(join(dist, r, 'index.html'), 'utf8');
const inicio = html('');
const enlaces = (t) => rutas.reduce((s, r) => s.replaceAll(new RegExp(`href="/${r}(#[^"]*)?"`, 'g'), `href="#${ancla(r)}"`), t);
const titulo = (t) => t.match(/<title>(.*?)<\/title>/)[1];
const cuerpo = (t) => t.match(/<main[^>]*>([\s\S]*)<\/main>/)[1];
const css = readFileSync('src/styles/global.css', 'utf8');
const js = buildSync({ entryPoints: ['src/scripts/sitio.ts'], bundle: true, write: false, format: 'iife' }).outputFiles[0].text;
const entre = (a, b) => inicio.slice(inicio.indexOf(a), inicio.indexOf(b) + b.length);

const salida = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Braicorp web</title>
<meta name="claude:search" content="Vista previa navegable de la web de Braicorp, empresa de software, hardware con IA e infraestructura. Incluye inicio, soluciones, proyectos con filtros, lab, nosotros y contacto. Fondo azul marino con azul y ámbar, una planta industrial isométrica ilustrada y fotos del equipo en campo.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap">
<style>${css}</style></head><body>
${enlaces(entre('<header class="barra"', '</header>'))}
<main id="contenido">${rutas.map((r) => `<div data-ruta="${ancla(r)}" data-titulo="${titulo(html(r))}"${r ? ' hidden' : ''}>${enlaces(cuerpo(html(r)))}</div>`).join('\n')}</main>
${enlaces(entre('<footer class="pie"', '</footer>'))}
<script>${js}</script>
<script>{
const paginas=[...document.querySelectorAll('[data-ruta]')];
const ir=()=>{const id=location.hash.slice(1)||'inicio';const p=paginas.find(x=>x.dataset.ruta===id);if(!p)return;
paginas.forEach(x=>x.hidden=x!==p);
document.querySelectorAll('.barra nav a').forEach(a=>{const h=a.getAttribute('href').slice(1);h===id||(h==='soluciones'&&id.startsWith('soluciones-'))?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
scrollTo(0,0)};
addEventListener('hashchange',ir);ir();
}</script></body></html>`;
const tipo = { png: 'image/png', webp: 'image/webp' };
const final = salida.replace('data-contacto ', 'data-contacto="vista" ').replace(/src="\/(img\/[^"]+\.(png|webp))"/g, (_, r, e) => `src="data:${tipo[e]};base64,${readFileSync(join('public', r)).toString('base64')}"`);
mkdirSync('vista-unica', { recursive: true });
writeFileSync('vista-unica/index.html', final);
console.log(`vista-unica/index.html: ${rutas.length} páginas, ${(final.length / 1024).toFixed(0)} KB`);
