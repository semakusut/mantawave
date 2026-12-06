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

export type FacilitySlug = "mantastudio" | "gym-olahraga" | "billiard"
export type StudioSessionType = "Latihan" | "Live Recording"

export interface FacilityUnitRoom {
	id: string
	short: string
	name: string
	capacity: string
	maxCapacity: number
}

export const HELPDESK_BIRO_UMUM = {
	label: "Helpdesk Biro Umum",
	phoneDisplay: "+62 852-2095-3637",
	telHref: "tel:+6285220953637",
	waHref: "https://wa.me/6285220953637",
}

export const STUDIO_MUSIK_TIME_SLOTS = [
	"16:00 - 18:00 (Sesi 1)",
	"18:30 - 20:30 (Sesi 2)",
]

export const TIME_SLOTS = [
	"09:00 - 11:00",
	"11:00 - 13:00",
	"13:00 - 15:00",
	"15:00 - 17:00",
	"17:00 - 19:00",
	"19:00 - 21:00",
]

export interface FacilityBookingConfig {
	slug: FacilitySlug
	name: string
	shortLabel: string
	image: string
	location: string
	rooms: FacilityUnitRoom[]
	timeSlots: string[]
}

export const FACILITY_BOOKING_CONFIGS: Record<FacilitySlug, FacilityBookingConfig> = {
	mantastudio: {
		slug: "mantastudio",
		name: "Mantastudio",
		shortLabel: "Mantastudio",
		image: "/assets/imgs/facilities/mantastudio.jpg",
		location: "Gedung Mina Bahari — Mantastudio",
		rooms: [
			{ id: "mantastudio-utama", short: "Mantastudio", name: "Mantastudio", capacity: "Maks. 8 Orang", maxCapacity: 8 },
		],
		timeSlots: STUDIO_MUSIK_TIME_SLOTS,
	},
	"gym-olahraga": {
		slug: "gym-olahraga",
		name: "Gym & Lapangan Olahraga",
		shortLabel: "Gym & Lapangan Olahraga",
		image: "/assets/imgs/facilities/gym-olahraga.jpg",
		location: "Gedung Mina Bahari — Sport Hall & Fitness Center",
		rooms: [
			{ id: "badminton-1", short: "Bulu Tangkis 1", name: "Lapangan Bulu Tangkis 1 (Indoor BWF)", capacity: "Maks. 6 Pegawai", maxCapacity: 6 },
			{ id: "badminton-2", short: "Bulu Tangkis 2", name: "Lapangan Bulu Tangkis 2 (Indoor BWF)", capacity: "Maks. 6 Pegawai", maxCapacity: 6 },
			{ id: "futsal-basket", short: "Futsal / Basket", name: "Lapangan Futsal & Basket Indoor", capacity: "Maks. 16 Pegawai", maxCapacity: 16 },
			{ id: "fitness-zone", short: "Fitness Zone", name: "Zona Kardio & Fitness Center", capacity: "Maks. 10 Pegawai", maxCapacity: 10 },
		],
		timeSlots: TIME_SLOTS,
	},
	billiard: {
		slug: "billiard",
		name: "Billiard",
		shortLabel: "Billiard",
		image: "/assets/imgs/facilities/billiard.jpg",
		location: "Gedung Mina Bahari — Lounge Rekreasi Pegawai",
		rooms: [
			{ id: "meja-1", short: "Meja 01", name: "Meja 01 — Utama (9-Feet Pro)", capacity: "Maks. 4 Pegawai", maxCapacity: 4 },
			{ id: "meja-2", short: "Meja 02", name: "Meja 02 — Tengah (9-Feet Pro)", capacity: "Maks. 4 Pegawai", maxCapacity: 4 },
			{ id: "meja-3", short: "Meja 03", name: "Meja 03 — Santai (9-Feet Pro)", capacity: "Maks. 4 Pegawai", maxCapacity: 4 },
		],
		timeSlots: TIME_SLOTS,
	},
}

export const FACILITY_BOOKING_LIST: FacilityBookingConfig[] = [
	FACILITY_BOOKING_CONFIGS.mantastudio,
	FACILITY_BOOKING_CONFIGS["gym-olahraga"],
	FACILITY_BOOKING_CONFIGS.billiard,
]

