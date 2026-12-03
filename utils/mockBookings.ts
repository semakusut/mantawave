// Daftar resmi Unit Kerja Eselon I Kementerian Kelautan dan Perikanan (kkp.go.id)
export const KKP_UNITS = [
	"Sekretariat Jenderal",
	"Direktorat Jenderal Penataan Ruang Laut (DJPRL)",
	"Direktorat Jenderal Pengelolaan Kelautan (DJPK)",
	"Direktorat Jenderal Perikanan Tangkap (DJPT)",
	"Direktorat Jenderal Perikanan Budi Daya (DJPB)",
	"Direktorat Jenderal Penguatan Daya Saing Produk Kelautan dan Perikanan (PDSPKP)",
	"Direktorat Jenderal Pengawasan Sumber Daya Kelautan dan Perikanan (PSDKP)",
	"Inspektorat Jenderal",
	"Badan Penyuluhan dan Pengembangan SDM Kelautan dan Perikanan (BPPSDM KP)",
	"Badan Pengendalian dan Pengawasan Mutu Hasil Kelautan dan Perikanan (BPPMHKP)",
]

export const STUDIO_ROOMS = [
	{ id: "room-a", short: "Room A", name: "Room A — Manta Hall (Latihan Band ASN)", capacity: "Maks. 8 Pegawai" },
	{ id: "room-b", short: "Room B", name: "Room B — Wave Control (Rekaman Multitrack)", capacity: "Maks. 6 Pegawai" },
	{ id: "room-c", short: "Room C", name: "Room C — Deep Stage (Live Session / Acara KKP)", capacity: "Maks. 10 Pegawai" },
	{ id: "room-d", short: "Room D", name: "Room D — Reef Booth (Vokal & Podcast Internal)", capacity: "Maks. 4 Pegawai" },
]

export const TIME_SLOTS = [
	"09:00 - 11:00",
	"11:00 - 13:00",
	"13:00 - 15:00",
	"15:00 - 17:00",
	"17:00 - 19:00",
	"19:00 - 21:00",
]

export interface BookingEntry {
	id: string
	refCode: string
	date: string
	timeSlot: string
	room: string
	nipNik: string
	fullName: string
	eselonUnit: string
	directorate: string
	bandOrActivity: string
	phone: string
	status: "Disetujui" | "Menunggu Verifikasi"
}

export interface ScheduleDateOption {
	iso: string
	label: string
	shortLabel: string
}

const STORAGE_KEY = "mantawave_kkp_bookings_v1"

// Hasilkan 3 tanggal jadwal aktif relatif terhadap hari ini agar mockup selalu relevan saat presentasi
export function getScheduleDates(): ScheduleDateOption[] {
	const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"]
	const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]
	const prefixes = ["Hari Ini", "Besok", "Lusa"]
	const today = new Date()

	return prefixes.map((prefix, offset) => {
		const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)
		const yyyy = d.getFullYear()
		const mm = String(d.getMonth() + 1).padStart(2, "0")
		const dd = String(d.getDate()).padStart(2, "0")
		const iso = `${yyyy}-${mm}-${dd}`
		const formatted = `${dayNames[d.getDay()]}, ${d.getDate()} ${monthNames[d.getMonth()]} ${yyyy}`
		return {
			iso,
			label: `${prefix} (${formatted})`,
			shortLabel: `${prefix} • ${d.getDate()} ${monthNames[d.getMonth()]}`,
		}
	})
}

