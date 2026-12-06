import 'server-only'
import type { BookingEntry, PublicScheduleEntry } from '@/utils/bookings'
import type { GiatPost } from '@/utils/giat'

export const BOOKING_COLUMNS =
	'id, ref_code, facility, booking_date, time_slot, room, session_type, nip_nik, full_name, eselon_unit, directorate, band_or_activity, phone, personnel_count, id_card_file_name, id_card_object_path, status, rejection_reason, created_at'

export const PUBLIC_SCHEDULE_COLUMNS =
	'id, facility, booking_date, time_slot, room, session_type, full_name, eselon_unit, directorate, band_or_activity, personnel_count, status'

export const GIAT_COLUMNS =
	'id, slug, category, date_label, unit_author, title, summary, image, location, participants, body, tags, created_at'

type Row = Record<string, any>

export function toBookingEntry(r: Row): BookingEntry {
	return {
		id: r.id,
		refCode: r.ref_code,
		facility: r.facility,
		date: r.booking_date,
		timeSlot: r.time_slot,
		room: r.room,
		sessionType: r.session_type,
		nipNik: r.nip_nik,
		fullName: r.full_name,
		eselonUnit: r.eselon_unit,
		directorate: r.directorate,
		bandOrActivity: r.band_or_activity,
		phone: r.phone,
		personnelCount: r.personnel_count,
		idCardFileName: r.id_card_file_name ?? undefined,
		hasIdCard: Boolean(r.id_card_object_path),
		createdAt: r.created_at,
		status: r.status,
		rejectionReason: r.rejection_reason ?? undefined,
	}
}

export function toPublicScheduleEntry(r: Row): PublicScheduleEntry {
	return {
		id: r.id,
		facility: r.facility,
		date: r.booking_date,
		timeSlot: r.time_slot,
		room: r.room,
		sessionType: r.session_type,
		fullName: r.full_name,
		eselonUnit: r.eselon_unit,
		directorate: r.directorate,
		bandOrActivity: r.band_or_activity,
		personnelCount: r.personnel_count,
		status: r.status,
	}
}

export function toGiatPost(r: Row): GiatPost {
	return {
		id: r.id,
		slug: r.slug,
		category: r.category,
		dateLabel: r.date_label,
		unitAuthor: r.unit_author,
		title: r.title,
		summary: r.summary,
		image: r.image,
		location: r.location,
		participants: r.participants,
		body: Array.isArray(r.body) ? r.body : [],
		tags: Array.isArray(r.tags) ? r.tags : [],
	}
}

// Validasi magic bytes agar file non-gambar yang diganti ekstensinya tetap ditolak
export function detectImageType(bytes: Uint8Array): 'image/jpeg' | 'image/png' | 'image/webp' | null {
	if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg'
	if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png'
	if (
		bytes.length >= 12 &&
		bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
		bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
	) return 'image/webp'
	return null
}

export const IMAGE_EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024
