import { randomUUID } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createAdminRouteClient } from '@/lib/supabase/admin-server'
import {
	adminAuditLog,
	applyAdminNoStoreHeaders,
	clearCsrfCookie,
	generateCsrfToken,
	setCsrfCookie,
	verifyAdminMutationRequest,
} from '@/lib/auth/request-security'

export const dynamic = 'force-dynamic'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isRateLimitError(message: string, status?: number): boolean {
	return status === 429 || /rate limit|too many requests/i.test(message)
}

export async function POST(request: NextRequest) {
	const requestId = randomUUID()
	const securityCheck = verifyAdminMutationRequest(request)
	if (!securityCheck.ok) {
		adminAuditLog('admin_login_csrf_rejected', {
			requestId,
			outcome: 'denied',
			reason: securityCheck.reason,
		})
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Permintaan tidak valid.' }, { status: 403 })
		)
	}

	let body: { email?: unknown; password?: unknown }
	try {
		body = await request.json()
	} catch {
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Format permintaan tidak valid.' }, { status: 400 })
		)
	}

	const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
	// Password tidak boleh di-trim agar karakter spasi yang disengaja tetap terjaga
	const password = typeof body.password === 'string' ? body.password : ''

	if (!EMAIL_PATTERN.test(email) || email.length > 254 || password.length < 8 || password.length > 256) {
		adminAuditLog('admin_login_validation_failed', {
			requestId,
			outcome: 'denied',
			reason: 'INVALID_INPUT',
		})
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Login gagal. Periksa kredensial Anda.' }, { status: 401 })
		)
	}

	const { supabase, applyToResponse, clearAllAdminCookies } = createAdminRouteClient(request)

	try {
		const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
			email,
			password,
		})

		if (signInError || !signInData.user) {
			const rateLimited = Boolean(signInError && isRateLimitError(signInError.message, signInError.status))
			adminAuditLog('admin_login_failed', {
				requestId,
				outcome: rateLimited ? 'rate_limited' : 'denied',
				reason: rateLimited ? 'RATE_LIMIT' : 'BAD_CREDENTIALS',
			})
			const res = NextResponse.json(
				{
					error: rateLimited
						? 'Terlalu banyak percobaan login. Silakan tunggu beberapa saat sebelum mencoba lagi.'
						: 'Login gagal. Periksa kredensial Anda.',
				},
				{ status: rateLimited ? 429 : 401 }
			)
			clearAllAdminCookies(res)
			return applyAdminNoStoreHeaders(res)
		}

		const { data: claimsData, error: claimsError } = await supabase.auth.getClaims()
		const claims = claimsData?.claims as { sub?: string; aal?: string } | undefined
		const verifiedUserId = claims?.sub

		if (claimsError || !verifiedUserId || verifiedUserId !== signInData.user.id) {
			await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
			adminAuditLog('admin_login_claims_invalid', {
				requestId,
				userId: signInData.user.id,
				outcome: 'denied',
				reason: 'INVALID_CLAIMS',
			})
			const res = NextResponse.json({ error: 'Login gagal. Periksa kredensial Anda.' }, { status: 401 })
			clearAllAdminCookies(res)
			return applyAdminNoStoreHeaders(res)
		}

		// Cek allowlist aktif dan faktor TOTP secara paralel agar login lebih responsif
		const [memberRes, factorsRes] = await Promise.all([
			supabase
				.from('admin_access')
				.select('active, allow_mfa_setup')
				.eq('user_id', verifiedUserId)
				.maybeSingle(),
			supabase.auth.mfa.listFactors(),
		])

		if (memberRes.error || !memberRes.data?.active) {
			await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
			adminAuditLog('admin_login_non_admin_denied', {
				requestId,
				userId: verifiedUserId,
				outcome: 'denied',
				reason: 'NOT_ACTIVE_ADMIN',
			})
			const res = NextResponse.json({ error: 'Akses admin tidak tersedia untuk akun ini.' }, { status: 403 })
			clearAllAdminCookies(res)
			clearCsrfCookie(res)
			return applyAdminNoStoreHeaders(res)
		}

		const verifiedTotp = (factorsRes.data?.totp ?? []).filter((f) => f.status === 'verified')
		const allowOneTimeSetup = Boolean(memberRes.data.allow_mfa_setup)

		if (factorsRes.error || (verifiedTotp.length === 0 && !allowOneTimeSetup)) {
			await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
			adminAuditLog('admin_login_mfa_missing', {
				requestId,
				userId: verifiedUserId,
				outcome: 'denied',
				reason: 'MFA_NOT_ENROLLED',
			})
			const res = NextResponse.json(
				{ error: 'Autentikator dua langkah belum terpasang pada akun ini. Hubungi pemilik sistem.' },
				{ status: 403 }
			)
			clearAllAdminCookies(res)
			return applyAdminNoStoreHeaders(res)
		}

		adminAuditLog('admin_login_aal1_success', {
			requestId,
			userId: verifiedUserId,
			outcome: 'success',
			reason: verifiedTotp.length === 0 ? 'NEEDS_MFA_CLAIM' : undefined,
		})

		const nextCsrf = generateCsrfToken()
		const response = NextResponse.json({ next: '/admin/verify', csrfToken: nextCsrf }, { status: 200 })
		applyToResponse(response)
		setCsrfCookie(response, nextCsrf)
		return applyAdminNoStoreHeaders(response)
	} catch {
		adminAuditLog('admin_login_error', {
			requestId,
			outcome: 'error',
			reason: 'UNEXPECTED_ERROR',
		})
		const res = NextResponse.json({ error: 'Gagal memproses autentikasi admin.' }, { status: 500 })
		clearAllAdminCookies(res)
		return applyAdminNoStoreHeaders(res)
	}
}
