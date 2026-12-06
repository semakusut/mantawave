import { NextResponse } from 'next/server'

// Disajikan dinamis agar tiap build baru punya CACHE_NAME baru dan browser otomatis menyegarkan cache
export const dynamic = 'force-dynamic'

const BUILD_VERSION = (process.env.BUILD_VERSION || process.env.VERCEL_DEPLOYMENT_ID || 'v1').replace(/[^a-zA-Z0-9_-]/g, '')

export function GET() {
	const swCode = `const CACHE_VERSION = '${BUILD_VERSION}';
const CACHE_NAME = 'mantawave-static-' + CACHE_VERSION;

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('mantawave-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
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

  // Navigasi halaman publik: selalu utamakan jaringan agar konten terbaru langsung tampil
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
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/')))
    );
    return;
  }

  // Aset statis publik: stale-while-revalidate dalam bucket cache versi build aktif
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
