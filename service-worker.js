// Makes VibeGram installable as an app. Nothing is cached: every request goes to the network as usual,
// so a new deploy shows up right away. Push notifications will hook in here later.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
