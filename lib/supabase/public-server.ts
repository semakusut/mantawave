import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { getSupabaseEnv } from './config'

// Client stateless tanpa sesi/cookie untuk endpoint publik (/api/schedule, /api/bookings, /api/giat)
export function createPublicServerClient() {
	const { url, publishableKey } = getSupabaseEnv()
	return createClient(url, publishableKey, {
		global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) },
		auth: {
			persistSession: false,
			autoRefreshToken: false,
			detectSessionInUrl: false,
		},
	})
}