// Tata Tertib Resmi Penggunaan Studio Musik — Biro Umum KKP RI (Bab I–IV)
export const STUDIO_MUSIK_RULES = {
	title: "Tata Tertib Penggunaan Studio Musik",
	intro: "Tata Tertib ini disusun untuk memastikan kenyamanan, keamanan, dan keadilan dalam penggunaan fasilitas.",
	schedule: {
		facility: "Studio Musik",
		days: "Senin – Jumat",
		session1: "16:00 – 18:00 WIB",
		session2: "18:30 – 20:30 WIB",
		maxDuration: "2 jam per peminjam",
		maxCapacity: "8 orang",
		note: "Jadwal penggunaan dapat berubah sewaktu-waktu apabila ada kegiatan lain yang diprioritaskan oleh pengelola.",
	},
	prohibitions: [
		{ rule: "Merokok", detail: "Dilarang merokok di dalam area Studio Musik dan ruang tunggu.", area: "Studio Musik" },
		{ rule: "Penyalahgunaan Zat Berbahaya", detail: "Dilarang membawa atau menggunakan bahan berbahaya, narkoba, atau minuman keras.", area: "Studio Musik" },
		{ rule: "Merusak Fasilitas", detail: "Dilarang merusak, memindahkan, atau mengubah posisi fasilitas tanpa izin.", area: "Studio Musik" },
		{ rule: "Alas Kaki", detail: "Dilarang menggunakan alas kaki di dalam area fasilitas.", area: "Studio Musik" },
		{ rule: "Gratifikasi", detail: "Dilarang memberikan imbalan atau bentuk gratifikasi kepada petugas pengelola.", area: "Studio Musik" },
		{ rule: "Senjata Tajam & Api", detail: "Dilarang membawa senjata tajam dan senjata api ke dalam area studio musik.", area: "Studio Musik" },
		{ rule: "Penggunaan Khusus Pegawai KKP", detail: "Fasilitas Studio Musik hanya diperuntukkan untuk Pegawai KKP, dan tidak dikenakan biaya penggunaan.", area: "Studio Musik" },
		{ rule: "Wewenang Pengelola", detail: "Petugas pengelola studio berhak memberhentikan sesi penggunaan apabila terdapat pelanggaran dan/atau sesi penggunaan telah selesai.", area: "Studio Musik" },
		{ rule: "Ruang Operator", detail: "Pengguna studio dilarang masuk ke ruang operator.", area: "Ruang Operator" },
		{ rule: "Kekerasan & Asusila", detail: "Dilarang melakukan tindak kekerasan dan tindak asusila.", area: "Studio Musik" },
	],
	obligations: [
		{
			obligation: "Kartu Tanda Pengenal Pegawai KKP",
			details: ["Wajib membawa kartu tanda pengenal pegawai KKP."],
			area: "Studio Musik",
		},
		{
			obligation: "Kebersihan",
			details: ["Wajib menjaga kebersihan dan membuang sampah pada tempatnya.", "DILARANG MEROKOK selama penggunaan fasilitas."],
			area: "Studio Musik",
		},
		{
			obligation: "Keamanan & Ketertiban",
			details: ["Wajib menjaga keamanan dan ketertiban selama penggunaan fasilitas.", "Dilarang masuk area Studio Musik tanpa izin."],
			area: "Studio Musik",
		},
		{
			obligation: "Perawatan Alat",
			details: ["Wajib menjaga dan merawat seluruh fasilitas/alat yang ada di dalam.", "Apabila merusak alat musik yang awalnya tidak rusak, maka harus dipertanggungjawabkan pengguna."],
			area: "Studio Musik",
		},
		{
			obligation: "Pintu Studio (Khusus Musik)",
			details: ["Wajib menutup rapat pintu studio agar suara tidak mengganggu lingkungan sekitar."],
			area: "Studio Musik",
		},
	],
	sanctionsAndFinalDuties: [
		"Apabila terdapat pelanggaran berupa merokok di dalam fasilitas, sesi penggunaan akan segera dihentikan.",
		"Apabila terjadi kerusakan pada fasilitas/alat yang sebelumnya dalam kondisi baik, peminjam wajib mempertanggungjawabkan kerusakan tersebut.",
		"Pelanggaran terhadap ketentuan lainnya dapat mengakibatkan pencabutan hak penggunaan fasilitas dan/atau penolakan peminjaman berikutnya.",
		"Wajib datang secepat-cepatnya 15 menit sebelum sesi dimulai.",
		"Pengguna yang telah melakukan pemesanan wajib hadir tepat waktu; apabila tidak jadi menggunakan fasilitas studio wajib menginformasikan kepada Helpdesk Biro Umum (+62 852-2095-3637) selambat-lambatnya 15 menit sebelum sesi dimulai.",
		"Pengelola berhak melakukan pembatalan secara sepihak apabila studio/peralatan akan digunakan untuk kegiatan kedinasan dalam kondisi tertentu.",
		"Pengguna hanya diperbolehkan membawa minuman dalam tumbler ke area studio musik.",
	],
	registrationSteps: [
		"Calon pengguna melakukan registrasi / pendaftaran melalui web dan dikonfirmasi oleh Helpdesk Layanan Biro Umum.",
		"Jika sudah mendapatkan tiket, calon pengguna wajib melakukan registrasi ulang kehadiran 15 menit sebelum menggunakan fasilitas dengan menunjukkan kartu tanda pengenal pegawai KKP.",
		"Pengguna bisa menggunakan fasilitas Layanan Studio Musik Biro Umum sesuai dengan jadwal dan aturan yang berlaku.",
	],
}

