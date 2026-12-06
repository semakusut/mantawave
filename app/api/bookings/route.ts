import { createHash, randomUUID } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createPublicServerClient } from '@/lib/supabase/public-server'
import { isOriginAllowed } from '@/lib/auth/request-security'
import { IMAGE_EXT, MAX_IMAGE_BYTES, detectImageType } from '@/lib/data/mappers'
import { FACILITY_BOOKING_CONFIGS, KKP_UNITS, type FacilitySlug } from '@/utils/bookings'

export const dynamic = 'force-dynamic'

// Hanya Mantastudio yang dibuka untuk booking online saat ini
const OPEN_FACILITIES: FacilitySlug[] = ['mantastudio']
const SESSION_TYPES = ['Latihan', 'Live Recording']

function text(form: FormData, key: string, max: number): string {
	const v = form.get(key)
	return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

function bad(message: string, status = 400) {
	return NextResponse.json({ error: message }, { status })
}

export async function POST(request: NextRequest) {
	if (!isOriginAllowed(request)) return bad('Permintaan tidak valid.', 403)

	let form: FormData
	try {
		form = await request.formData()
	} catch {
		return bad('Format pengajuan tidak valid.')
	}

	const facility = text(form, 'facility', 40) as FacilitySlug
	const config = FACILITY_BOOKING_CONFIGS[facility]
	if (!config || !OPEN_FACILITIES.includes(facility)) return bad('Fasilitas belum dibuka untuk booking online.')

	const date = text(form, 'date', 10)
	const timeSlot = text(form, 'timeSlot', 60)
	const room = text(form, 'room', 120)
	const sessionType = text(form, 'sessionType', 20)
	const nipNik = text(form, 'nipNik', 40).replace(/\s+/g, '')
	const fullName = text(form, 'fullName', 120)
	const eselonUnit = text(form, 'eselonUnit', 160)
	const directorate = text(form, 'directorate', 160)
	const bandOrActivity = text(form, 'bandOrActivity', 160) || `Penggunaan ${config.name} ASN KKP`
	const phone = text(form, 'phone', 24)
	const personnelCount = Number(text(form, 'personnelCount', 4))
	const roomObj = config.rooms.find((r) => r.name === room)

	const todayIso = new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10)
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < todayIso) return bad('Tanggal pemakaian tidak valid.')
	if (!config.timeSlots.includes(timeSlot)) return bad('Jam sesi tidak valid.')
	if (!roomObj) return bad('Ruang tidak valid.')
	if (!SESSION_TYPES.includes(sessionType)) return bad('Jenis sesi tidak valid.')
	if (!/^[0-9]{8,32}$/.test(nipNik)) return bad('NIP tidak valid.')
	if (fullName.length < 2 || directorate.length < 2) return bad('Lengkapi nama dan direktorat/biro.')
	if (!KKP_UNITS.includes(eselonUnit)) return bad('Unit Eselon I tidak valid.')
	if (!/^[0-9+\-\s]{8,24}$/.test(phone)) return bad('No. HP tidak valid.')
	if (!Number.isInteger(personnelCount) || personnelCount < 1 || personnelCount > roomObj.maxCapacity) {
		return bad(`Jumlah personil harus 1 sampai ${roomObj.maxCapacity} orang.`)
	}

	const file = form.get('idCard')
	if (!(file instanceof File) || file.size === 0) return bad('Foto Kartu Pegawai KKP wajib diunggah.')
	if (file.size > MAX_IMAGE_BYTES) return bad('Ukuran foto Kartu Pegawai maksimal 5 MB.')
	const bytes = new Uint8Array(await file.arrayBuffer())
	const mime = detectImageType(bytes)
	if (!mime) return bad('Foto Kartu Pegawai harus JPG, PNG, atau WEBP.')

	const supabase = createPublicServerClient()

	// Cek bentrok lebih awal agar file tidak terunggah sia-sia; unique index tetap jadi penjaga final
	const { data: taken } = await supabase
		.from('public_schedule')
		.select('id')
		.eq('facility', facility)
		.eq('booking_date', date)
		.eq('time_slot', timeSlot)
		.eq('room', room)
		.limit(1)
	if (taken && taken.length > 0) return bad('Jam tersebut sudah dibooking. Pilih jam lain.', 409)

	const id = randomUUID()
	const objectPath = `bookings/${date.slice(0, 7)}/${id}.${IMAGE_EXT[mime]}`
	const refCode = `MW-KKP-${id.replace(/-/g, '').slice(0, 8).toUpperCase()}`
	const originalName = typeof file.name === 'string' ? file.name.slice(0, 120) : null

	// Hash IP platform (tanpa menyimpan IP mentah) untuk rate limit 5 pengajuan/10 menit via trigger Postgres
	const rawIp =
		request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() ||
		request.headers.get('x-real-ip')?.trim() ||
		request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
		'local'
	const submitterHash = createHash('sha256').update(`${rawIp}|${todayIso}`).digest('hex')

	// Insert dulu agar rate limit & cek bentrok berjalan sebelum byte gambar diunggah ke storage
	const { error: insertError } = await supabase.from('bookings').insert({
		id,
		ref_code: refCode,
		facility,
		booking_date: date,
		time_slot: timeSlot,
		room,
		session_type: sessionType,
		nip_nik: nipNik,
		full_name: fullName,
		eselon_unit: eselonUnit,
		directorate,
		band_or_activity: bandOrActivity,
		phone,
		personnel_count: personnelCount,
		id_card_file_name: originalName,
		id_card_object_path: objectPath,
		submitter_hash: submitterHash,
		status: 'Menunggu Verifikasi',
	})

	if (insertError) {
		if (insertError.code === 'P0001') {
			return bad('Terlalu banyak pengajuan booking dalam waktu singkat. Coba lagi 10 menit kemudian.', 429)
		}
		if (insertError.code === '23505') return bad('Jam tersebut baru saja dibooking. Pilih jam lain.', 409)
		return bad('Gagal menyimpan pengajuan booking.', 502)
	}

	const { error: uploadError } = await supabase.storage
		.from('kartu-pegawai')
		.upload(objectPath, bytes, { contentType: mime, upsert: false })
	if (uploadError) return bad('Pengajuan tercatat namun foto Kartu Pegawai gagal diunggah. Hubungi Helpdesk Biro Umum.', 502)

	return NextResponse.json({ refCode, id }, { status: 201, headers: { 'Cache-Control': 'no-store' } })
}
