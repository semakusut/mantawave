import 'server-only'

export const ADMIN_COOKIE_NAME = 'mw-admin-auth'
export const ADMIN_CSRF_COOKIE_NAME = 'mw-admin-csrf'

export function getSupabaseEnv() {
	const url = process.env.SUPABASE_URL?.trim()
	const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim()

	if (!url || !publishableKey) {
		throw new Error('Konfigurasi SUPABASE_URL atau SUPABASE_PUBLISHABLE_KEY belum tersedia di server.')
	}

	return { url, publishableKey }
}

export function getAdminCookieOptions() {
	const isProduction = process.env.NODE_ENV === 'production'
	return {
		name: ADMIN_COOKIE_NAME,
		path: '/',
		sameSite: 'lax' as const,
		httpOnly: true,
		secure: isProduction,
	}
}
