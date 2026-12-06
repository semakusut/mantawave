import { NextRequest, NextResponse } from 'next/server'
import { createPublicServerClient } from '@/lib/supabase/public-server'
import { PUBLIC_SCHEDULE_COLUMNS, toPublicScheduleEntry } from '@/lib/data/mappers'

export const dynamic = 'force-dynamic'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export async function GET(request: NextRequest) {
	const from = request.nextUrl.searchParams.get('from')
	const to = request.nextUrl.searchParams.get('to')

	let query = createPublicServerClient()
		.from('public_schedule')
		.select(PUBLIC_SCHEDULE_COLUMNS)
		.order('booking_date', { ascending: true })
		.limit(2000)

	if (from && DATE_PATTERN.test(from)) query = query.gte('booking_date', from)
	if (to && DATE_PATTERN.test(to)) query = query.lte('booking_date', to)

	const { data, error } = await query
	if (error) {
		return NextResponse.json({ error: 'Gagal memuat jadwal.' }, { status: 502 })
	}

	return NextResponse.json(
		{ schedule: (data ?? []).map(toPublicScheduleEntry) },
		{ headers: { 'Cache-Control': 'no-store' } }
	)
}
