export interface EquipmentItem {
	category: string
	icon: string
	name: string
	brandOrModel: string
	specs: string
	qty: string
	condition: "Siap Pakai" | "Terkalibrasi" | "Standar Turnamen"
}

export interface FacilityZone {
	code: string
	title: string
	areaOrCapacity: string
	summary: string
}

export interface FacilitySpecsData {
	slug: "mantastudio" | "gym-olahraga" | "billiard"
	name: string
	shortLabel: string
	heroSubtitle: string
	image: string
	location: string
	hours: string
	overviewSpecs: { icon: string; label: string; value: string }[]
	equipment: EquipmentItem[]
	zones: FacilityZone[]
	usageNotes: string[]
}

// Inventaris perangkat & spesifikasi detail 3 fasilitas utama internal ASN KKP RI
export const FACILITY_SPECS: Record<FacilitySpecsData["slug"], FacilitySpecsData> = {
	mantastudio: {
		slug: "mantastudio",
		name: "Mantastudio",
		shortLabel: "Mantastudio",
		heroSubtitle: "Daftar lengkap alat musik, backline panggung, perangkat rekaman, dan spesifikasi ruang akustik Mantastudio KKP.",
		image: "/assets/imgs/facilities/mantastudio.jpg",
		location: "Kompleks Gedung Mina Bahari — Mantastudio",
		hours: "Senin–Jumat • Sesi 1 (16:00–18:00) & Sesi 2 (18:30–20:30 WIB)",
		overviewSpecs: [
			{ icon: "bi-door-open", label: "Ruang Studio", value: "1 Studio Utama (42 m²)" },
			{ icon: "bi-clock", label: "Sesi & Durasi", value: "2 Sesi • Maks. 2 Jam" },
			{ icon: "bi-people", label: "Kapasitas", value: "Maks. 8 Orang / Sesi" },
			{ icon: "bi-shield-check", label: "Akses Pegawai", value: "Gratis Pegawai KKP" },
		],
		equipment: [
			{
				category: "Drum & Perkusi",
				icon: "bi-disc",
				name: "Acoustic Drum Kit Full Set",
				brandOrModel: "Tama Starclassic Maple (5-Piece)",
				specs: "Kick 22\", Snare 14\", Tom 10\" & 12\", Floor 16\", Double Pedal Iron Cobra",
				qty: "1 Set",
				condition: "Terkalibrasi",
			},
			{
				category: "Drum & Perkusi",
				icon: "bi-disc",
				name: "Cymbal Pack Profesional",
				brandOrModel: "Zildjian K-Custom Dark Series",
				specs: "Hi-Hat 14\", Crash 16\" & 18\", Ride 20\", Splash 10\"",
				qty: "1 Set",
				condition: "Siap Pakai",
			},
			{
				category: "Gitar & Bass",
				icon: "bi-music-note-beamed",
				name: "Ampli Gitar Tabung Head-Cabinet",
				brandOrModel: "Marshall JCM800 + Cab 4x12 1960A",
				specs: "100W All-Tube Head, Celestion G12T-75 Speakers, Clean & Overdrive Channel",
				qty: "1 Unit",
				condition: "Terkalibrasi",
			},
			{
				category: "Gitar & Bass",
				icon: "bi-music-note-beamed",
				name: "Ampli Gitar Clean Combo",
				brandOrModel: "Fender Twin Reverb '65 Reissue",
				specs: "85W Tube Combo, 2x12\" Jensen Speakers, Spring Reverb & Vibrato",
				qty: "1 Unit",
				condition: "Terkalibrasi",
			},
			{
				category: "Gitar & Bass",
				icon: "bi-music-note-beamed",
				name: "Ampli Bass Head & Cabinet",
				brandOrModel: "Ampeg SVT-4PRO + 410HLF Cab",
				specs: "1200W Hybrid Bass Rig, 9-Band Graphic EQ, Balanced XLR DI Out",
				qty: "1 Unit",
				condition: "Siap Pakai",
			},
			{
				category: "Gitar & Bass",
				icon: "bi-music-note-beamed",
				name: "Instrumen Cadangan Studio",
				brandOrModel: "Fender Stratocaster, Gibson Les Paul & Jazz Bass",
				specs: "Setelan standar E, senar rutin diganti bulanan, tersedia strap & kabel jack",
				qty: "3 Unit",
				condition: "Siap Pakai",
			},
			{
				category: "Keyboard & Synth",
				icon: "bi-piano",
				name: "Stage Piano & Workstation",
				brandOrModel: "Roland RD-2000",
				specs: "88-Key Weighted Hammer Action, Pedal Sustain & Stand Dual-Tier",
				qty: "1 Unit",
				condition: "Siap Pakai",
			},
			{
				category: "Vokal & Audio",
				icon: "bi-mic",
				name: "Mikrofon Vokal & Rekaman",
				brandOrModel: "Neumann U87 Ai, Shure SM7B & 3× Shure SM58",
				specs: "Vokal latihan, podcast internal humas, serta miking kabinet gitar dan drum",
				qty: "5 Unit",
				condition: "Terkalibrasi",
			},
			{
				category: "Vokal & Audio",
				icon: "bi-sliders",
				name: "Digital Mixer & Audio Interface",
				brandOrModel: "Allen & Heath SQ-6 + Universal Audio Apollo x16",
				specs: "32-Channel Multitrack Recording, Preamp Analog, Monitor Speaker Yamaha HS8",
				qty: "1 Sistem",
				condition: "Terkalibrasi",
			},
			{
				category: "Ruangan & Visual",
				icon: "bi-camera-video",
				name: "Tata Cahaya & Rig Dokumentasi",
				brandOrModel: "LED Par RGBW + Tripod Multi-Cam 4K",
				specs: "Pencahayaan rapi untuk rekaman dokumentasi latihan & acara HUT KKP",
				qty: "1 Paket",
				condition: "Siap Pakai",
			},
		],
		// Mantastudio hanya satu ruang studio tunggal tanpa pembagian area/zona
		zones: [],
		usageNotes: [
			"Wajib registrasi melalui web, dikonfirmasi Helpdesk Biro Umum (+62 852-2095-3637), dan daftar ulang 15 menit sebelum sesi dengan Kartu Tanda Pengenal Pegawai KKP.",
			"Dilarang keras merokok, memakai alas kaki di dalam studio, masuk ruang operator, serta membawa makanan/minuman selain dalam tumbler.",
			"Wajib menutup rapat pintu studio, menjaga kebersihan, dan bertanggung jawab penuh atas perawatan/kerusakan alat musik.",
		],
	},

	"gym-olahraga": {
		slug: "gym-olahraga",
		name: "Gym & Lapangan Olahraga",
		shortLabel: "Gym & Lapangan Olahraga",
		heroSubtitle: "Spesifikasi peralatan fitness, mesin kardio, lapangan olahraga indoor, dan sarana penunjang kebugaran ASN KKP.",
		image: "/assets/imgs/facilities/gym-olahraga.jpg",
		location: "Kompleks Gedung Mina Bahari — Sport Hall & Fitness Center",
		hours: "Senin–Jumat, 06.30 – 20.00 WIB",
		overviewSpecs: [
			{ icon: "bi-heart-pulse", label: "Zona Kardio", value: "8 Mesin Modern" },
			{ icon: "bi-trophy", label: "Lapangan Indoor", value: "3 Cabang Olahraga" },
			{ icon: "bi-people", label: "Kapasitas Total", value: "Maks. 30 Pegawai" },
			{ icon: "bi-droplet", label: "Penunjang", value: "Loker & Ruang Bilas" },
		],
		equipment: [
			{
				category: "Kardio",
				icon: "bi-heart-pulse",
				name: "Commercial Treadmill",
				brandOrModel: "Life Fitness Integrity Series",
				specs: "Kecepatan 0,8–20 km/jam, Incline 0–15%, Sensor Detak Jantung & Shock Absorber",
				qty: "4 Unit",
				condition: "Terkalibrasi",
			},
			{
				category: "Kardio",
				icon: "bi-heart-pulse",
				name: "Sepeda Statis & Elliptical Cross Trainer",
				brandOrModel: "Technogym Excite Bike & Synchro",
				specs: "25 Level Resistansi Magnetik, Layar Kalori/RPM, Low-Impact untuk Sendi",
				qty: "4 Unit",
				condition: "Siap Pakai",
			},
			{
				category: "Beban & Strength",
				icon: "bi-lightning-charge",
				name: "Power Rack & Smith Machine",
				brandOrModel: "Rogue / Commercial Steel Frame",
				specs: "Barbell Olimpiade 20 kg, Safety Spotter Arms, Beban Plate Karet 2,5–20 kg",
				qty: "2 Unit",
				condition: "Siap Pakai",
			},
			{
				category: "Beban & Strength",
				icon: "bi-lightning-charge",
				name: "Set Dumbbell Karet Hex & Bench",
				brandOrModel: "Urethane Dumbbell Rack + Adjustable Bench",
				specs: "Rentang beban lengkap 2 kg hingga 30 kg berpasangan + 3 bangku incline/flat",
				qty: "1 Rak Penuh",
				condition: "Siap Pakai",
			},
			{
				category: "Beban & Strength",
				icon: "bi-lightning-charge",
				name: "Multi-Station Cable Crossover & Lat Pulldown",
				brandOrModel: "Dual Pulley Functional Trainer",
				specs: "Beban stack 2 × 90 kg, kabel baja berlapis nilon, variasi grip punggung & lengan",
				qty: "2 Unit",
				condition: "Terkalibrasi",
			},
			{
				category: "Lapangan Indoor",
				icon: "bi-trophy",
				name: "Lapangan Bulu Tangkis Indoor",
				brandOrModel: "Karpet Vinyl Standar BWF + Net Tiang Portable",
				specs: "Ukuran standar 13,4 × 6,1 m, pencahayaan LED anti-silau 500 lux",
				qty: "2 Lapangan",
				condition: "Standar Turnamen",
			},
			{
				category: "Lapangan Indoor",
				icon: "bi-trophy",
				name: "Lapangan Futsal & Basket Half-Court",
				brandOrModel: "Lantai Kayu Parket Olahraga Shock-Absorb",
				specs: "Gawang futsal standar, ring basket hidrolik, papan skor digital portabel",
				qty: "1 Arena",
				condition: "Standar Turnamen",
			},
			{
				category: "Penunjang",
				icon: "bi-droplet",
				name: "Ruang Ganti, Loker & Area Stretching",
				brandOrModel: "Matras Yoga, Kettlebell & Dispenser Air Minum",
				specs: "24 loker kunci pribadi, kamar bilas pria/wanita terpisah, serta matras peregangan",
				qty: "1 Zona",
				condition: "Siap Pakai",
			},
		],
		zones: [
			{
				code: "Zona 01",
				title: "Cardio & Endurance Zone",
				areaOrCapacity: "60 m² • Maks. 10 Pegawai",
				summary: "Deretan treadmill, sepeda statis, dan elliptical menghadap kaca terang dengan pendingin udara teratur.",
			},
			{
				code: "Zona 02",
				title: "Strength & Functional Area",
				areaOrCapacity: "75 m² • Maks. 10 Pegawai",
				summary: "Lantai karet anti-bentur lengkap dengan rak dumbbell, power rack, cable machine, dan area core.",
			},
			{
				code: "Zona 03",
				title: "Indoor Multi-Sport Court",
				areaOrCapacity: "320 m² • Maks. 20 Pegawai",
				summary: "Lapangan multifungsi untuk bulu tangkis, futsal, basket, dan senam kebugaran rutin antar unit.",
			},
			{
				code: "Zona 04",
				title: "Locker & Shower Lounge",
				areaOrCapacity: "45 m² • Pria & Wanita",
				summary: "Ruang ganti bersih, loker barang pegawai, shower air hangat/dingin, dan dispenser isi ulang botol.",
			},
		],
		usageNotes: [
			"Wajib mengenakan sepatu olahraga bersih (non-marking sole untuk lapangan indoor) dan membawa handuk pribadi.",
			"Kembalikan dumbbell, plate beban, dan raket/bola pinjaman ke rak semula setelah selesai latihan.",
			"Pemakaian lapangan berkelompok antar direktorat wajib didaftarkan terlebih dahulu lewat menu Booking ASN.",
		],
	},

	billiard: {
		slug: "billiard",
		name: "Billiard",
		shortLabel: "Billiard",
		heroSubtitle: "Spesifikasi meja billiard ukuran turnamen, kelengkapan stik dan bola, serta kenyamanan ruang lounge rekreasi pegawai KKP.",
		image: "/assets/imgs/facilities/billiard.jpg",
		location: "Kompleks Gedung Mina Bahari — Lounge Rekreasi Pegawai",
		hours: "Senin–Jumat, 12.00 – 20.30 WIB",
		overviewSpecs: [
			{ icon: "bi-grid-3x3-gap", label: "Meja Billiard", value: "3 Meja 9-Feet Pro" },
			{ icon: "bi-bullseye", label: "Standar Bola", value: "Aramith Pro-Cup 57,2 mm" },
			{ icon: "bi-snow", label: "Ruang Lounge", value: "Full AC • Bebas Asap" },
			{ icon: "bi-people", label: "Kapasitas", value: "Maks. 12 Pegawai" },
		],
		equipment: [
			{
				category: "Meja & Laken",
				icon: "bi-grid-3x3-gap",
				name: "Meja Billiard Tournament Size",
				brandOrModel: "9-Feet Slate Table (Batu Tulis 3 Bagian)",
				specs: "Dimensi 284 × 157 cm, permukaan slate rata presisi 25 mm, cushion karet responsif",
				qty: "3 Meja",
				condition: "Standar Turnamen",
			},
			{
				category: "Meja & Laken",
				icon: "bi-grid-3x3-gap",
				name: "Kain Laken Worsted Speed Cloth",
				brandOrModel: "Simonis / Andy Worsted Cloth",
				specs: "Serat wol halus cepat dan konsisten, disikat rutin & diganti berkala tiap 6 bulan",
				qty: "3 Set",
				condition: "Terkalibrasi",
			},
			{
				category: "Stik & Bola",
				icon: "bi-bullseye",
				name: "Set Bola Billiard Resin Fenolik",
				brandOrModel: "Aramith Pro-Cup 8-Ball & 9-Ball Set",
				specs: "Diameter standar 57,2 mm (2¼ inci), bobot seimbang, tahan gores dan pantulan presisi",
				qty: "4 Set",
				condition: "Standar Turnamen",
			},
			{
				category: "Stik & Bola",
				icon: "bi-bullseye",
				name: "Stik Main (Play Cue) & Break Cue",
				brandOrModel: "Canadian Hard Maple 19 oz (Tip 12,5 mm)",
				specs: "Lurus terkalibrasi, grip linen anti-slip, tersedia pula stik bridge (rest) untuk bola jauh",
				qty: "12 Stik",
				condition: "Siap Pakai",
			},
			{
				category: "Aksesori & Ruang",
				icon: "bi-lamp",
				name: "Lampu Gantung LED Shadow-Free",
				brandOrModel: "Linear Billiard Panel 4000K Neutral White",
				specs: "Pencahayaan merata di seluruh bidang meja tanpa bayangan bola dan tidak menyilaukan mata",
				qty: "3 Unit",
				condition: "Terkalibrasi",
			},
			{
				category: "Aksesori & Ruang",
				icon: "bi-lamp",
				name: "Aksesori Permainan & Papan Skor",
				brandOrModel: "Triangle & Diamond Rack, Chalk Biru, Sikat Meja",
				specs: "Kapur chalk Master, rak 8-ball & 9-ball, papan skor dinding, dan sarung tangan cadangan",
				qty: "3 Paket",
				condition: "Siap Pakai",
			},
			{
				category: "Aksesori & Ruang",
				icon: "bi-cup-hot",
				name: "Area Tunggu & Sofa Lounge Pegawai",
				brandOrModel: "Sofa Minimalis + Meja Samping Khusus Minuman",
				specs: "Area duduk terpisah dari meja billiard agar minuman tidak tumpah ke laken",
				qty: "1 Area",
				condition: "Siap Pakai",
			},
		],
		zones: [
			{
				code: "Meja 01",
				title: "Meja Utama — 9-Ball & 8-Ball",
				areaOrCapacity: "Maks. 4 Pegawai / Sesi",
				summary: "Meja turnamen 9-feet dekat area papan skor, ideal untuk latihan serius maupun tanding persahabatan.",
			},
			{
				code: "Meja 02",
				title: "Meja Tengah — Rekreasi Lintas Unit",
				areaOrCapacity: "Maks. 4 Pegawai / Sesi",
				summary: "Ruang ayun stik lega di keempat sisi dengan lampu panel netral anti-silau.",
			},
			{
				code: "Meja 03",
				title: "Meja Santai — Latihan Pemula",
				areaOrCapacity: "Maks. 4 Pegawai / Sesi",
				summary: "Dilengkapi stik bridge dan panduan dasar permainan bagi pegawai yang baru belajar billiard.",
			},
		],
		usageNotes: [
			"Dilarang meletakkan gelas, botol minuman, atau duduk di pinggiran kayu dan kain laken meja billiard.",
			"Gunakan kapur chalk di luar bidang meja agar serbuk tidak mengotori laken.",
			"Durasi bermain dibatasi per slot jadwal (maks. 2 jam) agar pegawai unit lain kebagian giliran.",
		],
	},
}

export const FACILITY_SPECS_LIST: FacilitySpecsData[] = [
	FACILITY_SPECS.mantastudio,
	FACILITY_SPECS["gym-olahraga"],
	FACILITY_SPECS.billiard,
]