// Data simulasi awal jadwal ASN KKP untuk kebutuhan mockup presentasi
export function getInitialMockBookings(): BookingEntry[] {
	const dates = getScheduleDates()
	const d0 = dates[0].iso
	const d1 = dates[1].iso
	const d2 = dates[2].iso

	return [
		{
			id: "seed-1",
			refCode: "MW-KKP-240101",
			date: d0,
			timeSlot: "09:00 - 11:00",
			room: STUDIO_ROOMS[0].name,
			nipNik: "198904122015031002",
			fullName: "Bagas Mahendra",
			eselonUnit: KKP_UNITS[0],
			directorate: "Biro Umum dan Pengadaan Barang/Jasa",
			bandOrActivity: "Band Bahari Setjen — Latihan HUT KKP",
			phone: "Ext. 7412",
			status: "Disetujui",
		},
		{
			id: "seed-2",
			refCode: "MW-KKP-240102",
			date: d0,
			timeSlot: "13:00 - 15:00",
			room: STUDIO_ROOMS[1].name,
			nipNik: "199108212018012005",
			fullName: "Alya Prameswari",
			eselonUnit: KKP_UNITS[1],
			directorate: "Direktorat Perencanaan Ruang Laut",
			bandOrActivity: "Rekaman Jingle Hari Nusantara 2026",
			phone: "Ext. 7208",
			status: "Disetujui",
		},
		{
			id: "seed-3",
			refCode: "MW-KKP-240103",
			date: d0,
			timeSlot: "17:00 - 19:00",
			room: STUDIO_ROOMS[0].name,
			nipNik: "199302172019021008",
			fullName: "Reza Kurniawan",
			eselonUnit: KKP_UNITS[6],
			directorate: "Direktorat Pengawasan Operasi Armada",
			bandOrActivity: "PSDKP Rock Ensemble — Latihan Rutin",
			phone: "Ext. 7650",
			status: "Disetujui",
		},
		{
			id: "seed-4",
			refCode: "MW-KKP-240104",
			date: d0,
			timeSlot: "17:00 - 19:00",
			room: STUDIO_ROOMS[2].name,
			nipNik: "198711032014021001",
			fullName: "Kevin Wijaya",
			eselonUnit: KKP_UNITS[8],
			directorate: "Pusat Pelatihan Kelautan dan Perikanan",
			bandOrActivity: "Live Session Kolaborasi Lintas Unit",
			phone: "Ext. 7511",
			status: "Disetujui",
		},
		{
			id: "seed-5",
			refCode: "MW-KKP-240105",
			date: d0,
			timeSlot: "15:00 - 17:00",
			room: STUDIO_ROOMS[3].name,
			nipNik: "199406152020122009",
			fullName: "Nadia Kusuma",
			eselonUnit: KKP_UNITS[0],
			directorate: "Biro Hubungan Masyarakat dan Kerja Sama Luar Negeri",
			bandOrActivity: "Rekaman Podcast Internal Mina Bahari",
			phone: "Ext. 7433",
			status: "Disetujui",
		},
		{
			id: "seed-6",
			refCode: "MW-KKP-240106",
			date: d1,
			timeSlot: "11:00 - 13:00",
			room: STUDIO_ROOMS[0].name,
			nipNik: "199009282016041003",
			fullName: "Fajar Hidayat",
			eselonUnit: KKP_UNITS[3],
			directorate: "Direktorat Pelabuhan Perikanan",
			bandOrActivity: "Ombak Timur Band — Cek Setlist",
			phone: "Ext. 7315",
			status: "Disetujui",
		},
		{
			id: "seed-7",
			refCode: "MW-KKP-240107",
			date: d1,
			timeSlot: "17:00 - 19:00",
			room: STUDIO_ROOMS[1].name,
			nipNik: "198805192014032004",
			fullName: "Sinta Wulandari",
			eselonUnit: KKP_UNITS[5],
			directorate: "Direktorat Pemasaran PDSPKP",
			bandOrActivity: "Rekaman Vokal Paduan Suara KKP",
			phone: "Ext. 7488",
			status: "Menunggu Verifikasi",
		},
		{
			id: "seed-8",
			refCode: "MW-KKP-240108",
			date: d2,
			timeSlot: "15:00 - 17:00",
			room: STUDIO_ROOMS[2].name,
			nipNik: "199201102019021006",
			fullName: "Dimas Nugroho",
			eselonUnit: KKP_UNITS[7],
			directorate: "Inspektorat II",
			bandOrActivity: "Jazz Mina Bahari — Gladi Resik Acara",
			phone: "Ext. 7702",
			status: "Disetujui",
		},
	]
}

// shortcut: data booking disimpan di localStorage browser untuk mockup presentasi, ganti ke API + database saat CMS dibangun
export function loadBookings(): BookingEntry[] {
	if (typeof window === "undefined") return getInitialMockBookings()
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY)
		if (!raw) {
			const seeded = getInitialMockBookings()
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
			return seeded
		}
		const parsed = JSON.parse(raw)
		if (!Array.isArray(parsed) || parsed.length === 0) {
			return getInitialMockBookings()
		}
		return parsed
	} catch {
		return getInitialMockBookings()
	}
}

export function addBooking(entry: Omit<BookingEntry, "id" | "refCode" | "status">): BookingEntry {
	const existing = loadBookings()
	const refCode = `MW-KKP-${String(Date.now()).slice(-6)}`
	const newEntry: BookingEntry = {
		...entry,
		id: `bk-${Date.now()}`,
		refCode,
		status: "Menunggu Verifikasi",
	}
	const updated = [newEntry, ...existing]
	if (typeof window !== "undefined") {
		try {
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
		} catch {
			// Abaikan jika storage penuh pada mode private browser
		}
	}
	return newEntry
}

export function resetMockBookings(): BookingEntry[] {
	const seeded = getInitialMockBookings()
	if (typeof window !== "undefined") {
		try {
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
		} catch {
			// Abaikan jika storage tidak tersedia
		}
	}
	return seeded
}

// Masking sebagian digit tengah NIP/NIK di tabel jadwal publik internal agar tetap informatif namun rapi
export function formatDisplayNip(nipNik: string): string {
	const clean = nipNik.replace(/\s+/g, "")
	if (clean.length >= 14) {
		return `${clean.slice(0, 8)}••••${clean.slice(-4)}`
	}
	return clean
}
