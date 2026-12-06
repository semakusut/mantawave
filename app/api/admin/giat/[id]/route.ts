import { NextRequest, NextResponse } from 'next/server'
import { UUID_PATTERN, withAdmin } from '@/lib/auth/admin-route'
import { GIAT_COLUMNS, toGiatPost } from '@/lib/data/mappers'
import { parseGiatInput } from '@/lib/data/giat-input'

export const dynamic = 'force-dynamic'

type Params = { params: { id: string } }

export async function PATCH(request: NextRequest, { params }: Params) {
	return withAdmin(request, async ({ supabase }) => {
		if (!UUID_PATTERN.test(params.id)) return NextResponse.json({ error: 'ID tidak valid.' }, { status: 400 })
		let body: Record<string, unknown>
		try {
			body = await request.json()
		} catch {
			return NextResponse.json({ error: 'Format tidak valid.' }, { status: 400 })
		}
		const parsed = parseGiatInput(body)
		if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })

		const { data, error } = await supabase
			.from('giat_posts')
			.update(parsed.row)
			.eq('id', params.id)
			.select(GIAT_COLUMNS)
			.maybeSingle()
		if (error) return NextResponse.json({ error: 'Gagal memperbarui Giat.' }, { status: 502 })
		if (!data) return NextResponse.json({ error: 'Giat tidak ditemukan.' }, { status: 404 })
		return NextResponse.json({ post: toGiatPost(data) })
	})
}

export async function DELETE(request: NextRequest, { params }: Params) {
	return withAdmin(request, async ({ supabase }) => {
		if (!UUID_PATTERN.test(params.id)) return NextResponse.json({ error: 'ID tidak valid.' }, { status: 400 })
		const { data, error } = await supabase.from('giat_posts').delete().eq('id', params.id).select('image').maybeSingle()
		if (error) return NextResponse.json({ error: 'Gagal menghapus Giat.' }, { status: 502 })
		if (!data) return NextResponse.json({ error: 'Giat tidak ditemukan.' }, { status: 404 })

		const marker = '/storage/v1/object/public/giat-covers/'
		const idx = typeof data.image === 'string' ? data.image.indexOf(marker) : -1
		if (idx >= 0) {
			await supabase.storage.from('giat-covers').remove([data.image.slice(idx + marker.length)])
		}
		return NextResponse.json({ ok: true })
	})
}
