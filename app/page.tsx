'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useEffect, useState } from "react"

interface FacilityCard {
	id: string
	number: string
	category: string
	title: string
	shortDesc: string
	fullDesc: string
	image: string
	location: string
	hours: string
	highlights: string[]
	primaryHref: string
	primaryLabel: string
	secondaryHref: string
	secondaryLabel: string
}

// 4 fasilitas utama internal ASN Kementerian Kelautan dan Perikanan RI
const kkpFacilities: FacilityCard[] = [
	{
		id: "mantastudio",
		number: "01",
		category: "Studio Musik",
		title: "Mantastudio",
		shortDesc: "Studio band, latihan akustik, dan rekaman internal khusus pegawai ASN KKP.",
		fullDesc: "Ruang latihan band dan rekaman multitrack berakustik presisi dengan backline lengkap (drum kit, ampli gitar/bass, keyboard, dan mikrofon vokal) untuk latihan rutin, kolaborasi lintas direktorat, serta persiapan acara resmi KKP.",
		image: "/assets/imgs/facilities/mantastudio.jpg",
		location: "Gedung Mina Bahari — Mantastudio",
		hours: "Senin–Jumat • Sesi 1 (16:00–18:00) & Sesi 2 (18:30–20:30 WIB)",
		highlights: [
			"1 Studio Musik Akustik Utama (Durasi maks. 2 jam • Kapasitas maks. 8 orang)",
			"Backline lengkap, perangkat rekaman multitrack, & operator audio standby",
			"Gratis khusus Pegawai KKP • Registrasi web & konfirmasi Helpdesk Biro Umum",
		],
		primaryHref: "/jadwal",
		primaryLabel: "Lihat Jadwal Studio",
		secondaryHref: "/contact",
		secondaryLabel: "Booking ASN",
	},
	{
		id: "gym-olahraga",
		number: "02",
		category: "Kebugaran",
		title: "Gym & Lapangan Olahraga",
		shortDesc: "Area fitness, kardio, serta lapangan olahraga indoor untuk kebugaran pegawai KKP.",
		fullDesc: "Fasilitas kebugaran terpadu di lingkungan Kompleks Gedung Mina Bahari meliputi ruang fitness/kardio dan lapangan olahraga indoor untuk mendukung gaya hidup sehat, latihan rutin, dan turnamen antar unit Eselon I.",
		image: "/assets/imgs/facilities/gym-olahraga.jpg",
		location: "Gedung Mina Bahari — Sport Hall",
		hours: "Senin–Jumat, 06.30 – 20.00 WIB",
		highlights: [
			"Peralatan latihan beban, kardio, dan ruang ganti pegawai",
			"Lapangan olahraga indoor (bulu tangkis, futsal, basket)",
			"Pemesanan slot pemakaian lapangan khusus internal ASN",
		],
		primaryHref: "/jadwal?facility=gym-olahraga",
		primaryLabel: "Cek Jadwal Pemakaian",
		secondaryHref: "/contact?facility=gym-olahraga",
		secondaryLabel: "Ajukan Booking ASN",
	},
	{
		id: "billiard",
		number: "03",
		category: "Rekreasi",
		title: "Billiard",
		shortDesc: "Ruang rekreasi meja billiard yang nyaman untuk relaksasi pegawai selepas jam kerja.",
		fullDesc: "Area lounge rekreasi billiard internal KKP yang dirancang sebagai ruang santai untuk melepas penat selepas jam kerja sekaligus mempererat silaturahmi antar pegawai lintas direktorat dan badan.",
		image: "/assets/imgs/facilities/billiard.jpg",
		location: "Gedung Mina Bahari — Lounge Rekreasi",
		hours: "Senin–Jumat, 12.00 – 20.30 WIB",
		highlights: [
			"Meja billiard terawat lengkap dengan stik & bola standar",
			"Area tunggu nyaman dan ber-AC di dalam kompleks kantor",
			"Pendaftaran giliran bermain cukup dengan NIP pegawai",
		],
		primaryHref: "/jadwal?facility=billiard",
		primaryLabel: "Cek Slot Tersedia",
		secondaryHref: "/contact?facility=billiard",
		secondaryLabel: "Booking Slot ASN",
	},
	{
		id: "klinik-kkp",
		number: "04",
		category: "Kesehatan",
		title: "Klinik KKP",
		shortDesc: "Layanan pemeriksaan kesehatan, konsultasi dokter, dan poliklinik internal ASN KKP.",
		fullDesc: "Poliklinik kesehatan internal Kementerian Kelautan dan Perikanan yang melayani pemeriksaan kesehatan umum, konsultasi dokter, pengecekan tekanan darah, serta layanan medis dasar bagi seluruh pegawai ASN di Gedung Mina Bahari.",
		image: "/assets/imgs/facilities/klinik-kkp.jpg",
		location: "Gedung Mina Bahari — Poliklinik KKP",
		hours: "Senin–Jumat, 08.00 – 16.00 WIB",
		highlights: [
			"Pemeriksaan kesehatan umum & konsultasi dokter pegawai",
			"Layanan obat dasar, pengecekan berkala, dan pertolongan pertama",
			"Akses layanan cepat dengan identitas NIP pegawai KKP",
		],
		primaryHref: "/contact",
		primaryLabel: "Daftar Kunjungan ASN",
		secondaryHref: "/tentang/mantastudio",
		secondaryLabel: "Tentang Fasilitas KKP",
	},
]

