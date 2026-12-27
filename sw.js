// Réseau uniquement : aucune donnée n'est gardée, message simple si hors ligne.
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><h2 style="font-family:system-ui;text-align:center">Pas de connexion Internet</h2><p style="text-align:center"><button onclick="location.reload()">Réessayer</button></p>',
    {headers: {'Content-Type': 'text/html; charset=utf-8'}})));
});
