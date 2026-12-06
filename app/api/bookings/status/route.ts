import { createHash } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createPublicServerClient } from '@/lib/supabase/public-server'

export const dynamic = 'force-dynamic'

const REF_PATTERN = /^MW-KKP-[A-Z0-9]{6,10}$/

export async function GET(request: NextRequest) {
	const raw = (request.nextUrl.searchParams.get('ref') || '').trim().toUpperCase()
	if (!REF_PATTERN.test(raw)) {
		return NextResponse.json(
			{ error: 'Format nomor referensi tidak valid (contoh: MW-KKP-A1B2C3D4).' },
			{ status: 400, headers: { 'Cache-Control': 'no-store' } }
		)
	}

	const refHash = createHash('sha256').update(raw).digest('hex')
	const { data, error } = await createPublicServerClient()
		.from('booking_status_lookup')
		.select('facility, booking_date, time_slot, room, session_type, status, rejection_reason')
		.eq('ref_code_hash', refHash)
		.maybeSingle()

	if (error) {
		return NextResponse.json({ error: 'Gagal memeriksa status booking.' }, { status: 502 })
	}
	if (!data) {
		return NextResponse.json(
			{ error: 'Nomor referensi tidak ditemukan.' },
			{ status: 404, headers: { 'Cache-Control': 'no-store' } }
		)
	}

	return NextResponse.json(
		{
			refCode: raw,
			facility: data.facility,
			date: data.booking_date,
			timeSlot: data.time_slot,
			room: data.room,
			sessionType: data.session_type,
			status: data.status,
			rejectionReason: data.status === 'Ditolak' ? data.rejection_reason : null,
		},
		{ status: 200, headers: { 'Cache-Control': 'no-store' } }
	)
}
