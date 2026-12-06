import 'server-only'
import type { SupabaseClient, User } from '@supabase/supabase-js'
import { createAdminServerClient } from '@/lib/supabase/admin-server'

export type AdminIdentityFailure = {
	ok: false
	status: 401 | 403
	code: 'NO_SESSION' | 'INVALID_USER' | 'NOT_ADMIN' | 'MFA_NOT_ENROLLED' | 'MFA_REQUIRED' | 'AUTH_ERROR'
	message: string
	supabase?: SupabaseClient
}

export type ActiveAdminIdentitySuccess = {
	ok: true
	user: User
	claims: Record<string, unknown> & { sub: string; aal?: string }
	aal: 'aal1' | 'aal2'
	verifiedTotpFactorIds: string[]
	supabase: SupabaseClient
}

export type AdminGuardResult =
	| {
			ok: true
			user: User
			claims: Record<string, unknown> & { sub: string; aal: 'aal2' }
			supabase: SupabaseClient
	  }
	| AdminIdentityFailure

// Verifikasi identitas + allowlist aktif admin (mengizinkan AAL1 hanya untuk flow MFA verify)
export async function requireActiveAdminIdentity(
	clientOverride?: SupabaseClient
): Promise<ActiveAdminIdentitySuccess | AdminIdentityFailure> {
	const supabase = clientOverride ?? createAdminServerClient()

	try {
		const { data: claimsData, error: claimsError } = await supabase.auth.getClaims()
		const claims = claimsData?.claims as (Record<string, unknown> & { sub?: string; aal?: string }) | undefined

		if (claimsError || !claims?.sub) {
			return {
				ok: false,
				status: 401,
				code: 'NO_SESSION',
				message: 'Sesi admin tidak valid atau belum login.',
				supabase,
			}
		}

		// Pastikan record user & session aktif belum dihapus/dicabut pada Auth server
		const { data: userData, error: userError } = await supabase.auth.getUser()
		if (userError || !userData?.user || userData.user.id !== claims.sub) {
			return {
				ok: false,
				status: 401,
				code: 'INVALID_USER',
				message: 'Sesi admin telah berakhir.',
				supabase,
			}
		}

		const { data: membership, error: membershipError } = await supabase
			.from('admin_access')
			.select('active')
			.eq('user_id', userData.user.id)
			.maybeSingle()

		if (membershipError) {
			return {
				ok: false,
				status: 403,
				code: 'AUTH_ERROR',
				message: 'Gagal memverifikasi otorisasi admin.',
				supabase,
			}
		}

		if (!membership?.active) {
			return {
				ok: false,
				status: 403,
				code: 'NOT_ADMIN',
				message: 'Akun tidak memiliki akses admin aktif.',
				supabase,
			}
		}

		const { data: factorsData, error: factorsError } = await supabase.auth.mfa.listFactors()
		if (factorsError) {
			return {
				ok: false,
				status: 403,
				code: 'AUTH_ERROR',
				message: 'Gagal memeriksa faktor autentikasi.',
				supabase,
			}
		}

		const verifiedTotpFactorIds = (factorsData?.totp ?? [])
			.filter((factor) => factor.status === 'verified')
			.map((factor) => factor.id)

		if (verifiedTotpFactorIds.length === 0) {
			return {
				ok: false,
				status: 403,
				code: 'MFA_NOT_ENROLLED',
				message: 'Google Authenticator belum terpasang. Hubungi pemilik sistem.',
				supabase,
			}
		}

		const { data: aalData, error: aalError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
		if (aalError) {
			return {
				ok: false,
				status: 403,
				code: 'AUTH_ERROR',
				message: 'Gagal memeriksa tingkat jaminan autentikasi.',
				supabase,
			}
		}

		const isAal2 = claims.aal === 'aal2' && aalData?.currentLevel === 'aal2'

		return {
			ok: true,
			user: userData.user,
			claims: { ...claims, sub: claims.sub, aal: typeof claims.aal === 'string' ? claims.aal : undefined },
			aal: isAal2 ? 'aal2' : 'aal1',
			verifiedTotpFactorIds,
			supabase,
		}
	} catch {
		return {
			ok: false,
			status: 403,
			code: 'AUTH_ERROR',
			message: 'Verifikasi autentikasi admin gagal.',
			supabase,
		}
	}
}

// Guard penuh untuk halaman/API privat admin: wajib aktif + TOTP terpasang + klaim AAL2 sah
export async function requireAdmin(clientOverride?: SupabaseClient): Promise<AdminGuardResult> {
	const identity = await requireActiveAdminIdentity(clientOverride)
	if (!identity.ok) {
		return identity
	}

	if (identity.aal !== 'aal2' || identity.claims.aal !== 'aal2') {
		return {
			ok: false,
			status: 403,
			code: 'MFA_REQUIRED',
			message: 'Verifikasi Google Authenticator diperlukan.',
			supabase: identity.supabase,
		}
	}

	return {
		ok: true,
		user: identity.user,
		claims: { ...identity.claims, aal: 'aal2' },
		supabase: identity.supabase,
	}
}
