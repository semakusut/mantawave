'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useMemo, useState } from "react"
import { FACILITY_SPECS_LIST, FacilitySpecsData } from "@/utils/facilitySpecs"
import { HELPDESK_BIRO_UMUM, STUDIO_MUSIK_RULES } from "@/utils/bookings"

interface FacilitySpecsPageProps {
	facility: FacilitySpecsData
}

export default function FacilitySpecsPage({ facility }: FacilitySpecsPageProps) {
	const [activeCategory, setActiveCategory] = useState<string>("ALL")

	const categories = useMemo(() => {
		const unique = Array.from(new Set(facility.equipment.map((e) => e.category)))
		return ["ALL", ...unique]
	}, [facility.equipment])

	const filteredEquipment = useMemo(() => {
		if (activeCategory === "ALL") return facility.equipment
		return facility.equipment.filter((item) => item.category === activeCategory)
	}, [facility.equipment, activeCategory])

	return (
		<Layout headerStyle={1} footerStyle={1}>
			{/* Page Header Biru KKP */}
			<section className="page-header position-relative overflow-hidden">
				<div className="container kkp-page-header-inner position-relative z-1">
					<div className="d-flex align-items-center justify-content-center mb-3">
						<span className="line-gradient" />
						<span className="text-uppercase fw-bold text-primary mx-3 fs-8">
							Spesifikasi &amp; Inventaris Alat &bull; ASN KKP RI
						</span>
						<span className="line-gradient-reverse" />
					</div>
					<h1 className="mb-3 text-uppercase">Fasilitas {facility.name}</h1>
					<p className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.9)", maxWidth: "680px" }}>
						{facility.heroSubtitle}
					</p>
					<div className="d-flex align-items-center justify-content-center flex-wrap mb-4">
						<Link href="/" className="text-secondary">Beranda</Link>
						<span className="mx-2 line-soft bg-secondary" />
						<span className="text-secondary">Fasilitas</span>
						<span className="mx-2 line-soft bg-primary" />
						<span className="text-primary">{facility.name}</span>
					</div>
					{/* Quick Switcher antar 3 Halaman Fasilitas */}
					<div className="d-flex flex-wrap justify-content-center gap-2 pt-1">
						{FACILITY_SPECS_LIST.map((item) => {
							const isActive = item.slug === facility.slug
							return (
								<Link
									key={item.slug}
									href={`/fasilitas/${item.slug}`}
									className="btn btn-sm px-3 py-2 rounded-pill fw-semibold"
									style={
										isActive
											? { backgroundColor: "#ffffff", color: "#003b73", border: "1px solid #ffffff" }
											: { backgroundColor: "rgba(255,255,255,0.12)", color: "#ffffff", border: "1px solid rgba(255,255,255,0.35)" }
									}
								>
									{item.shortLabel}
								</Link>
							)
						})}
					</div>
				</div>
				<div
					className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0"
					style={{ backgroundImage: `url(${facility.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
				/>
			</section>

			{/* 4 Kartu Ringkasan Spesifikasi */}
			<section className="py-5 bg-black-2 border-bottom border-primary border-opacity-10">
				<div className="container">
					<div className="row g-3">
						{facility.overviewSpecs.map((spec, idx) => (
							<div key={idx} className="col-lg-3 col-sm-6">
								<div className="p-4 rounded-4 bg-black-1 border border-primary border-opacity-25 h-100 d-flex align-items-center gap-3 shadow-sm">
									<div
										className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
										style={{ width: "50px", height: "50px", backgroundColor: "#edf5fd", color: "#005bac", fontSize: "1.35rem" }}
									>
										<i className={`bi ${spec.icon}`} />
									</div>
									<div>
										<div className="fs-8 text-secondary text-uppercase fw-semibold">{spec.label}</div>
										<div className="fw-bold" style={{ color: "#0b2545", fontSize: "1rem" }}>{spec.value}</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Tabel Spesifikasi & Daftar Perangkat Interaktif */}
			<section className="section-padding bg-black-1">
				<div className="container">
					<div className="row align-items-end justify-content-between mb-5 g-3">
						<div className="col-lg-7">
							<div className="d-flex align-items-center mb-2">
								<span className="line-gradient" />
								<span className="text-uppercase fw-bold text-primary ms-3 fs-8">
									Daftar Perangkat &amp; Spesifikasi Teknis
								</span>
							</div>
							<h2 className="mb-2">Inventaris {facility.name}</h2>
							<p className="text-secondary mb-0">
								Filter berdasarkan kategori perangkat untuk melihat merek, spesifikasi utama, jumlah unit, dan status kesiapan.
							</p>
						</div>
						<div className="col-lg-5 text-lg-end">
							<div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 bg-black-2 border border-primary border-opacity-25 fs-8">
								<i className="bi bi-geo-alt text-primary" />
								<span className="fw-semibold" style={{ color: "#003b73" }}>{facility.location}</span>
							</div>
						</div>
					</div>

					{/* Filter Kategori */}
					<div className="d-flex flex-wrap gap-2 mb-4">
						{categories.map((cat) => (
							<button
								key={cat}
								type="button"
								onClick={() => setActiveCategory(cat)}
								className={`btn btn-sm px-3 py-2 rounded-pill ${
									activeCategory === cat ? "btn-primary" : "filter-btn"
								}`}
							>
								{cat === "ALL" ? `Semua Perangkat (${facility.equipment.length})` : cat}
							</button>
						))}
					</div>

					{/* Tabel Inventaris KKP */}
					<div className="rounded-4 border border-primary border-opacity-25 overflow-hidden bg-black-1 shadow-sm mb-8">
						<div
							className="px-4 py-3 d-flex flex-wrap justify-content-between align-items-center gap-2"
							style={{ backgroundColor: "#003b73", color: "#ffffff" }}
						>
							<div className="d-flex align-items-center gap-2">
								<i className="bi bi-list-check fs-5" />
								<h5 className="mb-0" style={{ color: "#ffffff" }}>
									Spesifikasi Alat — {facility.name}
								</h5>
							</div>
							<span
								className="badge px-3 py-2 fs-8"
								style={{ backgroundColor: "rgba(255,255,255,0.16)", color: "#ffffff" }}
							>
								Menampilkan {filteredEquipment.length} Item &bull; {facility.hours}
							</span>
						</div>
						<div className="table-responsive">
							<table className="table align-middle mb-0 jadwal-table specs-table">
								<thead>
									<tr>
										<th style={{ width: "175px" }}>Kategori</th>
										<th style={{ width: "260px" }}>Nama Perangkat &amp; Seri</th>
										<th>Spesifikasi Utama</th>
										<th className="text-center" style={{ width: "115px" }}>Jumlah</th>
										<th className="text-end" style={{ width: "155px" }}>Status</th>
									</tr>
								</thead>
								<tbody>
									{filteredEquipment.map((item, idx) => (
										<tr key={idx}>
											<td>
												<span className="specs-cat-pill">
													<i className={`bi ${item.icon} me-2 text-primary`} />
													{item.category}
												</span>
											</td>
											<td>
												<div className="fw-bold" style={{ color: "#0b2545" }}>{item.name}</div>
												<div className="fs-8 fw-semibold" style={{ color: "#005bac" }}>{item.brandOrModel}</div>
											</td>
											<td className="fs-7 text-secondary">{item.specs}</td>
											<td className="text-center text-nowrap">
												<span
													className="badge px-3 py-2 fs-8"
													style={{ backgroundColor: "#edf5fd", color: "#003b73", border: "1px solid #cce0f5" }}
												>
													{item.qty}
												</span>
											</td>
											<td className="text-end text-nowrap">
												<span
													className="badge px-3 py-2 fs-8"
													style={{
														backgroundColor: item.condition === "Standar Turnamen" ? "#005bac" : "#e6f6f4",
														color: item.condition === "Standar Turnamen" ? "#ffffff" : "#0f766e",
														border: item.condition === "Standar Turnamen" ? "none" : "1px solid #99e2d8",
													}}
												>
													{item.condition}
												</span>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>

					{/* Pembagian Zona / Ruang — hanya tampil untuk fasilitas yang punya banyak lapangan/meja */}
					{facility.zones.length > 0 && (
						<div className="mb-8">
							<div className="d-flex align-items-center mb-2">
								<span className="line-gradient" />
								<span className="text-uppercase fw-bold text-primary ms-3 fs-8">Pembagian Area &amp; Kapasitas</span>
							</div>
							<h3 className="mb-4">Ruang &amp; Zona {facility.name}</h3>
							<div className="row g-4">
								{facility.zones.map((zone, idx) => (
									<div key={idx} className={facility.zones.length === 3 ? "col-lg-4 col-md-6" : "col-lg-3 col-md-6"}>
										<div className="p-4 rounded-4 bg-black-2 border border-primary border-opacity-25 h-100 d-flex flex-column">
											<div className="d-flex align-items-center justify-content-between mb-3">
												<span className="badge bg-primary text-dark px-3 py-2 fs-8">{zone.code}</span>
												<span className="fs-8 fw-semibold text-primary">{zone.areaOrCapacity}</span>
											</div>
											<h5 className="mb-2" style={{ fontSize: "1.05rem" }}>{zone.title}</h5>
											<p className="fs-7 text-secondary mb-0">{zone.summary}</p>
										</div>
									</div>
								))}
							</div>
						</div>
					)}

					{/* Tata Tertib Lengkap Khusus Mantastudio (Bab I–IV Biro Umum) */}
					{facility.slug === "mantastudio" && (
						<div className="mb-8 p-4 p-md-5 rounded-4 bg-black-2 border border-primary border-opacity-25">
							<div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
								<div>
									<div className="d-flex align-items-center mb-1">
										<span className="line-gradient" />
										<span className="text-uppercase fw-bold text-primary ms-3 fs-8">
											Ketentuan Resmi Biro Umum KKP RI
										</span>
									</div>
									<h3 className="mb-1">{STUDIO_MUSIK_RULES.title}</h3>
									<p className="fs-7 text-secondary mb-0">{STUDIO_MUSIK_RULES.intro}</p>
								</div>
								<a
									href={HELPDESK_BIRO_UMUM.waHref}
									target="_blank"
									rel="noreferrer"
									className="btn btn-sm btn-primary px-3 py-2"
								>
									<i className="bi bi-whatsapp me-2" />
									{HELPDESK_BIRO_UMUM.label}: {HELPDESK_BIRO_UMUM.phoneDisplay}
								</a>
							</div>

							{/* Bab I */}
							<h5 className="mt-4 mb-2" style={{ fontSize: "1rem" }}>I. Ketentuan Umum &amp; Alur Akses — Jam Operasional &amp; Kapasitas</h5>
							<div className="table-responsive rounded-3 border border-primary border-opacity-25 bg-black-1 mb-2">
								<table className="table table-sm align-middle mb-0 kkp-rules-table">
									<thead>
										<tr>
											<th>Fasilitas</th>
											<th>Hari Operasional</th>
											<th>Sesi 1 (WIB)</th>
											<th>Sesi 2 (WIB)</th>
											<th>Durasi Maksimal</th>
											<th>Kapasitas Maksimal</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td className="fw-semibold">{STUDIO_MUSIK_RULES.schedule.facility}</td>
											<td>{STUDIO_MUSIK_RULES.schedule.days}</td>
											<td>{STUDIO_MUSIK_RULES.schedule.session1}</td>
											<td>{STUDIO_MUSIK_RULES.schedule.session2}</td>
											<td>{STUDIO_MUSIK_RULES.schedule.maxDuration}</td>
											<td>{STUDIO_MUSIK_RULES.schedule.maxCapacity}</td>
										</tr>
									</tbody>
								</table>
							</div>
							<p className="fs-8 text-secondary mb-4">&bull; {STUDIO_MUSIK_RULES.schedule.note}</p>

							{/* Bab II */}
							<h5 className="mb-3" style={{ fontSize: "1rem" }}>II. Tata Tertib Penggunaan Fasilitas</h5>
							<div className="row g-4 mb-4">
								<div className="col-lg-6">
									<div className="fw-semibold fs-7 mb-2" style={{ color: "#b91c1c" }}>
										<i className="bi bi-slash-circle-fill me-1" />
										Hal-Hal yang Dilarang Keras
									</div>
									<div className="table-responsive rounded-3 border border-primary border-opacity-25 bg-black-1">
										<table className="table table-sm align-middle mb-0 kkp-rules-table">
											<thead>
												<tr>
													<th style={{ width: "165px" }}>Aturan Utama</th>
													<th>Keterangan</th>
												</tr>
											</thead>
											<tbody>
												{STUDIO_MUSIK_RULES.prohibitions.map((item, idx) => (
													<tr key={idx}>
														<td className="fw-semibold">{item.rule}</td>
														<td>{item.detail}</td>
													</tr>
												))}
											</tbody>
										</table>
									</div>
								</div>
								<div className="col-lg-6">
									<div className="fw-semibold fs-7 mb-2" style={{ color: "#0f766e" }}>
										<i className="bi bi-check-circle-fill me-1" />
										Kewajiban Pengguna
									</div>
									<div className="table-responsive rounded-3 border border-primary border-opacity-25 bg-black-1 mb-4">
										<table className="table table-sm align-middle mb-0 kkp-rules-table">
											<thead>
												<tr>
													<th style={{ width: "165px" }}>Kewajiban</th>
													<th>Keterangan</th>
												</tr>
											</thead>
											<tbody>
												{STUDIO_MUSIK_RULES.obligations.map((item, idx) => (
													<tr key={idx}>
														<td className="fw-semibold">{item.obligation}</td>
														<td>
															{item.details.map((line, i) => (
																<div key={i}>{line}</div>
															))}
														</td>
													</tr>
												))}
											</tbody>
										</table>
									</div>

									{/* Bab IV */}
									<h5 className="mb-2" style={{ fontSize: "1rem" }}>IV. Tata Cara Pendaftaran</h5>
									<ol className="ps-4 fs-7 text-secondary mb-0">
										{STUDIO_MUSIK_RULES.registrationSteps.map((step, idx) => (
											<li key={idx} className="mb-2">{step}</li>
										))}
									</ol>
								</div>
							</div>

							{/* Bab III */}
							<h5 className="mb-2" style={{ fontSize: "1rem" }}>III. Sanksi &amp; Kewajiban Akhir</h5>
							<ul className="ps-4 fs-7 text-secondary mb-0">
								{STUDIO_MUSIK_RULES.sanctionsAndFinalDuties.map((item, idx) => (
									<li key={idx} className="mb-1">{item}</li>
								))}
							</ul>
						</div>
					)}

					{/* Tata Tertib & CTA */}
					<div className="row g-4 align-items-stretch">
						<div className="col-lg-7">
							<div className="p-4 p-md-5 rounded-4 bg-black-2 border border-primary border-opacity-25 h-100">
								<h5 className="mb-3">
									<i className="bi bi-info-circle-fill text-primary me-2" />
									Ketentuan Pemakaian Fasilitas ASN
								</h5>
								<ul className="ps-4 mb-0 fs-7 text-secondary">
									{facility.usageNotes.map((note, idx) => (
										<li key={idx} className="mb-2">{note}</li>
									))}
								</ul>
							</div>
						</div>
						<div className="col-lg-5">
							<div
								className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between"
								style={{ background: "linear-gradient(135deg, #003b73 0%, #005bac 100%)", color: "#ffffff" }}
							>
								<div>
									<span
										className="badge px-3 py-2 mb-3 fs-8"
										style={{ backgroundColor: "rgba(255,255,255,0.16)", color: "#ffffff" }}
									>
										Gratis Khusus Internal ASN KKP
									</span>
									<h4 className="mb-2" style={{ color: "#ffffff" }}>Siap Menggunakan {facility.name}?</h4>
									<p className="fs-7 mb-4" style={{ color: "rgba(255,255,255,0.88)" }}>
										Cek keterisian jam hari ini atau langsung ajukan pemakaian lewat formulir NIP Pegawai KKP.
									</p>
								</div>
								<div className="d-flex flex-wrap gap-2">
									<Link
										href={`/jadwal?facility=${facility.slug}`}
										className="btn btn-sm px-3 py-2 fw-semibold"
										style={{ backgroundColor: "#ffffff", color: "#003b73" }}
									>
										Lihat Jadwal
									</Link>
									<Link
										href={`/contact?facility=${facility.slug}#booking-asn`}
										className="btn btn-sm px-3 py-2 fw-semibold"
										style={{ backgroundColor: "transparent", color: "#ffffff", border: "1px solid rgba(255,255,255,0.65)" }}
									>
										Booking ASN
									</Link>
									<Link
										href={`/tentang/${facility.slug}`}
										className="btn btn-sm px-3 py-2 fw-semibold"
										style={{ backgroundColor: "rgba(255,255,255,0.14)", color: "#ffffff" }}
									>
										Sejarah
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</Layout>
	)
}
