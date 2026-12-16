/* Permite abrir la web sin internet. construir-estatica.mjs completa las tres líneas siguientes y lo deja en out/sw.js. */
const VERSION = "520264a4ea2c";
const RUTA = "/dime-que-necesitas";
const LISTA = ["/","/crear/","/logros/","/ajustes/","/instalar/","/privacidad/","/terminos/","/guias/","/__next.__PAGE__.txt","/__next._tree.txt","/_next/static/chunks/02hijypg77_o9.js","/_next/static/chunks/0cz1d0mv5g_q7.js","/_next/static/chunks/0olid303f_5y8.js","/_next/static/chunks/12zzghlqdi8c5.js","/_next/static/chunks/154z2e7bj_o_n.js","/_next/static/chunks/1cftar_fiqxlg.js","/_next/static/chunks/1cp1elw38646v.js","/_next/static/chunks/1rglnc5xfj2tq.js","/_next/static/chunks/1x_n4e1h1ya2h.js","/_next/static/chunks/22eddrhrzxten.js","/_next/static/chunks/24rdkh9i_wlzn.js","/_next/static/chunks/2d4t3yqor1iwl.js","/_next/static/chunks/2jcf6jkyidv8s.js","/_next/static/chunks/2m7z1zbibcxn9.js","/_next/static/chunks/2nqbnyiy3idfc.js","/_next/static/chunks/3-xglrxwqqxd5.js","/_next/static/chunks/31mm5qfnlvyu7.js","/_next/static/chunks/34uj27_zmv66t.js","/_next/static/chunks/3b678d-gh9ix2.js","/_next/static/chunks/3gjpm0fw_9qmv.js","/_next/static/chunks/3i939ifrl6_a-.css","/_next/static/chunks/3k1vgo8o5ohof.js","/_next/static/chunks/turbopack-0z46mys_03c6u.js","/_next/static/media/4032351b19cb998e-s.19g-lkcx7iw64.woff2","/_next/static/media/apple-icon.2knb_9etfunxa.png","/_next/static/media/cb4b92673aedbbad-s.p.0-95eo-012xnf.woff2","/_next/static/media/e09a3b91bd741a49-s.p.1lywp3x9jvm8e.woff2","/_next/static/media/ffd144a06bc467d1-s.0b7xx36t3ch-o.woff2","/_next/static/media/icon.3m0j0mtul9c9u.svg","/_next/static/nzqDvHITfVJ7s-MCn2-3k/_buildManifest.js","/_next/static/nzqDvHITfVJ7s-MCn2-3k/_clientMiddlewareManifest.js","/_next/static/nzqDvHITfVJ7s-MCn2-3k/_ssgManifest.js","/ajustes/__next._tree.txt","/ajustes/__next.ajustes.__PAGE__.txt","/ajustes/index.txt","/apple-icon.png","/crear/__next._tree.txt","/crear/__next.crear.__PAGE__.txt","/crear/index.txt","/guias/__next._tree.txt","/guias/__next.guias.__PAGE__.txt","/guias/index.txt","/icon.svg","/icono-192.png","/icono-512.png","/icono-lleno-512.png","/index.txt","/instalar/__next._tree.txt","/instalar/__next.instalar.__PAGE__.txt","/instalar/index.txt","/logros/__next._tree.txt","/logros/__next.logros.__PAGE__.txt","/logros/index.txt","/manifest.webmanifest","/privacidad/__next._tree.txt","/privacidad/__next.privacidad.__PAGE__.txt","/privacidad/index.txt","/tema.js","/terminos/__next._tree.txt","/terminos/__next.terminos.__PAGE__.txt","/terminos/index.txt"];

const PREFIJO = 'dqn-'; const CAJA = PREFIJO + VERSION; const ESPERA = 2500;

/* La versión nueva se baja completa y entra cuando se cierran las ventanas de la anterior, para no mezclarlas. */
self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(LISTA.map(x => new Request(RUTA + x, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PREFIJO) && x !== CAJA).map(x => caches.delete(x)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request; const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(RUTA + '/')) return;
  const clave = u.origin + u.pathname; /* sin parámetros: no se guarda nada personal en la dirección */
  /* Los archivos con huella en el nombre nunca cambian: primero la copia. Lo demás, primero internet. */
  e.respondWith(u.pathname.startsWith(RUTA + '/_next/static/') ? copia(clave).then(x => x || deInternet(r, clave)) : fresco(e, r, clave));
});

const copia = clave => caches.open(CAJA).then(c => c.match(clave)).then(x => x || (clave.endsWith('/') ? undefined : caches.open(CAJA).then(c => c.match(clave + '/'))));
async function deInternet(r, clave) {
  const x = await fetch(r);
  if (x.ok && x.type === 'basic' && !x.redirected) { const y = x.clone(); caches.open(CAJA).then(c => c.put(clave, y)).catch(() => {}); }
  return x;
}
async function fresco(e, r, clave) {
  const red = deInternet(r, clave); e.waitUntil(red.catch(() => {}));
  const guardada = await copia(clave);
  try {
    if (!guardada) return await red;
    /* Iconos y tema: la copia de inmediato; la nueva queda lista para la próxima vez. */
    if (r.mode !== 'navigate' && !clave.endsWith('.txt')) return guardada;
    return await Promise.race([red, new Promise(ok => setTimeout(ok, ESPERA, guardada))]);
  } catch {
    if (guardada) return guardada;
    if (r.mode !== 'navigate') return Response.error();
    return new Response(SIN_CONEXION, { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
}
const SIN_CONEXION = `<!doctype html><html lang="es-MX"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sin conexión</title><style>:root{color-scheme:light dark}body{font:1.1rem/1.5 system-ui,sans-serif;max-width:34rem;margin:12vh auto;padding:0 20px}a{color:light-dark(#d81e5b,#ff7aa2);display:inline-block;padding:12px 0}</style><h1>Sin conexión</h1><p>Esta página no se puede abrir sin internet porque no la habías visitado antes. Crear, Logros y Ajustes sí funcionan.</p><a href="${RUTA}/">Ir al inicio</a></html>`;
