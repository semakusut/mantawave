import { randomUUID } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createAdminRouteClient } from '@/lib/supabase/admin-server'
import { requireActiveAdminIdentity } from '@/lib/auth/admin-guard'
import { adminAuditLog, applyAdminNoStoreHeaders } from '@/lib/auth/request-security'

export const dynamic = 'force-dynamic'

// Menentukan mode halaman /admin/verify: input OTP biasa, atau klaim QR sekali pakai bagi admin baru (allow_mfa_setup = true)
export async function GET(request: NextRequest) {
	const requestId = randomUUID()
	const { supabase, applyToResponse, clearAllAdminCookies } = createAdminRouteClient(request)

	try {
		const identity = await requireActiveAdminIdentity(supabase)
		if (!identity.ok) {
			if (identity.code === 'NOT_ADMIN' || identity.code === 'MFA_NOT_ENROLLED') {
				await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
			}
			const res = NextResponse.json({ error: identity.message, code: identity.code }, { status: identity.status })
			if (identity.status === 401 || identity.code === 'NOT_ADMIN' || identity.code === 'MFA_NOT_ENROLLED') {
				clearAllAdminCookies(res)
			}
			return applyAdminNoStoreHeaders(res)
		}

		if (identity.aal === 'aal2') {
			return applyAdminNoStoreHeaders(applyToResponse(NextResponse.json({ mode: 'aal2', next: '/admin' })))
		}

		if (!identity.needsMfaEnrollment) {
			return applyAdminNoStoreHeaders(applyToResponse(NextResponse.json({ mode: 'verify' })))
		}

		// Hanya berjalan bila verifiedTotpFactorIds === 0 DAN allow_mfa_setup === true
		for (const staleId of identity.unverifiedTotpFactorIds) {
			await supabase.auth.mfa.unenroll({ factorId: staleId }).catch(() => {})
		}

		const { data: enrolled, error: enrollError } = await supabase.auth.mfa.enroll({
			factorType: 'totp',
			friendlyName: 'Google Authenticator Admin KKP',
		})

		if (enrollError || !enrolled?.id || !enrolled.totp?.qr_code) {
			adminAuditLog('admin_mfa_enroll_failed', {
				requestId,
				userId: identity.user.id,
				outcome: 'error',
				reason: 'ENROLL_FAILED',
			})
			return applyAdminNoStoreHeaders(
				NextResponse.json(
					{
						error:
							'Gagal menyiapkan QR Google Authenticator. Pastikan TOTP Enrollment API aktif di Supabase Dashboard.',
					},
					{ status: 502 }
				)
			)
		}

		adminAuditLog('admin_mfa_enroll_qr_issued', {
			requestId,
			userId: identity.user.id,
			outcome: 'success',
		})

		return applyAdminNoStoreHeaders(
			applyToResponse(
				NextResponse.json({
					mode: 'enroll',
					factorId: enrolled.id,
					qrCode: enrolled.totp.qr_code,
				})
			)
		)
	} catch {
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Gagal memeriksa status autentikator.' }, { status: 500 })
		)
	}
}
