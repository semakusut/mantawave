'use client'

let csrfToken: string | null = null

async function getCsrfToken(): Promise<string> {
	if (csrfToken) return csrfToken
	const res = await fetch('/api/auth/admin/csrf', { cache: 'no-store', credentials: 'same-origin' })
	const json = await res.json()
	csrfToken = String(json.csrfToken || '')
	return csrfToken
}

export function resetCsrfToken(next?: string) {
	csrfToken = next || null
}

// fetch admin same-origin + header CSRF; body FormData dibiarkan tanpa Content-Type agar boundary otomatis
export async function adminFetch<T = any>(url: string, init: RequestInit = {}): Promise<{ ok: boolean; status: number; data: T }> {
	const method = (init.method || 'GET').toUpperCase()
	const headers = new Headers(init.headers)
	if (method !== 'GET') headers.set('x-csrf-token', await getCsrfToken())
	if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
		headers.set('Content-Type', 'application/json')
	}
	const res = await fetch(url, { ...init, method, headers, cache: 'no-store', credentials: 'same-origin' })
	let data: any = null
	const type = res.headers.get('content-type') || ''
	if (type.includes('application/json')) data = await res.json().catch(() => null)
	// Hanya auto-redirect pada API privat dashboard, bukan saat user salah password/OTP di halaman auth
	if (!url.startsWith('/api/auth/admin/') && (res.status === 401 || (res.status === 403 && data?.code === 'MFA_REQUIRED'))) {
		window.location.assign('/admin/login')
	}
	if (res.status === 403 && data?.error === 'Permintaan tidak valid.') {
		csrfToken = null
	}
	return { ok: res.ok, status: res.status, data }
}
