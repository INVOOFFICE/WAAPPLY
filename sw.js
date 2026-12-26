// Réseau uniquement : aucune donnée n'est gardée, message simple si hors ligne.
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta charset="utf-8"><h2 style="font-family:system-ui;text-align:center">Pas de connexion Internet</h2>',
    {headers: {'Content-Type': 'text/html; charset=utf-8'}})));
});
