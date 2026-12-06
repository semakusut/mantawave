import { NextRequest, NextResponse } from 'next/server'
import { withAdmin } from '@/lib/auth/admin-route'
import { GIAT_COLUMNS, toGiatPost } from '@/lib/data/mappers'
import { parseGiatInput } from '@/lib/data/giat-input'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
	return withAdmin(request, async ({ supabase }) => {
		const { data, error } = await supabase.from('giat_posts').select(GIAT_COLUMNS).order('created_at', { ascending: false })
		if (error) return NextResponse.json({ error: 'Gagal memuat Giat.' }, { status: 502 })
		return NextResponse.json({ posts: (data ?? []).map(toGiatPost) })
	})
}

export async function POST(request: NextRequest) {
	return withAdmin(request, async ({ supabase }) => {
		let body: Record<string, unknown>
		try {
			body = await request.json()
		} catch {
			return NextResponse.json({ error: 'Format tidak valid.' }, { status: 400 })
		}
		const parsed = parseGiatInput(body)
		if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })

		const { data, error } = await supabase.from('giat_posts').insert(parsed.row).select(GIAT_COLUMNS).single()
		if (error || !data) return NextResponse.json({ error: 'Gagal menerbitkan Giat.' }, { status: 502 })
		return NextResponse.json({ post: toGiatPost(data) }, { status: 201 })
	})
}
