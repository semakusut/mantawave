import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const ADMIN_COOKIE_NAME = 'mw-admin-auth'

function normalizeCookieOptions(options?: CookieOptions): CookieOptions {
	const nextOpts: CookieOptions = {
		...options,
		path: '/',
		sameSite: 'lax',
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
	}
	delete nextOpts.domain
	return nextOpts
}

function applySecurityHeaders(response: NextResponse) {
	response.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate, max-age=0')
	response.headers.set('Pragma', 'no-cache')
	response.headers.set('Expires', '0')
	response.headers.set('Referrer-Policy', 'no-referrer')
	return response
}

function clearAdminAuthCookies(request: NextRequest, response: NextResponse) {
	const expired = normalizeCookieOptions({ maxAge: 0 })
	for (const cookie of request.cookies.getAll()) {
		if (
			cookie.name === ADMIN_COOKIE_NAME ||
			cookie.name.startsWith(`${ADMIN_COOKIE_NAME}.`) ||
			cookie.name.startsWith(`${ADMIN_COOKIE_NAME}-`)
		) {
			response.cookies.set(cookie.name, '', expired)
		}
	}
}

export async function middleware(request: NextRequest) {
	const pathname = request.nextUrl.pathname
	const isLoginPage = pathname === '/admin/login'
	const isVerifyPage = pathname === '/admin/verify'

	const url = process.env.SUPABASE_URL?.trim()
	const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim()

	if (!url || !publishableKey) {
		if (isLoginPage) {
			return applySecurityHeaders(NextResponse.next({ request }))
		}
		const redirectRes = NextResponse.redirect(new URL('/admin/login', request.url))
		return applySecurityHeaders(redirectRes)
	}

	let supabaseResponse = NextResponse.next({ request })

	const supabase = createServerClient(url, publishableKey, {
		global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) },
		cookieOptions: {
			name: ADMIN_COOKIE_NAME,
			path: '/',
			sameSite: 'lax',
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
		},
		cookies: {
			getAll() {
				return request.cookies.getAll()
			},
			setAll(cookiesToSet, headers) {
				cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
				supabaseResponse = NextResponse.next({ request })
				cookiesToSet.forEach(({ name, value, options }) =>
					supabaseResponse.cookies.set(name, value, normalizeCookieOptions(options))
				)
				if (headers) {
					Object.entries(headers).forEach(([k, v]) => supabaseResponse.headers.set(k, v))
				}
			},
		},
	})

	const redirectWithCookies = (targetPath: string, clearCookies = false) => {
		const redirectUrl = request.nextUrl.clone()
		redirectUrl.pathname = targetPath
		redirectUrl.search = ''
		const res = NextResponse.redirect(redirectUrl)
		if (clearCookies) {
			clearAdminAuthCookies(request, res)
		} else {
			supabaseResponse.cookies.getAll().forEach((c) => {
				res.cookies.set(c.name, c.value, normalizeCookieOptions())
			})
		}
		return applySecurityHeaders(res)
	}

	try {
		const { data: claimsData, error: claimsError } = await supabase.auth.getClaims()
		const claims = claimsData?.claims as { sub?: string; aal?: string } | undefined

		if (claimsError || !claims?.sub) {
			if (isLoginPage) {
				return applySecurityHeaders(supabaseResponse)
			}
			return redirectWithCookies('/admin/login', false)
		}

		const { data: userData, error: userError } = await supabase.auth.getUser()
		if (userError || !userData?.user || userData.user.id !== claims.sub) {
			if (isLoginPage) {
				clearAdminAuthCookies(request, supabaseResponse)
				return applySecurityHeaders(supabaseResponse)
			}
			return redirectWithCookies('/admin/login', true)
		}

		const { data: membership, error: memberErr } = await supabase
			.from('admin_access')
			.select('active')
			.eq('user_id', userData.user.id)
			.maybeSingle()

		if (memberErr || !membership?.active) {
			await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
			if (isLoginPage) {
				clearAdminAuthCookies(request, supabaseResponse)
				return applySecurityHeaders(supabaseResponse)
			}
			return redirectWithCookies('/admin/login', true)
		}

		const { data: factorsData, error: factorsError } = await supabase.auth.mfa.listFactors()
		const hasVerifiedTotp = !factorsError && Boolean(factorsData?.totp?.some((f) => f.status === 'verified'))
		if (!hasVerifiedTotp) {
			await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
			if (isLoginPage) {
				clearAdminAuthCookies(request, supabaseResponse)
				return applySecurityHeaders(supabaseResponse)
			}
			return redirectWithCookies('/admin/login', true)
		}

		const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
		const isAal2 = claims.aal === 'aal2' && aalData?.currentLevel === 'aal2'

		if (isLoginPage) {
			return redirectWithCookies(isAal2 ? '/admin' : '/admin/verify')
		}

		if (isVerifyPage) {
			if (isAal2) {
				return redirectWithCookies('/admin')
			}
			return applySecurityHeaders(supabaseResponse)
		}

		if (!isAal2) {
			return redirectWithCookies('/admin/verify')
		}

		return applySecurityHeaders(supabaseResponse)
	} catch {
		if (isLoginPage) {
			return applySecurityHeaders(supabaseResponse)
		}
		return redirectWithCookies('/admin/login', true)
	}
}

export const config = {
	matcher: ['/admin/:path*'],
}
