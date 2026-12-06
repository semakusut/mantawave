import { NextRequest, NextResponse } from 'next/server'
import { withAdmin } from '@/lib/auth/admin-route'
import { BOOKING_COLUMNS, toBookingEntry } from '@/lib/data/mappers'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
	return withAdmin(request, async ({ supabase }) => {
		const { data, error } = await supabase
			.from('bookings')
			.select(BOOKING_COLUMNS)
			.order('created_at', { ascending: false })
			.limit(1000)
		if (error) return NextResponse.json({ error: 'Gagal memuat booking.' }, { status: 502 })
		return NextResponse.json({ bookings: (data ?? []).map(toBookingEntry) })
	})
}
