import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import nodemailer from 'nodemailer';
import { sitio } from '../../data/sitio';
import { pilares } from '../../data/pilares';

export const prerender = false;

const responder = (status: number, error?: string) =>
  new Response(JSON.stringify(error ? { error } : { ok: true }), { status, headers: { 'Content-Type': 'application/json' } });

// Freno básico por visitante. Cada instancia del servidor lleva su propia cuenta.
const VENTANA = 10 * 60_000, MAXIMO = 5;
const envios = new Map<string, number[]>();
const excedido = (ip: string) => {
  const ahora = Date.now();
  if (envios.size > 5000) envios.clear();
  const recientes = (envios.get(ip) ?? []).filter((t) => ahora - t < VENTANA);
  if (recientes.length >= MAXIMO) return true;
  envios.set(ip, [...recientes, ahora]);
  return false;
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  // Exigir JSON impide que otra web envíe el formulario desde el navegador de un visitante.
  if (!request.headers.get('content-type')?.startsWith('application/json')) return responder(415, 'Formato no admitido.');
  const texto = await request.text();
  if (texto.length > 20_000) return responder(413, 'El mensaje es demasiado largo.');
  let datos: Record<string, unknown>;
  try { datos = Object(JSON.parse(texto)); } catch { return responder(400, 'Datos no válidos.'); }

  const campo = (k: string) => (typeof datos[k] === 'string' ? (datos[k] as string).trim() : '');
  const linea = (k: string) => campo(k).replace(/[\r\n\t]+/g, ' ');
  if (campo('sitio_web')) return responder(200); // Campo trampa: solo lo completan los robots.

  const nombre = linea('nombre'), empresa = linea('empresa'), correo = linea('correo'), necesidad = linea('necesidad'), mensaje = campo('mensaje');
  if (!nombre || !mensaje || !pilares.some((p) => p.necesidad === necesidad)) return responder(400, 'Faltan datos obligatorios.');
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(correo)) return responder(400, 'Revisa tu correo.');
  if (nombre.length > 120 || empresa.length > 120 || correo.length > 200 || mensaje.length > 5000) return responder(400, 'El mensaje es demasiado largo.');

  const [host, user, pass] = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'].map((k) => getSecret(k));
  const port = Number(getSecret('SMTP_PORT') || 465);
  if (!host || !user || !pass) {
    console.error('Formulario de contacto: faltan las variables SMTP');
    return responder(503, 'El formulario no está disponible por ahora.');
  }
  if (excedido(clientAddress)) return responder(429, 'Has enviado varios mensajes seguidos. Inténtalo en unos minutos.');

  const [principal, ...copias] = sitio.contactos.map((c) => c.correo);
  try {
    await nodemailer
      .createTransport({ host, port, secure: port === 465, requireTLS: port !== 465, auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 8000 })
      .sendMail({
        from: { name: 'Web de Braicorp', address: user },
        to: principal,
        cc: copias,
        replyTo: { name: nombre, address: correo },
        subject: `Mensaje desde la web: ${necesidad}`,
        text: `Nombre: ${nombre}\nEmpresa: ${empresa || 'No indicada'}\nCorreo: ${correo}\nNecesidad: ${necesidad}\n\n${mensaje}\n`,
      });
  } catch (e) {
    console.error('Formulario de contacto: falló el envío', (e as { code?: string }).code ?? 'desconocido');
    return responder(502, 'No se pudo enviar el mensaje.');
  }
  return responder(200);
};
