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
  botones.forEach((b) => b.addEventListener('click', () => {
    let n = 0;
    botones.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    tarjetas.forEach((t) => { t.hidden = b.dataset.filtro !== 'todo' && t.dataset.pilar !== b.dataset.filtro; if (!t.hidden) n++; });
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
