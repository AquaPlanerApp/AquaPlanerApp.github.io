// Alter AquaPlaner-Service-Worker: räumt sich selbst auf und meldet sich ab.
// Löscht nur die eigenen "aquaplaner-"-Speicher, nie die von Monsterfänger oder anderen Spielen.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x.startsWith("aquaplaner-")).map(x => caches.delete(x))))
      .then(() => self.registration.unregister())
  );
});
