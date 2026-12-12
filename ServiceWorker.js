// The old site registered a service worker; this one replaces it and removes itself.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function () { self.registration.unregister(); });
