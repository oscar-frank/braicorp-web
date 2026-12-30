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
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const s = tabs[(i + d + tabs.length) % tabs.length]; ver(s); s.focus(); }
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
  if (!f.dataset.destino) {
    // Sin servidor: el visitante envía el mensaje desde su propio correo.
    const d = new FormData(f); const v = (k: string) => String(d.get(k) ?? '').trim();
    const cuerpo = `${v('mensaje')}\n\n${v('nombre')}${v('empresa') ? `, ${v('empresa')}` : ''}\n${v('correo')}`;
    location.href = `mailto:${f.dataset.correo}?cc=${f.dataset.copia}&subject=${encodeURIComponent(`Proyecto: ${v('necesidad')}`)}&body=${encodeURIComponent(cuerpo)}`;
    estado.textContent = `Falta enviarlo desde tu correo. Si no se abrió, escríbenos a ${f.dataset.correo}.`;
    return;
  }
  const boton = f.querySelector('button')!;
  boton.disabled = true; estado.textContent = 'Enviando…';
  try {
    const r = await fetch(f.dataset.destino, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
    if (!r.ok) throw new Error(String(r.status));
    f.reset(); estado.textContent = 'Mensaje enviado. Gracias por escribirnos.';
  } catch { estado.textContent = 'No se pudo enviar. Revisa tu conexión e inténtalo otra vez.'; }
  boton.disabled = false;
});
