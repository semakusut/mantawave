import 'server-only'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE_NAME, getAdminCookieOptions, getSupabaseEnv } from './config'

type StagedCookie = {
	name: string
	value: string
	options: CookieOptions
}

function normalizeAdminCookieOptions(options?: CookieOptions): CookieOptions {
	const isProduction = process.env.NODE_ENV === 'production'
	const nextOpts: CookieOptions = {
		...options,
		path: '/',
		sameSite: 'lax',
		httpOnly: true,
		secure: isProduction,
	}
	// Host-only cookie wajib tanpa Domain agar terisolasi per domain deployment
	delete nextOpts.domain
	return nextOpts
}

const noStoreFetch: typeof fetch = (input, init) => fetch(input, { ...init, cache: 'no-store' })

// Client request-scoped untuk Server Components dan DAL (fail-safe saat setAll dipanggil dari RSC)
export function createAdminServerClient() {
	const { url, publishableKey } = getSupabaseEnv()
	const cookieStore = cookies()

	return createServerClient(url, publishableKey, {
		global: { fetch: noStoreFetch },
		cookieOptions: getAdminCookieOptions(),
		cookies: {
			getAll() {
				return cookieStore.getAll()
			},
			setAll(cookiesToSet) {
				try {
					cookiesToSet.forEach(({ name, value, options }) => {
						cookieStore.set(name, value, normalizeAdminCookieOptions(options))
					})
				} catch {
					// Abaikan penulisan cookie dari Server Component; Route Handler & middleware menulis perubahan sesi
				}
			},
		},
	})
}

// Client Route Handler yang menangkap seluruh Set-Cookie + Cache headers secara deterministik sebelum respons dikirim
export function createAdminRouteClient(request: NextRequest) {
	const { url, publishableKey } = getSupabaseEnv()
	const stagedCookies = new Map<string, StagedCookie>()
	const sdkCacheHeaders: Record<string, string> = {}

	const supabase = createServerClient(url, publishableKey, {
		global: { fetch: noStoreFetch },
		cookieOptions: getAdminCookieOptions(),
		cookies: {
			getAll() {
				const incoming = new Map(request.cookies.getAll().map((c) => [c.name, c.value]))
				stagedCookies.forEach((staged, name) => {
					if (staged.options.maxAge === 0) {
						incoming.delete(name)
					} else {
						incoming.set(name, staged.value)
					}
				})
				return Array.from(incoming.entries()).map(([name, value]) => ({ name, value }))
			},
			setAll(cookiesToSet, headers) {
				cookiesToSet.forEach(({ name, value, options }) => {
					stagedCookies.set(name, {
						name,
						value,
						options: normalizeAdminCookieOptions(options),
					})
				})
				if (headers) {
					Object.entries(headers).forEach(([k, v]) => {
						sdkCacheHeaders[k] = v
					})
				}
			},
		},
	})

	function applyToResponse(response: NextResponse): NextResponse {
		stagedCookies.forEach(({ name, value, options }) => {
			response.cookies.set(name, value, options)
		})
		Object.entries(sdkCacheHeaders).forEach(([k, v]) => {
			response.headers.set(k, v)
		})
		response.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate, max-age=0')
		response.headers.set('Pragma', 'no-cache')
		response.headers.set('Expires', '0')
		return response
	}

	function clearAllAdminCookies(response: NextResponse) {
		const expiredOptions = normalizeAdminCookieOptions({ maxAge: 0 })
		const seen = new Set<string>()

		for (const cookie of request.cookies.getAll()) {
			if (cookie.name === ADMIN_COOKIE_NAME || cookie.name.startsWith(`${ADMIN_COOKIE_NAME}.`) || cookie.name.startsWith(`${ADMIN_COOKIE_NAME}-`)) {
				seen.add(cookie.name)
			}
		}
		stagedCookies.forEach((_, name) => {
			if (name === ADMIN_COOKIE_NAME || name.startsWith(`${ADMIN_COOKIE_NAME}.`) || name.startsWith(`${ADMIN_COOKIE_NAME}-`)) {
				seen.add(name)
			}
		})

		seen.forEach((name) => {
			response.cookies.set(name, '', expiredOptions)
		})
		response.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate, max-age=0')
		response.headers.set('Pragma', 'no-cache')
		response.headers.set('Expires', '0')
	}

	return { supabase, applyToResponse, clearAllAdminCookies }
}
