import { NextRequest, NextResponse } from 'next/server'
import { UUID_PATTERN, withAdmin } from '@/lib/auth/admin-route'

export const dynamic = 'force-dynamic'

// Stream foto Kartu Pegawai dari bucket privat lewat sesi admin AAL2 (tanpa signed/public URL)
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
	return withAdmin(request, async ({ supabase }) => {
		if (!UUID_PATTERN.test(params.id)) return NextResponse.json({ error: 'ID tidak valid.' }, { status: 400 })

		const { data: row, error } = await supabase
			.from('bookings')
			.select('id_card_object_path')
			.eq('id', params.id)
			.maybeSingle()
		if (error || !row?.id_card_object_path) {
			return NextResponse.json({ error: 'Foto tidak ditemukan.' }, { status: 404 })
		}

		const { data: blob, error: dlError } = await supabase.storage.from('kartu-pegawai').download(row.id_card_object_path)
		if (dlError || !blob) return NextResponse.json({ error: 'Foto tidak ditemukan.' }, { status: 404 })

		return new NextResponse(blob.stream(), {
			status: 200,
			headers: {
				'Content-Type': blob.type || 'image/jpeg',
				'Content-Disposition': 'inline',
				'X-Content-Type-Options': 'nosniff',
			},
		})
	})
}
