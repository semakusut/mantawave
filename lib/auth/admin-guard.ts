import 'server-only'
import { cache } from 'react'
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
	unverifiedTotpFactorIds: string[]
	needsMfaEnrollment: boolean
	allowMfaSetup: boolean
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

async function resolveActiveAdminIdentity(
	supabase: SupabaseClient
): Promise<ActiveAdminIdentitySuccess | AdminIdentityFailure> {
	try {
		// Verifikasi signature/issuer/expiry JWT secara lokal via WebCrypto JWKS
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

		// Jalankan semua pengecekan server-side secara paralel untuk memangkas latency 4x
		const [userRes, membershipRes, factorsRes, aalRes] = await Promise.all([
			supabase.auth.getUser(),
			supabase.from('admin_access').select('active, allow_mfa_setup').eq('user_id', claims.sub).maybeSingle(),
			supabase.auth.mfa.listFactors(),
			supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
		])

		if (userRes.error || !userRes.data?.user || userRes.data.user.id !== claims.sub) {
			return {
				ok: false,
				status: 401,
				code: 'INVALID_USER',
				message: 'Sesi admin telah berakhir.',
				supabase,
			}
		}

		if (membershipRes.error) {
			return {
				ok: false,
				status: 403,
				code: 'AUTH_ERROR',
				message: 'Gagal memverifikasi otorisasi admin.',
				supabase,
			}
		}

		if (!membershipRes.data?.active) {
			return {
				ok: false,
				status: 403,
				code: 'NOT_ADMIN',
				message: 'Akun tidak memiliki akses admin aktif.',
				supabase,
			}
		}

		if (factorsRes.error || aalRes.error) {
			return {
				ok: false,
				status: 403,
				code: 'AUTH_ERROR',
				message: 'Gagal memeriksa faktor autentikasi.',
				supabase,
			}
		}

		const allTotp = factorsRes.data?.all?.filter((f) => f.factor_type === 'totp') ?? factorsRes.data?.totp ?? []
		const verifiedTotpFactorIds = allTotp.filter((f) => f.status === 'verified').map((f) => f.id)
		const unverifiedTotpFactorIds = allTotp.filter((f) => f.status === 'unverified').map((f) => f.id)
		const allowMfaSetup = Boolean(membershipRes.data.allow_mfa_setup)

		if (verifiedTotpFactorIds.length === 0 && !allowMfaSetup) {
			return {
				ok: false,
				status: 403,
				code: 'MFA_NOT_ENROLLED',
				message: 'Google Authenticator belum terpasang. Hubungi pemilik sistem.',
				supabase,
			}
		}

		const needsMfaEnrollment = verifiedTotpFactorIds.length === 0 && allowMfaSetup
		const isAal2 = !needsMfaEnrollment && claims.aal === 'aal2' && aalRes.data?.currentLevel === 'aal2'

		return {
			ok: true,
			user: userRes.data.user,
			claims: { ...claims, sub: claims.sub, aal: typeof claims.aal === 'string' ? claims.aal : undefined },
			aal: isAal2 ? 'aal2' : 'aal1',
			verifiedTotpFactorIds,
			unverifiedTotpFactorIds,
			needsMfaEnrollment,
			allowMfaSetup,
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

// Memoize hanya dalam satu request RSC agar layout.tsx dan page.tsx tidak mengulang query identik
const cachedServerIdentity = cache(() => resolveActiveAdminIdentity(createAdminServerClient()))

export async function requireActiveAdminIdentity(
	clientOverride?: SupabaseClient
): Promise<ActiveAdminIdentitySuccess | AdminIdentityFailure> {
	if (clientOverride) return resolveActiveAdminIdentity(clientOverride)
	return cachedServerIdentity()
}

// Guard penuh halaman/API privat admin: wajib aktif + TOTP terverifikasi + sesi AAL2 sah
export async function requireAdmin(clientOverride?: SupabaseClient): Promise<AdminGuardResult> {
	const identity = await requireActiveAdminIdentity(clientOverride)
	if (!identity.ok) return identity

	if (identity.needsMfaEnrollment || identity.verifiedTotpFactorIds.length === 0) {
		return {
			ok: false,
			status: 403,
			code: 'MFA_REQUIRED',
			message: 'Aktivasi Google Authenticator diperlukan.',
			supabase: identity.supabase,
		}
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
