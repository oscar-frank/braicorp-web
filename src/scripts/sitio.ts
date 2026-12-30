// Menú móvil
const abrir = document.querySelector<HTMLButtonElement>('.abrir')!;
const barra = document.querySelector('.barra')!;
const menu = (v: boolean) => { abrir.setAttribute('aria-expanded', String(v)); barra.classList.toggle('abierta', v); };
abrir.addEventListener('click', () => menu(abrir.getAttribute('aria-expanded') !== 'true'));
barra.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) menu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && barra.classList.contains('abierta')) { menu(false); abrir.focus(); } });

// Vitrina filtrable
document.querySelectorAll('[data-vitrina]').forEach((v) => {
  const botones = v.querySelectorAll<HTMLButtonElement>('[data-filtro]');
  const tarjetas = v.querySelectorAll<HTMLElement>('[data-pilar]');
  const grupos = v.querySelectorAll<HTMLElement>('[data-grupo]');
  botones.forEach((b) => b.addEventListener('click', () => {
    let n = 0;
    botones.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    tarjetas.forEach((t) => { t.hidden = b.dataset.filtro !== 'todo' && t.dataset.pilar !== b.dataset.filtro; if (!t.hidden) n++; });
    grupos.forEach((g) => { g.hidden = b.dataset.filtro !== 'todo' && g.dataset.grupo !== b.dataset.filtro; });
    v.querySelector('[data-conteo]')!.textContent = `${n} soluciones`;
  }));
});

// Planta: cada pilar enfoca su parte de la misma escena
document.querySelectorAll<HTMLElement>('[data-planta]').forEach((g) => {
  const botones = g.querySelectorAll<HTMLButtonElement>('[data-ver]');
  botones.forEach((b) => b.addEventListener('click', () => {
    g.dataset.vista = b.dataset.ver;
    botones.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  }));
});

// Pantalla de ejemplo: el botón cambia un dato y permite volver
document.querySelectorAll('[data-ejemplo]').forEach((e) => {
  const boton = e.querySelector<HTMLButtonElement>('[data-accion]')!, dato = e.querySelector<HTMLElement>('[data-cambia]')!;
  boton.addEventListener('click', () => {
    const hecho = dato.classList.toggle('hecho');
    dato.textContent = (hecho ? dato.dataset.despues : dato.dataset.antes)!;
    boton.textContent = hecho ? 'Reiniciar ejemplo' : boton.dataset.accion!;
  });
});

// Escenario por etapas: corre una vez al verse; elegir una etapa lo detiene
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll<HTMLElement>('[data-proceso]').forEach((c) => {
  const etapas = c.querySelectorAll<HTMLButtonElement>('[data-ir]'), control = c.querySelector<HTMLButtonElement>('[data-reproducir]')!;
  let reloj = 0;
  const ir = (n: number) => { c.dataset.paso = String(n); etapas.forEach((b) => (b.dataset.ir === String(n) ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'))); };
  const parar = () => { clearTimeout(reloj); reloj = 0; c.classList.remove('corre'); control.textContent = 'Ver paso a paso'; };
  const correr = (n = 1) => { ir(n); if (n === 3) return parar(); c.classList.add('corre'); control.textContent = 'Pausar'; reloj = window.setTimeout(correr, 2800, n + 1); };
  etapas.forEach((b) => b.addEventListener('click', () => { parar(); ir(Number(b.dataset.ir)); }));
  control.addEventListener('click', () => { if (reloj) parar(); else correr(); });
  c.querySelector('[data-accion]')!.addEventListener('click', () => { parar(); ir(3); });
  if (quieto.matches) return ir(3);
  ir(1);
  const vista = new IntersectionObserver(([e]) => { if (e.isIntersecting) { vista.disconnect(); correr(); } }, { threshold: .45 });
  vista.observe(c);
  // Al salir de la pantalla no queda nada corriendo
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && reloj) { parar(); ir(3); } }).observe(c);
});

// Método: la planta avanza con el desplazamiento de la página
document.querySelectorAll<HTMLElement>('[data-metodo]').forEach((m) => {
  const tramos = [...m.querySelectorAll<HTMLElement>('[data-tramo]')];
  let pedido = 0;
  const pintar = () => {
    pedido = 0;
    const linea = innerHeight * (innerWidth > 940 ? .55 : .78);
    const paso = Math.max(1, tramos.filter((t) => t.getBoundingClientRect().top < linea).length);
    const t3 = tramos[2].getBoundingClientRect().top, real = Math.min(1, Math.max(0, (linea - t3) / (innerHeight * .2)));
    m.dataset.paso = String(paso);
    m.style.setProperty('--real', quieto.matches ? (paso === 3 ? '1' : '0') : real.toFixed(3));
  };
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(pintar); };
  new IntersectionObserver(([e]) => { if (e.isIntersecting) { addEventListener('scroll', pedir, { passive: true }); pedir(); } else removeEventListener('scroll', pedir); }).observe(m);
  addEventListener('resize', pedir);
  pintar();
});

// Pestañas
document.querySelectorAll('[data-pestanas]').forEach((g) => {
  const tabs = [...g.querySelectorAll<HTMLButtonElement>('[role=tab]')];
  const ver = (t: HTMLButtonElement) => tabs.forEach((o) => {
    o.setAttribute('aria-selected', String(o === t)); o.tabIndex = o === t ? 0 : -1;
    document.getElementById(o.getAttribute('aria-controls')!)!.hidden = o !== t;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => ver(t));
    t.addEventListener('keydown', (e) => {
      const d = ['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(e.key) ? -1 : 0;
      if (d) { e.preventDefault(); const s = tabs[(i + d + tabs.length) % tabs.length]; ver(s); s.focus(); }
    });
  });
});

// Formulario de contacto
const elegir = (id: string) => { const r = document.getElementById(`necesidad-${id}`) as HTMLInputElement | null; if (r) r.checked = true; };
elegir(location.hash.slice(1));
document.addEventListener('click', (e) => { const a = (e.target as Element).closest<HTMLElement>('[data-tema]'); if (a) elegir(a.dataset.tema!); });
document.querySelector<HTMLFormElement>('[data-contacto]')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.currentTarget as HTMLFormElement;
  const estado = f.querySelector('[data-estado]')!;
  if (f.dataset.contacto === 'vista') { estado.textContent = 'Esta es una vista previa: el mensaje no se ha enviado.'; return; }
  const boton = f.querySelector('button')!;
  boton.disabled = true; estado.textContent = 'Enviando…';
  let error = '';
  try {
    const r = await fetch(f.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
    if (!r.ok) error = (await r.json().catch(() => ({}))).error || 'No se pudo enviar el mensaje.';
  } catch { error = 'No hay conexión con la web.'; }
  if (error) estado.textContent = `${error} También puedes escribirnos a ${f.dataset.correo}.`;
  else { f.reset(); estado.textContent = 'Mensaje enviado. Gracias por escribirnos.'; }
  boton.disabled = false;
});
