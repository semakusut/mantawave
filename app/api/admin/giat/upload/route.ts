import { randomUUID } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { withAdmin } from '@/lib/auth/admin-route'
import { IMAGE_EXT, MAX_IMAGE_BYTES, detectImageType } from '@/lib/data/mappers'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
	return withAdmin(request, async ({ supabase }) => {
		let form: FormData
		try {
			form = await request.formData()
		} catch {
			return NextResponse.json({ error: 'Format tidak valid.' }, { status: 400 })
		}
		const file = form.get('file')
		if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: 'File wajib diunggah.' }, { status: 400 })
		if (file.size > MAX_IMAGE_BYTES) return NextResponse.json({ error: 'Ukuran maksimal 5 MB.' }, { status: 400 })

		const bytes = new Uint8Array(await file.arrayBuffer())
		const mime = detectImageType(bytes)
		if (!mime) return NextResponse.json({ error: 'Format harus JPG, PNG, atau WEBP.' }, { status: 400 })

		const path = `covers/${randomUUID()}.${IMAGE_EXT[mime]}`
		const { error } = await supabase.storage.from('giat-covers').upload(path, bytes, { contentType: mime, upsert: false })
		if (error) return NextResponse.json({ error: 'Gagal mengunggah cover.' }, { status: 502 })

		const { data } = supabase.storage.from('giat-covers').getPublicUrl(path)
		return NextResponse.json({ url: data.publicUrl }, { status: 201 })
	})
}
