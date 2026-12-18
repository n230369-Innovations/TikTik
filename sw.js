const CACHE_NAME = "tiktik-v2";
const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./manifest.json",
    "./format.css",
    "./script.js",
    "./alarm.js",
    "./timer.js",
    "./stopwatch.js",
    "./worldClock.js",
    "./assets/alarm.mp3",
    "./assets/clock-solid-full.svg",
    "./assets/icons/icon-192.png",
    "./assets/icons/icon-512.png"
];

// Install service worker
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});

// Activate service worker
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// Fetch cached files
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            if (cachedResponse) {
                return cachedResponse;
            }

            return fetch(event.request);
        })
    );
});
