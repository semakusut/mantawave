'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import {
	PublicScheduleEntry,
	FACILITY_BOOKING_CONFIGS,
	FACILITY_BOOKING_LIST,
	FacilitySlug,
	addDays,
	formatFullDateId,
	formatMonthTitle,
	formatWeekRangeLabel,
	getMonthCalendarCells,
	getRoomShortLabel,
	getUnitShortLabel,
	getWeekDays,
	toIsoDate,
} from "@/utils/bookings"

const WEEKDAY_HEADERS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]

export default function JadwalPage() {
	const todayIso = useMemo(() => toIsoDate(new Date()), [])
	const [activeFacility, setActiveFacility] = useState<FacilitySlug>("mantastudio")
	const [viewMode, setViewMode] = useState<"week" | "month">("week")
	const [anchorDate, setAnchorDate] = useState<Date>(() => new Date())
	const [selectedRoom, setSelectedRoom] = useState<string>("ALL")
	const [bookings, setBookings] = useState<PublicScheduleEntry[]>([])
	const [selectedBooking, setSelectedBooking] = useState<PublicScheduleEntry | null>(null)
	const [refInput, setRefInput] = useState("")
	const [refLoading, setRefLoading] = useState(false)
	const [refError, setRefError] = useState("")
	const [refResult, setRefResult] = useState<{
		refCode: string
		facility: FacilitySlug
		date: string
		timeSlot: string
		room: string
		sessionType: string
		status: "Disetujui" | "Menunggu Verifikasi" | "Ditolak"
		rejectionReason: string | null
	} | null>(null)

	const handleCheckRef = async (e: React.FormEvent) => {
		e.preventDefault()
		const clean = refInput.trim().toUpperCase()
		if (!clean || refLoading) return
		setRefLoading(true)
		setRefError("")
		setRefResult(null)
		try {
			const res = await fetch(`/api/bookings/status?ref=${encodeURIComponent(clean)}`, { cache: "no-store" })
			const json = await res.json().catch(() => ({}))
			if (!res.ok) {
				setRefError(json.error || "Nomor referensi tidak ditemukan.")
				return
			}
			setRefResult(json)
		} catch {
			setRefError("Gagal menghubungi server.")
		} finally {
			setRefLoading(false)
		}
	}

	useEffect(() => {
		fetch("/api/schedule", { cache: "no-store" })
			.then((r) => (r.ok ? r.json() : { schedule: [] }))
			.then((j) => setBookings(j.schedule ?? []))
			.catch(() => setBookings([]))
		const params = new URLSearchParams(window.location.search)
		const qFac = params.get("facility") as FacilitySlug | null
		if (qFac && FACILITY_BOOKING_CONFIGS[qFac]) {
			setActiveFacility(qFac)
		}
	}, [])

	useEffect(() => {
		const mq = window.matchMedia("(max-width: 767.98px)")
		const syncMode = () => {
			if (mq.matches) setViewMode("week")
		}
		syncMode()
		mq.addEventListener("change", syncMode)
		return () => mq.removeEventListener("change", syncMode)
	}, [])

	useEffect(() => {
		if (!selectedBooking) return
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setSelectedBooking(null)
		}
		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [selectedBooking])

	const facilityConfig = FACILITY_BOOKING_CONFIGS[activeFacility]

	const handleFacilityChange = (slug: FacilitySlug) => {
		setActiveFacility(slug)
		setSelectedRoom("ALL")
	}

	const filteredBookings = useMemo(() => {
		return bookings
			.filter((b) => b.facility === activeFacility && (selectedRoom === "ALL" || b.room === selectedRoom))
			.sort((a, b) => a.timeSlot.localeCompare(b.timeSlot))
	}, [bookings, activeFacility, selectedRoom])

	const bookingsByDate = useMemo(() => {
		const map: Record<string, PublicScheduleEntry[]> = {}
		for (const item of filteredBookings) {
			if (!map[item.date]) map[item.date] = []
			map[item.date].push(item)
		}
		return map
	}, [filteredBookings])

	const weekDays = useMemo(() => getWeekDays(anchorDate), [anchorDate])
	const monthCells = useMemo(
		() => getMonthCalendarCells(anchorDate.getFullYear(), anchorDate.getMonth()),
		[anchorDate]
	)

	const visibleBookingCount = useMemo(() => {
		const visibleDates = new Set(
			viewMode === "week"
				? weekDays.map((d) => d.iso)
				: monthCells.filter((c) => c.inCurrentMonth).map((c) => c.iso)
		)
		return filteredBookings.filter((b) => visibleDates.has(b.date)).length
	}, [viewMode, weekDays, monthCells, filteredBookings])

	const handlePrev = () => {
		if (viewMode === "week") {
			setAnchorDate((d) => addDays(d, -7))
		} else {
			setAnchorDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
		}
	}

	const handleNext = () => {
		if (viewMode === "week") {
			setAnchorDate((d) => addDays(d, 7))
		} else {
			setAnchorDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
		}
	}

	const handleToday = () => setAnchorDate(new Date())

	const periodTitle =
		viewMode === "week"
			? formatWeekRangeLabel(anchorDate)
			: formatMonthTitle(anchorDate.getFullYear(), anchorDate.getMonth())

	return (
		<Layout headerStyle={1} footerStyle={1}>
			{/* Page Header Biru KKP + 3 Tab Fasilitas */}
			<section className="page-header position-relative overflow-hidden kkp-jadwal-header">
				<div className="container kkp-page-header-inner position-relative z-1">
					<div className="d-flex align-items-center justify-content-center mb-3">
						<span className="line-gradient" />
						<span className="text-uppercase fw-bold text-primary mx-3 fs-8">
							Kalender Pemakaian Internal ASN KKP RI
						</span>
						<span className="line-gradient-reverse" />
					</div>
					<h1 className="mb-3 text-uppercase">Jadwal {facilityConfig.name}</h1>
					<p className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.9)", maxWidth: "660px" }}>
						Pantau slot yang sudah dibooking dalam tampilan Mingguan atau Kalender 1 Bulan. Klik nama pemesan pada jadwal untuk melihat detail ASN &amp; direktorat.
					</p>
					<div className="d-flex align-items-center justify-content-center flex-wrap mb-4">
						<Link href="/" className="text-secondary">Beranda</Link>
						<span className="mx-2 line-soft bg-secondary" />
						<span className="text-secondary">Jadwal</span>
						<span className="mx-2 line-soft bg-primary" />
						<span className="text-primary">{facilityConfig.name}</span>
					</div>
					{/* 3 Tab Fasilitas seperti halaman Tentang & Fasilitas */}
					<div className="d-flex flex-wrap justify-content-center gap-2 pt-1" role="tablist" aria-label="Pilih Fasilitas">
						{FACILITY_BOOKING_LIST.map((item) => {
							const isActive = item.slug === activeFacility
							return (
								<button
									key={item.slug}
									type="button"
									role="tab"
									aria-selected={isActive}
									onClick={() => handleFacilityChange(item.slug)}
									className="btn btn-sm px-3 py-2 rounded-pill fw-semibold"
									style={
										isActive
											? { backgroundColor: "#ffffff", color: "#003b73", border: "1px solid #ffffff" }
											: { backgroundColor: "rgba(255,255,255,0.12)", color: "#ffffff", border: "1px solid rgba(255,255,255,0.35)" }
									}
								>
									{item.shortLabel}
								</button>
							)
						})}
					</div>
				</div>
				<div
					className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0"
					style={{ backgroundImage: `url(${facilityConfig.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
				/>
			</section>

			{/* Schedule Board */}
			<section className="section-padding bg-black-1 kkp-jadwal-section">
				<div className="container">
					{/* Toolbar: Mode Week/Month + Navigasi Tanggal + Filter Ruang */}
					<div className="p-3 p-md-4 rounded-4 bg-black-2 border border-primary border-opacity-25 mb-3 mb-md-5 kkp-jadwal-toolbar">
						<div className="row g-2 g-md-3 align-items-center justify-content-between">
							{/* Switch Mode Mingguan / Kalender 1 Bulan (di mobile hanya tampilan Mingguan) */}
							<div className="col-lg-4 d-none d-md-block">
								<div className="kkp-jadwal-mode-group" role="group" aria-label="Mode tampilan jadwal">
									<button
										type="button"
										onClick={() => setViewMode("week")}
										className={`btn btn-sm px-3 py-2 ${viewMode === "week" ? "btn-primary" : "filter-btn"}`}
									>
										<i className="bi bi-calendar-week me-1" />
										Mingguan
									</button>
									<button
										type="button"
										onClick={() => setViewMode("month")}
										className={`btn btn-sm px-3 py-2 ${viewMode === "month" ? "btn-primary" : "filter-btn"}`}
									>
										<i className="bi bi-calendar3 me-1" />
										Kalender 1 Bulan
									</button>
								</div>
							</div>

							{/* Navigasi Periode — responsif penuh tanpa tombol offside di HP */}
							<div className="col-lg-4">
								<div className="kkp-jadwal-period-nav">
									<button
										type="button"
										onClick={handlePrev}
										className="btn btn-sm filter-btn px-3 py-2 flex-shrink-0"
										aria-label="Periode sebelumnya"
									>
										<i className="bi bi-chevron-left" />
									</button>
									<div className="kkp-jadwal-period-title">
										{periodTitle}
									</div>
									<button
										type="button"
										onClick={handleNext}
										className="btn btn-sm filter-btn px-3 py-2 flex-shrink-0"
										aria-label="Periode berikutnya"
									>
										<i className="bi bi-chevron-right" />
									</button>
									<button
										type="button"
										onClick={handleToday}
										className="btn btn-sm btn-outline-primary px-3 py-2 kkp-jadwal-today-btn"
									>
										Hari Ini
									</button>
								</div>
							</div>

							{/* Info & Reset */}
							<div className="col-lg-4 d-flex flex-wrap align-items-center justify-content-between justify-content-lg-end gap-2">
								<span className="badge px-3 py-2 fs-8" style={{ backgroundColor: "#005bac", color: "#ffffff" }}>
									{visibleBookingCount} Booking di Periode Ini
								</span>
							</div>
						</div>

						{/* Filter Sub-Ruang / Lapangan / Meja (hanya tampil jika fasilitas punya lebih dari 1 area/meja) */}
						{facilityConfig.rooms.length > 1 && (
							<div className="d-flex flex-wrap align-items-center gap-2 mt-3 pt-3 border-top border-primary border-opacity-10">
								<span className="fs-8 fw-bold text-uppercase text-primary me-1">Filter Area:</span>
								<button
									type="button"
									onClick={() => setSelectedRoom("ALL")}
									className={`btn btn-sm px-3 py-1 rounded-pill ${selectedRoom === "ALL" ? "btn-primary" : "filter-btn"}`}
								>
									Semua Area
								</button>
								{facilityConfig.rooms.map((r) => (
									<button
										key={r.id}
										type="button"
										onClick={() => setSelectedRoom(r.name)}
										className={`btn btn-sm px-3 py-1 rounded-pill ${selectedRoom === r.name ? "btn-primary" : "filter-btn"}`}
									>
										{r.short}
									</button>
								))}
							</div>
						)}
					</div>

					{/* MODE MINGGUAN (WEEK VIEW) */}
					{viewMode === "week" ? (
						<div className="kkp-week-grid">
							{weekDays.map((day) => {
								const items = bookingsByDate[day.iso] || []
								const isToday = day.iso === todayIso
								const bookHref = `/contact?facility=${activeFacility}&date=${day.iso}#booking-asn`

								return (
									<div key={day.iso} className={`kkp-week-col ${isToday ? "is-today" : ""}`}>
										<div className="kkp-week-col-head">
											<div>
												<div className="fs-8 fw-bold text-uppercase" style={{ color: isToday ? "#ffffff" : "#005bac" }}>
													{day.dayFull}
												</div>
												<div className="fw-bold" style={{ fontSize: "1.05rem", color: isToday ? "#ffffff" : "#0b2545" }}>
													{day.dayNum} {day.monthShort}
												</div>
											</div>
											{isToday && (
												<span className="badge px-2 py-1" style={{ backgroundColor: "rgba(255,255,255,0.2)", color: "#ffffff", fontSize: "0.68rem" }}>
													Hari Ini
												</span>
											)}
										</div>

										<div className="kkp-week-col-body">
											{items.length === 0 ? (
												<div className="kkp-empty-slot">
													<i className="bi bi-check-circle text-success d-block mb-1" />
													Semua jam tersedia
												</div>
											) : (
												items.map((bk) => {
													const isRecording = bk.facility === "mantastudio" && bk.sessionType === "Live Recording"
													const chipBadge = bk.facility === "mantastudio"
														? (bk.sessionType || "Latihan")
														: getRoomShortLabel(bk.facility, bk.room)
													return (
														<button
															key={bk.id}
															type="button"
															className={`kkp-booking-chip ${isRecording ? "is-recording" : ""}`}
															onClick={() => setSelectedBooking(bk)}
															aria-label={`Detail booking ${bk.fullName} jam ${bk.timeSlot}`}
														>
															<div className="d-flex flex-column align-items-start gap-1 mb-2">
																<span className="kkp-chip-time">{bk.timeSlot}</span>
																<span className="kkp-chip-room">{chipBadge}</span>
															</div>
															<div className="kkp-chip-name">{bk.fullName}</div>
															<div className="kkp-chip-unit">
																{getUnitShortLabel(bk.eselonUnit)} &bull; {bk.directorate}
															</div>
														</button>
													)
												})
											)}
										</div>

										<div className="kkp-week-col-foot">
											<Link href={bookHref} className="btn btn-sm btn-outline-primary w-100 py-1 fs-8">
												+ Booking Tanggal Ini
											</Link>
										</div>
									</div>
								)
							})}
						</div>
					) : (
						/* MODE KALENDER 1 BULAN (MONTH VIEW) */
						<div className="rounded-4 border border-primary border-opacity-25 overflow-hidden bg-black-1 shadow-sm">
							<div className="kkp-month-weekdays">
								{WEEKDAY_HEADERS.map((wd) => (
									<div key={wd} className="kkp-month-weekday">
										{wd}
									</div>
								))}
							</div>
							<div className="kkp-month-grid">
								{monthCells.map((cell) => {
									const items = bookingsByDate[cell.iso] || []
									const isToday = cell.iso === todayIso
									const bookHref = `/contact?facility=${activeFacility}&date=${cell.iso}#booking-asn`

									return (
										<div
											key={cell.iso}
											className={`kkp-month-cell ${!cell.inCurrentMonth ? "is-outside" : ""} ${isToday ? "is-today" : ""}`}
										>
											<div className="kkp-month-cell-head">
												<span className={`kkp-month-day-num ${isToday ? "is-today" : ""}`}>
													{cell.date.getDate()}
												</span>
												<Link
													href={bookHref}
													className="kkp-month-add"
													title={`Booking tanggal ${cell.iso}`}
													aria-label={`Booking tanggal ${cell.iso}`}
												>
													+
												</Link>
											</div>
											<div className="kkp-month-events">
												{items.map((bk) => {
													const isRecording = bk.facility === "mantastudio" && bk.sessionType === "Live Recording"
													return (
														<button
															key={bk.id}
															type="button"
															className={`kkp-month-pill ${isRecording ? "is-recording" : ""}`}
															onClick={() => setSelectedBooking(bk)}
															title={`${bk.timeSlot}${bk.sessionType ? ` [${bk.sessionType}]` : ""} — ${bk.fullName} (${bk.eselonUnit})`}
														>
															<span className="fw-bold">{bk.timeSlot.slice(0, 5)}</span>
															{" • "}
															<span>{bk.fullName}</span>
														</button>
													)
												})}
											</div>
										</div>
									)
								})}
							</div>
						</div>
					)}

					{/* Legenda & CTA */}
					<div className="mt-5 p-4 rounded-4 bg-black-2 border border-primary border-opacity-25 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
						<div className="d-flex flex-wrap align-items-center gap-3 fs-8">
							{activeFacility === "mantastudio" ? (
								<>
									<span className="d-inline-flex align-items-center gap-2">
										<span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#005bac", display: "inline-block" }} />
										Latihan
									</span>
									<span className="d-inline-flex align-items-center gap-2">
										<span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#dc2626", display: "inline-block" }} />
										Live Recording
									</span>
								</>
							) : (
								<>
									<span className="d-inline-flex align-items-center gap-2">
										<span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#005bac", display: "inline-block" }} />
										Terisi (Disetujui)
									</span>
								</>
							)}
							<span className="text-secondary">&bull; Klik kotak booking untuk melihat detail pemesan ASN.</span>
						</div>
						<Link
							href={`/contact?facility=${activeFacility}#booking-asn`}
							className="btn btn-primary btn-sm px-4 py-2 text-nowrap"
						>
							Ajukan Booking {facilityConfig.shortLabel}
							<i className="ri-arrow-right-up-line ms-1" />
						</Link>
					</div>

					{/* Cek Status Pengajuan via Nomor Referensi (tanpa PII) */}
					<div id="cek-status" className="mt-4 p-3 p-md-4 rounded-4 bg-black-2 border border-primary border-opacity-25">
						<div className="row g-3 align-items-center">
							<div className="col-lg-5">
								<h6 className="mb-1" style={{ color: "#0b2545" }}>
									<i className="bi bi-search text-primary me-2" />
									Cek Status Pengajuan Booking
								</h6>
								<p className="mb-0 fs-8 text-secondary">
									Masukkan nomor referensi (contoh: <code>MW-KKP-A1B2C3D4</code>) untuk melihat status verifikasi admin.
								</p>
							</div>
							<div className="col-lg-7">
								<form onSubmit={handleCheckRef} className="d-flex flex-column flex-sm-row gap-2">
									<input
										type="text"
										className="form-control"
										placeholder="MW-KKP-XXXXXXXX"
										value={refInput}
										onChange={(e) => setRefInput(e.target.value.toUpperCase())}
										style={{ height: "42px", minHeight: "42px", padding: "8px 14px", fontSize: "0.9rem" }}
										aria-label="Nomor referensi booking"
									/>
									<button type="submit" className="btn btn-primary btn-sm px-4 text-nowrap" disabled={refLoading} style={{ height: "42px" }}>
										{refLoading ? "Memeriksa…" : "Cek Status"}
									</button>
								</form>
								{refError && <div className="text-danger fs-8 mt-2">{refError}</div>}
								{refResult && (
									<div className="mt-3 p-3 rounded-3 bg-white border border-primary border-opacity-25 fs-8">
										<div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
											<strong style={{ color: "#0b2545" }}>{refResult.refCode}</strong>
											<span
												className="badge px-2 py-1"
												style={{
													backgroundColor:
														refResult.status === "Disetujui"
															? "#16a34a"
															: refResult.status === "Ditolak"
																? "#dc2626"
																: "#0284c7",
													color: "#ffffff",
												}}
											>
												{refResult.status}
											</span>
										</div>
										<div className="text-secondary">
											{FACILITY_BOOKING_CONFIGS[refResult.facility]?.name || refResult.facility} &bull; {formatFullDateId(refResult.date)} &bull; {refResult.timeSlot} ({refResult.sessionType})
										</div>
										{refResult.status === "Ditolak" && refResult.rejectionReason && (
											<div className="mt-2 p-2 rounded-2 text-danger" style={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca" }}>
												<strong>Alasan Penolakan:</strong> {refResult.rejectionReason}
											</div>
										)}
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Modal Detail Info Booking saat slot diklik */}
			{selectedBooking && (
				<div
					className="kkp-modal-backdrop"
					role="dialog"
					aria-modal="true"
					aria-labelledby="booking-detail-title"
					onClick={() => setSelectedBooking(null)}
				>
					<div className="kkp-modal-dialog" style={{ maxWidth: "560px" }} onClick={(e) => e.stopPropagation()}>
						<div
							className="p-4 d-flex align-items-start justify-content-between gap-3"
							style={{
								background:
									selectedBooking.facility === "mantastudio" && selectedBooking.sessionType === "Live Recording"
										? "linear-gradient(135deg, #991b1b 0%, #dc2626 100%)"
										: "linear-gradient(135deg, #003b73 0%, #005bac 100%)",
								color: "#ffffff",
							}}
						>
							<div>
								<span
									className="badge px-3 py-1 mb-2 fs-8"
									style={{ backgroundColor: "rgba(255,255,255,0.18)", color: "#ffffff" }}
								>
									{selectedBooking.status}
									{selectedBooking.sessionType ? ` • ${selectedBooking.sessionType}` : ""}
								</span>
								<h4 id="booking-detail-title" className="mb-1" style={{ color: "#ffffff" }}>
									Detail Booking ASN KKP
								</h4>
								<div className="fs-8" style={{ color: "rgba(255,255,255,0.88)" }}>
									{FACILITY_BOOKING_CONFIGS[selectedBooking.facility]?.name}
									{selectedBooking.room !== FACILITY_BOOKING_CONFIGS[selectedBooking.facility]?.name
										? ` — ${selectedBooking.room}`
										: ""}
								</div>
							</div>
							<button
								type="button"
								className="kkp-modal-close position-static flex-shrink-0"
								aria-label="Tutup detail booking"
								onClick={() => setSelectedBooking(null)}
							>
								<i className="bi bi-x-lg" />
							</button>
						</div>
						<div className="p-4">
							<div className="row g-3 fs-7 mb-4">
								<div className="col-sm-6">
									<div className="p-3 rounded-3 bg-black-2 h-100">
										<div className="fs-8 text-primary fw-bold text-uppercase mb-1">Tanggal &amp; Jam</div>
										<div className="fw-bold" style={{ color: "#0b2545" }}>{formatFullDateId(selectedBooking.date)}</div>
										<div className="text-secondary">{selectedBooking.timeSlot} WIB</div>
									</div>
								</div>
								<div className="col-sm-6">
									<div className="p-3 rounded-3 bg-black-2 h-100">
										<div className="fs-8 text-primary fw-bold text-uppercase mb-1">Pemesan (ASN)</div>
										<div className="fw-bold" style={{ color: "#0b2545" }}>{selectedBooking.fullName}</div>
									</div>
								</div>
								<div className="col-12">
									<div className="p-3 rounded-3 bg-black-2">
										<div className="fs-8 text-primary fw-bold text-uppercase mb-1">Unit Kerja Eselon I &amp; Direktorat</div>
										<div className="fw-bold" style={{ color: "#005bac" }}>{selectedBooking.eselonUnit}</div>
										<div className="text-secondary">{selectedBooking.directorate}</div>
									</div>
								</div>
								<div className="col-sm-8">
									<div className="p-3 rounded-3 bg-black-2 h-100">
										<div className="fs-8 text-primary fw-bold text-uppercase mb-1">Kegiatan / Nama Band</div>
										<div style={{ color: "#0b2545" }}>{selectedBooking.bandOrActivity}</div>
									</div>
								</div>
								<div className="col-sm-4">
									<div className="p-3 rounded-3 bg-black-2 h-100">
										<div className="fs-8 text-primary fw-bold text-uppercase mb-1">Jumlah Personil</div>
										<div style={{ color: "#0b2545" }}>{selectedBooking.personnelCount} orang</div>
									</div>
								</div>
							</div>
							<div className="d-flex justify-content-end">
								<button
									type="button"
									className="btn btn-primary btn-sm px-4 py-2"
									onClick={() => setSelectedBooking(null)}
								>
									Tutup Info
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</Layout>
	)
}
