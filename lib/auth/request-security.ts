import 'server-only'
import { randomBytes, timingSafeEqual } from 'crypto'
import type { NextRequest, NextResponse } from 'next/server'
import { ADMIN_CSRF_COOKIE_NAME } from '@/lib/supabase/config'

export function getAllowedOrigins(): Set<string> {
	const allowed = new Set<string>()
	const configured = process.env.APP_ORIGIN?.split(',') || []

	for (const raw of configured) {
		const trimmed = raw.trim()
		if (!trimmed) continue
		try {
			allowed.add(new URL(trimmed).origin)
		} catch {
			// Lewati entri APP_ORIGIN yang tidak valid
		}
	}

	const vercelUrl = process.env.VERCEL_URL?.trim()
	if (vercelUrl) {
		try {
			allowed.add(new URL(vercelUrl.startsWith('http') ? vercelUrl : `https://${vercelUrl}`).origin)
		} catch {
			// Abaikan jika format VERCEL_URL tidak valid
		}
	}

	const vercelBranchUrl = process.env.VERCEL_BRANCH_URL?.trim()
	if (vercelBranchUrl) {
		try {
			allowed.add(new URL(vercelBranchUrl.startsWith('http') ? vercelBranchUrl : `https://${vercelBranchUrl}`).origin)
		} catch {
			// Abaikan jika format VERCEL_BRANCH_URL tidak valid
		}
	}

	if (process.env.NODE_ENV !== 'production') {
		allowed.add('http://localhost:3000')
		allowed.add('http://127.0.0.1:3000')
	}

	return allowed
}

export function isOriginAllowed(request: NextRequest): boolean {
	const originHeader = request.headers.get('origin')
	if (!originHeader) return false
	try {
		const requestOrigin = new URL(originHeader).origin
		return getAllowedOrigins().has(requestOrigin)
	} catch {
		return false
	}
}

export function verifyCsrfToken(request: NextRequest): boolean {
	const cookieToken = request.cookies.get(ADMIN_CSRF_COOKIE_NAME)?.value
	const headerToken = request.headers.get('x-csrf-token')
	if (!cookieToken || !headerToken) return false

	const cookieBuf = Buffer.from(cookieToken, 'utf8')
	const headerBuf = Buffer.from(headerToken, 'utf8')
	if (cookieBuf.length !== headerBuf.length || cookieBuf.length < 32) return false

	return timingSafeEqual(cookieBuf, headerBuf)
}

export function verifyAdminMutationRequest(request: NextRequest): { ok: true } | { ok: false; reason: string } {
	if (!isOriginAllowed(request)) {
		return { ok: false, reason: 'ORIGIN_NOT_ALLOWED' }
	}
	if (!verifyCsrfToken(request)) {
		return { ok: false, reason: 'INVALID_CSRF' }
	}
	return { ok: true }
}

export function generateCsrfToken(): string {
	return randomBytes(32).toString('base64url')
}

export function setCsrfCookie(response: NextResponse, token: string): void {
	response.cookies.set(ADMIN_CSRF_COOKIE_NAME, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		maxAge: 60 * 60 * 4,
	})
}

export function clearCsrfCookie(response: NextResponse): void {
	response.cookies.set(ADMIN_CSRF_COOKIE_NAME, '', {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		maxAge: 0,
	})
}

export function applyAdminNoStoreHeaders(response: NextResponse): NextResponse {
	response.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate, max-age=0')
	response.headers.set('Pragma', 'no-cache')
	response.headers.set('Expires', '0')
	response.headers.set('Referrer-Policy', 'no-referrer')
	return response
}

export function adminAuditLog(
	event: string,
	details: {
		requestId?: string
		userId?: string | null
		outcome: 'success' | 'denied' | 'error' | 'rate_limited'
		reason?: string
	}
) {
	console.info(
		JSON.stringify({
			ts: new Date().toISOString(),
			scope: 'admin_auth',
			event,
			requestId: details.requestId ?? null,
			userId: details.userId ?? null,
			outcome: details.outcome,
			reason: details.reason ?? null,
		})
	)
}
