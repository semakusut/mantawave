import { randomUUID } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createAdminRouteClient } from '@/lib/supabase/admin-server'
import { requireActiveAdminIdentity } from '@/lib/auth/admin-guard'
import {
	adminAuditLog,
	applyAdminNoStoreHeaders,
	verifyAdminMutationRequest,
} from '@/lib/auth/request-security'

export const dynamic = 'force-dynamic'

const OTP_PATTERN = /^[0-9]{6}$/

export async function POST(request: NextRequest) {
	const requestId = randomUUID()
	const securityCheck = verifyAdminMutationRequest(request)
	if (!securityCheck.ok) {
		adminAuditLog('admin_mfa_csrf_rejected', {
			requestId,
			outcome: 'denied',
			reason: securityCheck.reason,
		})
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Permintaan tidak valid.' }, { status: 403 })
		)
	}

	let body: { code?: unknown }
	try {
		body = await request.json()
	} catch {
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Format kode OTP tidak valid.' }, { status: 400 })
		)
	}

	// OTP wajib string 6 digit tanpa konversi number agar leading zero tetap aman
	const code = typeof body.code === 'string' ? body.code.trim() : ''
	if (!OTP_PATTERN.test(code)) {
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Kode OTP harus berupa 6 digit angka.' }, { status: 400 })
		)
	}

	const { supabase, applyToResponse, clearAllAdminCookies } = createAdminRouteClient(request)

	try {
		const identity = await requireActiveAdminIdentity(supabase)
		if (!identity.ok) {
			if (identity.code === 'NOT_ADMIN' || identity.code === 'MFA_NOT_ENROLLED') {
				await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
			}
			adminAuditLog('admin_mfa_identity_rejected', {
				requestId,
				outcome: 'denied',
				reason: identity.code,
			})
			const res = NextResponse.json({ error: identity.message }, { status: identity.status })
			if (identity.status === 401 || identity.code === 'NOT_ADMIN' || identity.code === 'MFA_NOT_ENROLLED') {
				clearAllAdminCookies(res)
			}
			return applyAdminNoStoreHeaders(res)
		}

		// Pilih factorId verified dari daftar server, jangan percaya factorId dari client
		const factorId = identity.verifiedTotpFactorIds[0]
		const { data: challengeData, error: challengeError } = await supabase.auth.mfa.challenge({ factorId })
		if (challengeError || !challengeData?.id) {
			const rateLimited = Boolean(challengeError && (challengeError.status === 429 || /rate limit|too many/i.test(challengeError.message)))
			adminAuditLog('admin_mfa_challenge_failed', {
				requestId,
				userId: identity.user.id,
				outcome: rateLimited ? 'rate_limited' : 'error',
				reason: 'CHALLENGE_ERROR',
			})
			return applyAdminNoStoreHeaders(
				NextResponse.json(
					{
						error: rateLimited
							? 'Terlalu banyak percobaan verifikasi. Tunggu beberapa saat.'
							: 'Gagal membuat tantangan verifikasi OTP.',
					},
					{ status: rateLimited ? 429 : 400 }
				)
			)
		}

		const { error: verifyError } = await supabase.auth.mfa.verify({
			factorId,
			challengeId: challengeData.id,
			code,
		})

		if (verifyError) {
			const rateLimited = verifyError.status === 429 || /rate limit|too many/i.test(verifyError.message)
			adminAuditLog('admin_mfa_verify_failed', {
				requestId,
				userId: identity.user.id,
				outcome: rateLimited ? 'rate_limited' : 'denied',
				reason: rateLimited ? 'RATE_LIMIT' : 'INVALID_OTP',
			})
			const res = NextResponse.json(
				{
					error: rateLimited
						? 'Terlalu banyak percobaan OTP. Silakan tunggu beberapa saat.'
						: 'Kode Google Authenticator salah atau kedaluwarsa.',
				},
				{ status: rateLimited ? 429 : 401 }
			)
			applyToResponse(res)
			return applyAdminNoStoreHeaders(res)
		}

		// Pastikan token AAL2 baru terverifikasi sebelum menerbitkan akses dashboard
		const { data: aalClaimsData, error: aalClaimsError } = await supabase.auth.getClaims()
		const aalClaims = aalClaimsData?.claims as { aal?: string } | undefined
		const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()

		if (aalClaimsError || aalClaims?.aal !== 'aal2' || aalData?.currentLevel !== 'aal2') {
			adminAuditLog('admin_mfa_aal2_not_granted', {
				requestId,
				userId: identity.user.id,
				outcome: 'denied',
				reason: 'AAL2_NOT_CONFIRMED',
			})
			return applyAdminNoStoreHeaders(
				NextResponse.json({ error: 'Sesi AAL2 belum terkonfirmasi.' }, { status: 403 })
			)
		}

		adminAuditLog('admin_mfa_aal2_success', {
			requestId,
			userId: identity.user.id,
			outcome: 'success',
		})

		const response = NextResponse.json({ next: '/admin' }, { status: 200 })
		applyToResponse(response)
		return applyAdminNoStoreHeaders(response)
	} catch {
		adminAuditLog('admin_mfa_error', {
			requestId,
			outcome: 'error',
			reason: 'UNEXPECTED_ERROR',
		})
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Gagal memverifikasi kode autentikator.' }, { status: 500 })
		)
	}
}
