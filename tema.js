/* Aplica el tema guardado antes de pintar la página, para que no parpadee. */
try {
  var a = (JSON.parse(localStorage.getItem('dqn') || '{}').ajustes) || {}, r = document.documentElement;
  if (a.tema === 'claro' || a.tema === 'oscuro') r.dataset.tema = a.tema;
  if (a.acento) r.dataset.acento = a.acento;
  if (a.texto === 'grande') r.dataset.texto = 'grande';
  if (a.animaciones === false) r.dataset.quieto = '1';
} catch (e) { /* sin almacenamiento: se usa el tema del sistema */ }
