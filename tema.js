/* Aplica el tema guardado antes de pintar la página, para que no parpadee. */
try {
  var a = (JSON.parse(localStorage.getItem('dqn') || '{}').ajustes) || {}, r = document.documentElement;
  if (a.tema === 'claro' || a.tema === 'oscuro') r.dataset.tema = a.tema;
  if (a.acento) r.dataset.acento = a.acento;
  if (a.texto === 'grande') r.dataset.texto = 'grande';
  if (a.animaciones === false) r.dataset.quieto = '1';
  /* Comparación de dos textos: se elige uno al azar y se conserva. No participa quien apagó el conteo o pide no ser rastreado. */
  var ab = (document.currentScript.dataset.ab || '').split('|'), n = navigator;
  if (ab[0] && a.medir !== false && !n.globalPrivacyControl && n.doNotTrack !== '1' && new Date().toLocaleDateString('en-CA') >= ab[1]) {
    var g = JSON.parse(localStorage.getItem('dqn-ab') || '{}');
    if (g.id !== ab[0]) { g = { id: ab[0], v: Math.random() < .5 ? 'a' : 'b' }; localStorage.setItem('dqn-ab', JSON.stringify(g)); }
    r.dataset.prueba = g.v === 'b' ? 'b' : 'a';
  }
} catch (e) { /* sin almacenamiento: se usa el tema del sistema */ }
