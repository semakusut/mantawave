export interface TimelineMilestone {
	year: string
	phase: string
	title: string
	description: string
	highlights: string[]
}

export interface FacilityTimelineData {
	slug: "mantastudio" | "gym-olahraga" | "billiard"
	name: string
	shortLabel: string
	foundedYear: string
	location: string
	image: string
	heroSubtitle: string
	foundingReason: string
	stats: { value: string; label: string }[]
	milestones: TimelineMilestone[]
	closingTitle: string
	closingDesc: string
}

// Data sejarah & lini masa 3 fasilitas utama internal ASN KKP RI
export const FACILITY_TIMELINES: Record<FacilityTimelineData["slug"], FacilityTimelineData> = {
	mantastudio: {
		slug: "mantastudio",
		name: "Mantastudio",
		shortLabel: "Mantastudio",
		foundedYear: "2018",
		location: "Kompleks Gedung Mina Bahari — Mantastudio",
		image: "/assets/imgs/facilities/mantastudio.jpg",
		heroSubtitle: "Perjalanan ruang musik & studio band internal ASN Kementerian Kelautan dan Perikanan RI.",
		foundingReason: "Berawal dari semangat kebersamaan pegawai lintas Eselon I yang kerap tampil di peringatan HUT KKP dan Hari Nusantara, namun sebelumnya harus menyewa studio luar selepas jam kerja.",
		stats: [
			{ value: "2018", label: "Tahun Berdiri" },
			{ value: "1 Studio", label: "Ruang Akustik Utama" },
			{ value: "10 Unit", label: "Eselon I Terhubung" },
		],
		milestones: [
			{
				year: "2018",
				phase: "Awal Gagasan & Alasan Berdiri",
				title: "Lahir dari Komunitas Musik Pegawai KKP",
				description: "Beberapa kelompok musik pegawai dari Sekretariat Jenderal dan direktorat teknis menggagas perlunya ruang latihan mandiri di dalam kompleks Gedung Mina Bahari agar pegawai dapat menyalurkan bakat seni tanpa terhambat jarak dan biaya sewa di luar kantor.",
				highlights: ["Inisiatif lintas Eselon I", "Wadah keseimbangan kerja & kreativitas ASN"],
			},
			{
				year: "2019",
				phase: "Pembangunan & Peredaman Akustik",
				title: "Penataan Ruang Studio Kedap Suara",
				description: "Satu ruang eks serbaguna di lingkungan Gedung Mina Bahari direnovasi penuh dengan panel peredam akustik, bass trap, dan instalasi listrik audio terpisah agar suara instrumen tetap jernih tanpa mengganggu area kerja perkantoran di sekitarnya.",
				highlights: ["Treatment akustik kedap suara", "Pengadaan drum kit & ampli perdana"],
			},
			{
				year: "2021",
				phase: "Peningkatan Perangkat Rekaman",
				title: "Penambahan Sistem Rekaman Multitrack & Podcast",
				description: "Seiring tingginya antusiasme pegawai dan kebutuhan produksi jingle kampanye kelautan, ruang Mantastudio dilengkapi meja mixer digital, audio interface multitrack, serta mikrofon kondensor untuk mendukung latihan band, rekaman demo, hingga podcast internal humas dalam satu ruang terpadu.",
				highlights: ["Sistem rekaman 32-channel terpadu", "Dukungan jingle & podcast internal KKP"],
			},
			{
				year: "2023",
				phase: "Kolaborasi Lintas Direktorat",
				title: "Panggung Persiapan HUT KKP & Hari Nusantara",
				description: "Mantastudio menjadi pusat latihan resmi band kolaborasi antar unit Eselon I menjelang upacara, malam keakraban, dan peringatan Hari Nusantara—mempererat sinergi pegawai di luar rutinitas kedinasan.",
				highlights: ["320+ sesi latihan ASN tercatat", "Kolaborasi band lintas 10 Eselon I"],
			},
			{
				year: "2026",
				phase: "Transformasi Digital",
				title: "Menuju Sistem Jadwal & Booking Internal Berbasis NIP",
				description: "Kini Mantastudio memasuki tahap digitalisasi jadwal melalui portal MantaWave KKP sehingga setiap pegawai ASN dapat memantau keterisian jam secara transparan dan mengajukan booking cukup menggunakan NIP dan unit direktorat.",
				highlights: ["Monitoring jadwal harian transparan", "Gratis 100% khusus internal ASN KKP"],
			},
		],
		closingTitle: "Siap Bermusik Bersama Rekan Satu Kementerian?",
		closingDesc: "Cek slot jam kosong di halaman Jadwal atau langsung ajukan pemakaian ruang Mantastudio menggunakan NIP pegawai ASN KKP.",
	},

	"gym-olahraga": {
		slug: "gym-olahraga",
		name: "Gym & Lapangan Olahraga",
		shortLabel: "Gym & Lapangan Olahraga",
		foundedYear: "2016",
		location: "Kompleks Gedung Mina Bahari — Sport Hall & Fitness Center",
		image: "/assets/imgs/facilities/gym-olahraga.jpg",
		heroSubtitle: "Sejarah pengembangan sarana kebugaran dan olahraga indoor untuk mendukung ASN KKP yang sehat dan produktif.",
		foundingReason: "Didirikan sebagai respons atas program Gerakan Masyarakat Hidup Sehat (GERMAS) di lingkungan kementerian agar pegawai memiliki akses olahraga teratur sebelum maupun selepas jam kerja.",
		stats: [
			{ value: "2016", label: "Tahun Berdiri" },
			{ value: "Indoor", label: "Fitness & Lapangan" },
			{ value: "06.30–20.00", label: "Jam Operasional" },
		],
		milestones: [
			{
				year: "2016",
				phase: "Alasan Berdiri & Inisiasi",
				title: "Mendorong Budaya Hidup Sehat di Lingkungan KKP",
				description: "Tingginya beban kerja administratif dan rapat kedinasan mendorong pimpinan Sekretariat Jenderal menghadirkan ruang olahraga internal agar ASN KKP mudah menjaga kebugaran tanpa harus menembus kemacetan Jakarta.",
				highlights: ["Implementasi program kebugaran ASN", "Akses mudah di dalam kompleks kantor"],
			},
			{
				year: "2018",
				phase: "Pembangunan Sarana",
				title: "Pengadaan Alat Fitness & Penataan Lapangan Indoor",
				description: "Area kebugaran dilengkapi treadmill, sepeda statis, rak beban bebas, serta penataan garis lapangan indoor multifungsi untuk cabang bulu tangkis, futsal, dan basket yang paling diminati pegawai.",
				highlights: ["Area kardio & latihan beban", "Lapangan indoor multifungsi"],
			},
			{
				year: "2020",
				phase: "Standar Kebersihan & Ventilasi",
				title: "Peningkatan Sirkulasi Udara & Protokol Kebugaran",
				description: "Dilakukan pembaruan sistem sirkulasi udara, pencahayaan LED terang merata, ruang ganti serta loker pegawai, dan penerapan jadwal pembersihan berkala demi kenyamanan pengguna.",
				highlights: ["Loker & ruang bilas bersih", "Perawatan alat rutin berkala"],
			},
			{
				year: "2023",
				phase: "Turnamen Antar Eselon I",
				title: "Tuan Rumah Pekan Olahraga Internal HUT KKP",
				description: "Lapangan olahraga indoor menjadi arena tahunan kejuaraan bulu tangkis, futsal, dan senam bersama antar unit Eselon I—membangun sportivitas dan solidaritas pegawai KKP.",
				highlights: ["Kejuaraan rutin HUT KKP", "Komunitas olahraga lintas direktorat"],
			},
			{
				year: "2026",
				phase: "Integrasi Portal Fasilitas",
				title: "Penjadwalan Slot Lapangan Terintegrasi Portal KKP",
				description: "Pengelolaan jam pakai lapangan dan area fitness kini disiapkan masuk ke dalam satu portal booking internal ASN agar pembagian jadwal antar direktorat lebih adil dan bebas bentrok.",
				highlights: ["Bebas bentrok jadwal antar unit", "Verifikasi cepat berbasis NIP"],
			},
		],
		closingTitle: "Jaga Stamina & Kekompakan Tim Direktoratmu",
		closingDesc: "Lihat ketersediaan jam fasilitas olahraga Gedung Mina Bahari atau ajukan pemakaian lapangan untuk kegiatan unit kerjamu.",
	},

	billiard: {
		slug: "billiard",
		name: "Billiard",
		shortLabel: "Billiard",
		foundedYear: "2020",
		location: "Kompleks Gedung Mina Bahari — Lounge Rekreasi Pegawai",
		image: "/assets/imgs/facilities/billiard.jpg",
		heroSubtitle: "Lini masa ruang rekreasi billiard internal yang hadir sebagai ruang santai dan silaturahmi pegawai ASN KKP.",
		foundingReason: "Hadir dari kebutuhan ruang rekreasi ringan di dalam kompleks kantor agar pegawai dapat melepas penat di jam istirahat atau sore hari sambil membangun komunikasi informal lintas unit kerja.",
		stats: [
			{ value: "2020", label: "Tahun Berdiri" },
			{ value: "Lounge AC", label: "Ruang Rekreasi" },
			{ value: "12.00–20.30", label: "Jam Layanan" },
		],
		milestones: [
			{
				year: "2020",
				phase: "Awal Gagasan & Alasan Berdiri",
				title: "Menciptakan Ruang Relaksasi Pegawai yang Positif",
				description: "Pengelola fasilitas kantor melihat pentingnya ruang istirahat aktif yang menenangkan fokus dan melatih konsentrasi. Billiard dipilih karena mudah dimainkan lintas usia dan tidak membutuhkan persiapan fisik berat.",
				highlights: ["Relaksasi selepas jam kerja", "Olahraga ketangkasan & fokus"],
			},
			{
				year: "2021",
				phase: "Penataan Lounge & Meja Standar",
				title: "Instalasi Meja Billiard & Area Tunggu Nyaman",
				description: "Lounge rekreasi ditata dengan pencahayaan meja merata, karpet peredam langkah, rak stik teratur, serta tempat duduk santai agar pegawai yang menunggu giliran tetap nyaman berbincang.",
				highlights: ["Meja & stik billiard standar", "Tata ruang rapi dan ber-AC"],
			},
			{
				year: "2022",
				phase: "Komunitas Pegawai",
				title: "Terbentuknya Komunitas Billiard Internal KKP",
				description: "Pegawai dari berbagai biro dan direktorat mulai mengadakan latihan persahabatan rutin tiap Jumat sore—memperluas jejaring koordinasi kerja lewat suasana santai.",
				highlights: ["Latihan persahabatan mingguan", "Silaturahmi lintas direktorat"],
			},
			{
				year: "2024",
				phase: "Ajang Persahabatan",
				title: "Ekshibisi Billiard Peringatan Hari Jadi KKP",
				description: "Ruang billiard turut meramaikan rangkaian acara internal kementerian lewat turnamen ekshibisi antar Eselon I yang diikuti perwakilan pegawai secara antusias.",
				highlights: ["Turnamen ekshibisi internal", "Perawatan kain laken & bola berkala"],
			},
			{
				year: "2026",
				phase: "Digitalisasi Antrean & Slot",
				title: "Pemesanan Giliran Bermain Lewat Portal ASN KKP",
				description: "Melalui portal fasilitas MantaWave KKP, pemakaian meja billiard dirancang memakai sistem slot jam transparan berbasis NIP agar seluruh pegawai mendapat kesempatan bermain yang merata.",
				highlights: ["Antrean slot jam transparan", "Khusus internal pegawai ASN KKP"],
			},
		],
		closingTitle: "Atur Giliran Bermain Tanpa Perlu Menunggu Lama",
		closingDesc: "Pantau slot meja yang tersedia atau daftarkan giliran bermain bersama rekan unit kerjamu melalui formulir ASN KKP.",
	},
}

export const FACILITY_TIMELINE_LIST: FacilityTimelineData[] = [
	FACILITY_TIMELINES.mantastudio,
	FACILITY_TIMELINES["gym-olahraga"],
	FACILITY_TIMELINES.billiard,
]
