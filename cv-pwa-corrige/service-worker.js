// 1. Nom du cache (avec un numéro de version)
const CACHE = "cv-v1";

// 2. Liste des fichiers à garder pour le mode hors ligne
const FICHIERS = [
  "./",
  "./index.html",
  "./agenda.html",
  "./photos.html",
  "./style.css",
  "./manifest.json",
  "./images/photo1.png",
  "./images/photo2.png",
  "./images/icone-192.png",
  "./images/icone-512.png",
];

// 3. Installation : on range les fichiers dans le cache
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FICHIERS))
  );
});

// 4. Activation : on supprime les anciens caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((noms) =>
      Promise.all(
        noms.filter((nom) => nom !== CACHE).map((nom) => caches.delete(nom))
      )
    )
  );
});

// 5. Demande d'un fichier : le cache d'abord, sinon le réseau
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((reponse) => reponse || fetch(event.request))
  );
});
