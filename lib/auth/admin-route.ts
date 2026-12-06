import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import { createAdminRouteClient } from '@/lib/supabase/admin-server'
import { requireAdmin } from '@/lib/auth/admin-guard'
import { adminAuditLog, applyAdminNoStoreHeaders, verifyAdminMutationRequest } from '@/lib/auth/request-security'

type AdminHandler = (ctx: { supabase: SupabaseClient; userId: string }) => Promise<NextResponse>

// Guard tunggal untuk setiap /api/admin/*: Origin+CSRF pada mutasi, requireAdmin (AAL2 + allowlist) di tiap request
export async function withAdmin(request: NextRequest, handler: AdminHandler): Promise<NextResponse> {
	if (request.method !== 'GET' && request.method !== 'HEAD') {
		const check = verifyAdminMutationRequest(request)
		if (!check.ok) {
			adminAuditLog('admin_api_csrf_rejected', { outcome: 'denied', reason: check.reason })
			return applyAdminNoStoreHeaders(NextResponse.json({ error: 'Permintaan tidak valid.' }, { status: 403 }))
		}
	}

	const { supabase, applyToResponse } = createAdminRouteClient(request)
	const guard = await requireAdmin(supabase)
	if (!guard.ok) {
		adminAuditLog('admin_api_access_denied', { outcome: 'denied', reason: guard.code })
		return applyAdminNoStoreHeaders(
			applyToResponse(NextResponse.json({ error: guard.message, code: guard.code }, { status: guard.status }))
		)
	}

	try {
		const response = await handler({ supabase: guard.supabase, userId: guard.user.id })
		return applyAdminNoStoreHeaders(applyToResponse(response))
	} catch {
		adminAuditLog('admin_api_error', { userId: guard.user.id, outcome: 'error' })
		return applyAdminNoStoreHeaders(
			applyToResponse(NextResponse.json({ error: 'Terjadi kesalahan server.' }, { status: 500 }))
		)
	}
}

export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
