import { randomUUID } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createAdminRouteClient } from '@/lib/supabase/admin-server'
import {
	adminAuditLog,
	applyAdminNoStoreHeaders,
	clearCsrfCookie,
	verifyAdminMutationRequest,
} from '@/lib/auth/request-security'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
	const requestId = randomUUID()
	const securityCheck = verifyAdminMutationRequest(request)
	if (!securityCheck.ok) {
		adminAuditLog('admin_logout_csrf_rejected', {
			requestId,
			outcome: 'denied',
			reason: securityCheck.reason,
		})
		return applyAdminNoStoreHeaders(
			NextResponse.json({ error: 'Permintaan logout tidak valid.' }, { status: 403 })
		)
	}

	const { supabase, clearAllAdminCookies } = createAdminRouteClient(request)

	let userId: string | null = null
	try {
		const { data } = await supabase.auth.getClaims()
		const claims = data?.claims as { sub?: string } | undefined
		userId = claims?.sub ?? null
	} catch {
		userId = null
	}

	let upstreamRevoked = true
	try {
		const { error } = await supabase.auth.signOut({ scope: 'local' })
		if (error) upstreamRevoked = false
	} catch {
		upstreamRevoked = false
	}

	adminAuditLog('admin_logout', {
		requestId,
		userId,
		outcome: upstreamRevoked ? 'success' : 'error',
		reason: upstreamRevoked ? undefined : 'UPSTREAM_SIGNOUT_FAILED_LOCAL_CLEARED',
	})

	const response = NextResponse.json(
		{ next: '/admin/login', localCleared: true, upstreamRevoked },
		{ status: 200 }
	)
	clearAllAdminCookies(response)
	clearCsrfCookie(response)
	return applyAdminNoStoreHeaders(response)
}