export default function Home() {
	const [activeFacility, setActiveFacility] = useState<FacilityCard | null>(null)

	useEffect(() => {
		if (!activeFacility) return
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setActiveFacility(null)
		}
		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [activeFacility])

	return (
		<Layout headerStyle={1} footerStyle={1} fullViewport>
			<section className="kkp-home-section">
				<div className="container h-100 d-flex flex-column" style={{ minHeight: 0 }}>
					{/* Judul beranda rata tengah */}
					<div className="text-center mb-3 flex-shrink-0">
						<div className="d-flex align-items-center justify-content-center mb-1">
							<span className="line-gradient" />
							<span className="text-uppercase fw-bold text-primary mx-3 fs-8">
								Fasilitas Internal ASN &mdash; Kementerian Kelautan dan Perikanan RI
							</span>
							<span className="line-gradient-reverse" />
						</div>
						<h2 className="mb-0" style={{ fontSize: "clamp(1.55rem, 2.4vw, 2.25rem)", lineHeight: 1.15 }}>
							Portal Fasilitas <span className="text-primary">Gedung Mina Bahari</span>
						</h2>
					</div>

					{/* 4 Kartu Fasilitas Fit 1 Layar Desktop */}
					<div className="kkp-facility-grid">
						{kkpFacilities.map((item) => (
							<button
								key={item.id}
								type="button"
								className="kkp-facility-card"
								onClick={() => setActiveFacility(item)}
								aria-label={`Lihat detail ${item.title}`}
							>
								<div className="kkp-facility-media">
									<img src={item.image} alt={item.title} />
									<div className="kkp-facility-media-scrim" />
									<span className="kkp-facility-badge">
										{item.number} &bull; {item.category}
									</span>
								</div>
								<div className="kkp-facility-body">
									<h3 className="kkp-facility-title">{item.title}</h3>
									<p className="kkp-facility-desc">{item.shortDesc}</p>
									<div className="kkp-facility-foot">
										<span>{item.hours.split(",")[0]}</span>
										<span>
											Detail <i className="bi bi-arrow-up-right ms-1" />
										</span>
									</div>
								</div>
							</button>
						))}
					</div>
				</div>
			</section>

			{/* Modal Detail Fasilitas */}
			{activeFacility && (
				<div
					className="kkp-modal-backdrop"
					role="dialog"
					aria-modal="true"
					aria-labelledby="facility-modal-title"
					onClick={() => setActiveFacility(null)}
				>
					<div className="kkp-modal-dialog" onClick={(e) => e.stopPropagation()}>
						<div className="kkp-modal-hero">
							<img src={activeFacility.image} alt={activeFacility.title} />
							<span className="kkp-facility-badge">
								{activeFacility.number} &bull; {activeFacility.category}
							</span>
							<button
								type="button"
								className="kkp-modal-close"
								aria-label="Tutup modal"
								onClick={() => setActiveFacility(null)}
							>
								<i className="bi bi-x-lg" />
							</button>
						</div>
						<div className="p-4 p-md-5">
							<h3 id="facility-modal-title" className="mb-2">{activeFacility.title}</h3>
							<p className="text-secondary fs-7 mb-3">{activeFacility.fullDesc}</p>
							<div className="row g-2 mb-3 fs-8">
								<div className="col-sm-6">
									<div className="p-2 px-3 rounded-2 bg-black-2">
										<strong className="text-primary d-block">Lokasi</strong>
										<span>{activeFacility.location}</span>
									</div>
								</div>
								<div className="col-sm-6">
									<div className="p-2 px-3 rounded-2 bg-black-2">
										<strong className="text-primary d-block">Jam Layanan</strong>
										<span>{activeFacility.hours}</span>
									</div>
								</div>
							</div>
							<ul className="ps-4 mb-4 fs-7 text-secondary">
								{activeFacility.highlights.map((h, i) => (
									<li key={i} className="mb-1">{h}</li>
								))}
							</ul>
							<div className="d-flex flex-wrap gap-2">
								<Link
									href={activeFacility.primaryHref}
									className="btn btn-primary btn-sm px-4 py-2"
									onClick={() => setActiveFacility(null)}
								>
									{activeFacility.primaryLabel}
								</Link>
								<Link
									href={activeFacility.secondaryHref}
									className="btn btn-outline-primary btn-sm px-4 py-2"
									onClick={() => setActiveFacility(null)}
								>
									{activeFacility.secondaryLabel}
								</Link>
							</div>
						</div>
					</div>
				</div>
			)}
		</Layout>
	)
}
