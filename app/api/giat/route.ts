import { NextResponse } from 'next/server'
import { createPublicServerClient } from '@/lib/supabase/public-server'
import { GIAT_COLUMNS, toGiatPost } from '@/lib/data/mappers'

export const dynamic = 'force-dynamic'

export async function GET() {
	const { data, error } = await createPublicServerClient()
		.from('giat_posts')
		.select(GIAT_COLUMNS)
		.order('created_at', { ascending: false })
		.limit(200)

	if (error) return NextResponse.json({ error: 'Gagal memuat Giat.' }, { status: 502 })
	return NextResponse.json({ posts: (data ?? []).map(toGiatPost) }, { headers: { 'Cache-Control': 'no-store' } })
}