// Ringkasan aturan per fasilitas pada panel samping form Booking ASN
export const BOOKING_RULES: Record<FacilitySlug, { title: string; badge: string; hasOfficialDoc?: boolean; items: string[] }> = {
	mantastudio: {
		title: "Tata Tertib Studio Musik (Biro Umum)",
		badge: "Aturan Resmi",
		hasOfficialDoc: true,
		items: [
			"Operasional Senin–Jumat: Sesi 1 (16:00–18:00 WIB) & Sesi 2 (18:30–20:30 WIB), durasi maks. 2 jam, kapasitas maks. 8 orang, gratis khusus Pegawai KKP.",
			"Dilarang keras merokok, memakai alas kaki di dalam studio, masuk ruang operator, serta membawa makanan/minuman selain dalam tumbler.",
			"Wajib membawa & mengunggah Kartu Tanda Pengenal Pegawai KKP, daftar ulang 15 menit sebelum sesi, serta menutup rapat pintu studio.",
			"Jika batal, wajib lapor ke Helpdesk Biro Umum (+62 852-2095-3637) maksimal 15 menit sebelum sesi; kerusakan alat menjadi tanggung jawab peminjam.",
		],
	},
	"gym-olahraga": {
		title: "Aturan & Tata Tertib Gym & Lapangan Olahraga",
		badge: "Ketentuan Umum",
		items: [
			"Fasilitas khusus pegawai ASN KKP; wajib mengunggah foto Kartu Tanda Pengenal Pegawai KKP saat pengajuan jadwal.",
			"Wajib menggunakan pakaian dan sepatu olahraga indoor yang bersih selama menggunakan gym maupun lapangan.",
			"Kembalikan beban (dumbbell/barbell) ke rak dan jaga kebersihan lapangan setelah sesi berakhir.",
			"Konfirmasi pembatalan atau kendala jadwal melalui Helpdesk Biro Umum (+62 852-2095-3637) maksimal 15 menit sebelum sesi.",
		],
	},
	billiard: {
		title: "Aturan & Tata Tertib Fasilitas Billiard",
		badge: "Ketentuan Umum",
		items: [
			"Penggunaan meja billiard khusus internal Pegawai KKP dengan melampirkan foto Kartu Tanda Pengenal Pegawai KKP.",
			"Dilarang meletakkan makanan, minuman, atau benda berat di atas kain laken meja billiard.",
			"Kembalikan stik (cue), bola, dan chalk ke rak penyimpanan dengan rapi setelah selesai bermain.",
			"Konfirmasi pembatalan atau kendala jadwal melalui Helpdesk Biro Umum (+62 852-2095-3637) maksimal 15 menit sebelum sesi.",
		],
	},
}

export interface BookingEntry {
	id: string
	refCode: string
	facility: FacilitySlug
	date: string
	timeSlot: string
	room: string
	sessionType?: StudioSessionType
	nipNik: string
	fullName: string
	eselonUnit: string
	directorate: string
	bandOrActivity: string
	phone: string
	personnelCount?: number
	idCardFileName?: string
	hasIdCard?: boolean
	createdAt?: string
	status: "Disetujui" | "Menunggu Verifikasi" | "Ditolak"
	rejectionReason?: string
}

