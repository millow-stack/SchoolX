const CACHE_NAME = "growth-loop-shell-v1";
const APP_SHELL = [
    "/",
    "/index.html",
    "/explore.html",
    "/detail.html",
    "/learn.html",
    "/auth.html",
    "/dashboard/student.html",
    "/dashboard/instructor.html",
    "/dashboard/admin.html",
    "/public/app.js",
    "/public/pwa.js",
    "/public/manifest.json",
    "/public/icon.svg",
    "/ergonomics.css",
    "/ergonomics.js"
];

self.addEventListener("install", function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            return cache.addAll(APP_SHELL);
        })
    );
});

self.addEventListener("activate", function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(
                keys
                    .filter(function (key) {
                        return key !== CACHE_NAME;
                    })
                    .map(function (key) {
                        return caches.delete(key);
                    })
            );
        })
    );
});

self.addEventListener("fetch", function (event) {
    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(
        caches.match(event.request).then(function (cached) {
            if (cached) {
                return cached;
            }

            return fetch(event.request)
                .then(function (response) {
                    if (!response || response.status !== 200 || response.type !== "basic") {
                        return response;
                    }

                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then(function (cache) {
                        cache.put(event.request, responseClone);
                    });
                    return response;
                })
                .catch(function () {
                    return caches.match("/index.html");
                });
        })
    );
});
