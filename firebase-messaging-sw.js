/* Service worker: shows push notifications when the Kaksha site is closed.
   Keep this file in the SAME folder as index.html (the repo root). */
importScripts(
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js'
);
firebase.initializeApp({
  apiKey: "AIzaSyA3J1803r11bfKmBfO9S3X6vsM3tewmBSQ",
  authDomain: "kaksha-6cce6.firebaseapp.com",
  projectId: "kaksha-6cce6",
  storageBucket: "kaksha-6cce6.firebasestorage.app",
  messagingSenderId: "862101273981",
  appId: "1:862101273981:web:f73fcf302eaf7e31e82014"
});
const messaging = firebase.messaging();

/* A push that carries a "notification" part is shown by Firebase automatically.
   A push that carries only "data" is NOT shown automatically, so show it here. */
messaging.onBackgroundMessage(payload => {
  if (payload.notification) return;
  const d = payload.data || {};
  if (!d.title && !d.body) return;
  return self.registration.showNotification(d.title || 'Kaksha', {
    body: d.body || '',
    tag: 'kaksha:' + (d.title || ''),
    renotify: true,
    data: { link: d.link || '' }
  });
});

/* Take the new version at once instead of waiting for every tab to close. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('notificationclick', e => {
  const link = (e.notification.data && e.notification.data.link) || self.registration.scope;
  e.notification.close();
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(link);
  }));
});
