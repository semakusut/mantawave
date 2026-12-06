import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_CSRF_COOKIE_NAME } from '@/lib/supabase/config'
import { applyAdminNoStoreHeaders, generateCsrfToken, setCsrfCookie } from '@/lib/auth/request-security'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
	const existing = request.cookies.get(ADMIN_CSRF_COOKIE_NAME)?.value
	const token = existing && existing.length >= 32 ? existing : generateCsrfToken()

	const response = NextResponse.json({ csrfToken: token }, { status: 200 })
	if (!existing || existing.length < 32) {
		setCsrfCookie(response, token)
	}
	return applyAdminNoStoreHeaders(response)
}
