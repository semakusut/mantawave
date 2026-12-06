import { NextRequest, NextResponse } from 'next/server'
import { UUID_PATTERN, withAdmin } from '@/lib/auth/admin-route'
import { BOOKING_COLUMNS, toBookingEntry } from '@/lib/data/mappers'

export const dynamic = 'force-dynamic'

type Params = { params: { id: string } }

export async function PATCH(request: NextRequest, { params }: Params) {
	return withAdmin(request, async ({ supabase }) => {
		if (!UUID_PATTERN.test(params.id)) return NextResponse.json({ error: 'ID tidak valid.' }, { status: 400 })

		let body: { status?: unknown; rejectionReason?: unknown }
		try {
			body = await request.json()
		} catch {
			return NextResponse.json({ error: 'Format tidak valid.' }, { status: 400 })
		}

		const status = body.status
		if (status !== 'Disetujui' && status !== 'Ditolak') {
			return NextResponse.json({ error: 'Status tidak valid.' }, { status: 400 })
		}
		const reason =
			status === 'Ditolak'
				? (typeof body.rejectionReason === 'string' ? body.rejectionReason.trim().slice(0, 300) : '') || 'Ditolak oleh Admin Biro Umum'
				: null

		const { data, error } = await supabase
			.from('bookings')
			.update({ status, rejection_reason: reason })
			.eq('id', params.id)
			.select(BOOKING_COLUMNS)
			.maybeSingle()

		if (error) {
			if (error.code === '23505') return NextResponse.json({ error: 'Slot sudah terpakai booking lain.' }, { status: 409 })
			return NextResponse.json({ error: 'Gagal memperbarui booking.' }, { status: 502 })
		}
		if (!data) return NextResponse.json({ error: 'Booking tidak ditemukan.' }, { status: 404 })
		return NextResponse.json({ booking: toBookingEntry(data) })
	})
}

export async function DELETE(request: NextRequest, { params }: Params) {
	return withAdmin(request, async ({ supabase }) => {
		if (!UUID_PATTERN.test(params.id)) return NextResponse.json({ error: 'ID tidak valid.' }, { status: 400 })

		const { data, error } = await supabase
			.from('bookings')
			.delete()
			.eq('id', params.id)
			.select('id_card_object_path')
			.maybeSingle()

		if (error) return NextResponse.json({ error: 'Gagal menghapus booking.' }, { status: 502 })
		if (!data) return NextResponse.json({ error: 'Booking tidak ditemukan.' }, { status: 404 })

		// Hapus juga foto Kartu Pegawai agar data pribadi tidak tertinggal di storage
		if (data.id_card_object_path) {
			await supabase.storage.from('kartu-pegawai').remove([data.id_card_object_path])
		}
		return NextResponse.json({ ok: true })
	})
}
