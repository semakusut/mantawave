import { NextResponse } from 'next/server'

// Disajikan dinamis agar tiap commit/deploy baru punya CACHE_NAME baru dan browser otomatis menyegarkan cache
export const dynamic = 'force-dynamic'

const BUILD_VERSION = (
	process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ||
	process.env.VERCEL_DEPLOYMENT_ID ||
	process.env.BUILD_VERSION ||
	'v1'
).replace(/[^a-zA-Z0-9_-]/g, '')

export function GET() {
	const swCode = `/* MantaWave KKP Auto-Updating Service Worker — Build: ${BUILD_VERSION} */
const CACHE_PREFIX = 'mantawave-';
const CACHE_NAME = CACHE_PREFIX + 'static-${BUILD_VERSION}';

self.addEventListener('install', (event) => {
  // Langsung aktifkan SW baru tanpa menunggu semua tab lama ditutup
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(['/icons/icon-192.png', '/icons/icon-512.png']).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  // Hapus seluruh cache versi deploy lama agar tidak pernah melayani UI basi
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Jangan pernah cache atau mencegat route admin, API, maupun sw.js sendiri
  if (
    url.pathname === '/admin' ||
    url.pathname.startsWith('/admin/') ||
    url.pathname.startsWith('/api/') ||
    url.pathname === '/sw.js'
  ) {
    return;
  }

  // Aset statis publik: Stale-While-Revalidate dalam bucket cache versi build aktif
  if (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/icons/')
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          const networkFetch = fetch(request)
            .then((res) => {
              if (res && res.status === 200) cache.put(request, res.clone()).catch(() => {});
              return res;
            })
            .catch(() => cached);
          return cached || networkFetch;
        })
      )
    );
    return;
  }

  // Navigasi halaman publik: Network-First agar selalu dapat versi terbaru setelah deploy Vercel
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/') || Response.error()))
    );
  }
});
`

	return new NextResponse(swCode, {
		status: 200,
		headers: {
			'Content-Type': 'application/javascript; charset=utf-8',
			'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
			'Service-Worker-Allowed': '/',
		},
	})
}