// Data jadwal publik tanpa PII (NIP, No HP, Kartu Pegawai tidak pernah dikirim ke browser publik)
export type PublicScheduleEntry = Pick<
	BookingEntry,
	"id" | "facility" | "date" | "timeSlot" | "room" | "sessionType" | "fullName" | "eselonUnit" | "directorate" | "bandOrActivity" | "personnelCount"
> & { status: "Disetujui" }

const DAY_NAMES_SHORT = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]
const DAY_NAMES_FULL = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"]
const MONTH_NAMES_SHORT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]
const MONTH_NAMES_FULL = [
	"Januari", "Februari", "Maret", "April", "Mei", "Juni",
	"Juli", "Agustus", "September", "Oktober", "November", "Desember",
]

export function toIsoDate(d: Date): string {
	const yyyy = d.getFullYear()
	const mm = String(d.getMonth() + 1).padStart(2, "0")
	const dd = String(d.getDate()).padStart(2, "0")
	return `${yyyy}-${mm}-${dd}`
}

export function parseIsoDate(iso: string): Date {
	const [y, m, d] = iso.split("-").map(Number)
	return new Date(y, (m || 1) - 1, d || 1)
}

export function addDays(d: Date, delta: number): Date {
	return new Date(d.getFullYear(), d.getMonth(), d.getDate() + delta)
}

export function getStartOfWeek(d: Date): Date {
	// Senin sebagai awal minggu kerja ASN (0 = Minggu -> mundur 6 hari)
	const day = d.getDay()
	const diff = day === 0 ? -6 : 1 - day
	return addDays(d, diff)
}

export function getWeekDays(anchor: Date): { iso: string; date: Date; dayShort: string; dayFull: string; dayNum: number; monthShort: string }[] {
	const start = getStartOfWeek(anchor)
	return Array.from({ length: 7 }, (_, i) => {
		const date = addDays(start, i)
		return {
			iso: toIsoDate(date),
			date,
			dayShort: DAY_NAMES_SHORT[date.getDay()],
			dayFull: DAY_NAMES_FULL[date.getDay()],
			dayNum: date.getDate(),
			monthShort: MONTH_NAMES_SHORT[date.getMonth()],
		}
	})
}

export function getMonthCalendarCells(year: number, monthIndex: number): { iso: string; date: Date; inCurrentMonth: boolean }[] {
	const firstDay = new Date(year, monthIndex, 1)
	const startGrid = getStartOfWeek(firstDay)
	const lastDay = new Date(year, monthIndex + 1, 0)
	const totalDaysNeeded = Math.ceil(((lastDay.getTime() - startGrid.getTime()) / 86400000 + 1) / 7) * 7
	const cellCount = Math.max(35, totalDaysNeeded)
	return Array.from({ length: cellCount }, (_, i) => {
		const date = addDays(startGrid, i)
		return {
			iso: toIsoDate(date),
			date,
			inCurrentMonth: date.getMonth() === monthIndex,
		}
	})
}

export function formatMonthTitle(year: number, monthIndex: number): string {
	return `${MONTH_NAMES_FULL[monthIndex]} ${year}`
}

export function formatWeekRangeLabel(anchor: Date): string {
	const days = getWeekDays(anchor)
	const first = days[0]
	const last = days[6]
	return `${first.dayNum} ${first.monthShort} – ${last.dayNum} ${last.monthShort} ${last.date.getFullYear()}`
}

export function formatFullDateId(iso: string): string {
	const d = parseIsoDate(iso)
	return `${DAY_NAMES_FULL[d.getDay()]}, ${d.getDate()} ${MONTH_NAMES_FULL[d.getMonth()]} ${d.getFullYear()}`
}

export function getUnitShortLabel(eselonUnit: string): string {
	if (eselonUnit.includes("Sekretariat")) return "Setjen"
	if (eselonUnit.includes("Inspektorat")) return "Itjen"
	const match = eselonUnit.match(/\(([^)]+)\)/)
	return match ? match[1] : eselonUnit
}

export function getRoomShortLabel(facility: FacilitySlug, roomName: string): string {
	const found = FACILITY_BOOKING_CONFIGS[facility]?.rooms.find((r) => r.name === roomName)
	return found ? found.short : roomName
}

// Masking sebagian digit tengah NIP di tampilan publik internal agar rapi namun tetap jelas ASN
export function formatDisplayNip(nipNik: string): string {
	const clean = nipNik.replace(/\s+/g, "")
	if (clean.length >= 14) {
		return `${clean.slice(0, 8)}••••${clean.slice(-4)}`
	}
	return clean
}
