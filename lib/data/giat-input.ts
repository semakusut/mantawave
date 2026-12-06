import 'server-only'
import type { GiatPost } from '@/utils/giat'

const CATEGORIES: GiatPost['category'][] = ['Band & Musik', 'Acara KKP', 'Olahraga & Gym', 'Billiard']

function str(v: unknown, max: number): string {
	return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

function strList(v: unknown, maxItems: number, maxLen: number): string[] {
	return Array.isArray(v) ? v.map((x) => str(x, maxLen)).filter(Boolean).slice(0, maxItems) : []
}

// Hanya gambar lokal /assets atau dari bucket giat-covers project ini yang boleh jadi cover
function isAllowedImage(url: string): boolean {
	if (url.startsWith('/assets/imgs/')) return true
	const base = process.env.SUPABASE_URL?.trim()
	return Boolean(base && url.startsWith(`${base}/storage/v1/object/public/giat-covers/`))
}

export function parseGiatInput(body: Record<string, unknown>): { ok: true; row: Record<string, unknown> } | { ok: false; error: string } {
	const title = str(body.title, 220)
	const summary = str(body.summary, 500)
	const category = body.category as GiatPost['category']
	const image = str(body.image, 500)

	if (title.length < 3 || summary.length < 5) return { ok: false, error: 'Judul dan ringkasan kegiatan wajib diisi.' }
	if (!CATEGORIES.includes(category)) return { ok: false, error: 'Kategori tidak valid.' }
	if (!isAllowedImage(image)) return { ok: false, error: 'Foto cover tidak valid.' }

	const bodyParas = strList(body.body, 30, 4000)
	const tags = strList(body.tags, 10, 40)
	const slugBase =
		title
			.toLowerCase()
			.replace(/[^a-z0-9\s-]/g, '')
			.trim()
			.replace(/\s+/g, '-')
			.slice(0, 60) || 'giat'

	return {
		ok: true,
		row: {
			slug: `${slugBase}-${Date.now().toString(36)}`,
			title,
			summary,
			category,
			image,
			date_label: str(body.dateLabel, 80) || new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
			unit_author: str(body.unitAuthor, 160) || 'Biro Umum KKP',
			location: str(body.location, 160) || 'Mantastudio — Gedung Mina Bahari',
			participants: str(body.participants, 160) || 'Pegawai ASN KKP',
			body: bodyParas.length > 0 ? bodyParas : [summary],
			tags: tags.length > 0 ? tags : ['Mantastudio'],
		},
	}
}
