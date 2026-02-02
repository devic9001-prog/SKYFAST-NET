const CACHE_NAME = 'skyfast-v1';
const ASSETS = [
  'index.html',
  'manifest.json'
];

// تثبيت ملف الخدمة وتخزين الملفات
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// تشغيل التطبيق من التخزين المؤقت في حال عدم وجود إنترنت
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});

