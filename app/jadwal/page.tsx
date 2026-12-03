'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import {
	BookingEntry,
	STUDIO_ROOMS,
	TIME_SLOTS,
	formatDisplayNip,
	getScheduleDates,
	loadBookings,
	resetMockBookings,
} from "@/utils/mockBookings"

export default function JadwalPage() {
	const dateOptions = useMemo(() => getScheduleDates(), [])
	const [selectedDate, setSelectedDate] = useState<string>(dateOptions[0].iso)
	const [selectedRoom, setSelectedRoom] = useState<string>("ALL")
	const [bookings, setBookings] = useState<BookingEntry[]>([])

	useEffect(() => {
		setBookings(loadBookings())
	}, [])

	const visibleRooms = useMemo(() => {
		if (selectedRoom === "ALL") return STUDIO_ROOMS
		return STUDIO_ROOMS.filter((r) => r.id === selectedRoom)
	}, [selectedRoom])

	const dayBookings = useMemo(() => {
		return bookings.filter((b) => b.date === selectedDate)
	}, [bookings, selectedDate])

	const totalSlots = visibleRooms.length * TIME_SLOTS.length
	const bookedCount = useMemo(() => {
		const roomNames = new Set(visibleRooms.map((r) => r.name))
		return dayBookings.filter((b) => roomNames.has(b.room)).length
	}, [dayBookings, visibleRooms])
	const availableCount = Math.max(0, totalSlots - bookedCount)

	const findBooking = (roomName: string, slot: string): BookingEntry | undefined => {
		return dayBookings.find((b) => b.room === roomName && b.timeSlot === slot)
	}

	const handleReset = () => {
		setBookings(resetMockBookings())
	}

	return (
		<Layout headerStyle={1} footerStyle={1}>
			{/* page header */}
			<section className="page-header position-relative overflow-hidden">
				<div className="container pt-160 pb-160 position-relative z-1">
					<h1 className="mb-3 text-uppercase">Jadwal Studio ASN KKP</h1>
					<div className="d-flex align-items-center flex-wrap">
						<Link href="/" className="text-secondary">Beranda</Link>
						<span className="mx-2 line-soft bg-primary" />
						<Link href="/jadwal" className="text-primary">Jadwal Booking</Link>
					</div>
				</div>
				<div
					className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0"
					data-background="assets/imgs/page-header/img-bg-3.png"
				/>
			</section>

			{/* Schedule Board */}
			<section className="section-padding bg-black-1">
				<div className="container">
					{/* Heading & Summary */}
					<div className="row align-items-end mb-5 g-4">
						<div className="col-lg-7">
							<div className="d-flex align-items-center mb-2">
								<span className="line-gradient" />
								<span className="text-uppercase fw-bold text-primary ms-3 fs-7">
									Monitoring Slot Studio — Gedung Mina Bahari
								</span>
							</div>
							<h2 className="mb-2">Daftar Pemakaian &amp; Ketersediaan Jam</h2>
							<p className="mb-0">
								Lihat pegawai ASN dan direktorat yang sudah memesan ruangan pada jam tertentu.
								Klik <strong>Booking Slot Ini</strong> pada jam kosong untuk langsung mengisi formulir.
							</p>
						</div>
						<div className="col-lg-5">
							<div className="row g-3 text-center">
								<div className="col-4">
									<div className="p-3 rounded-3 bg-black-2 border border-primary border-opacity-25">
										<div className="fs-3 fw-bold text-primary">{totalSlots}</div>
										<div className="fs-8 text-secondary">Total Slot</div>
									</div>
								</div>
								<div className="col-4">
									<div className="p-3 rounded-3 bg-black-2 border border-primary border-opacity-25">
										<div className="fs-3 fw-bold" style={{ color: "#003b73" }}>{bookedCount}</div>
										<div className="fs-8 text-secondary">Terisi ASN</div>
									</div>
								</div>
								<div className="col-4">
									<div className="p-3 rounded-3 bg-black-2 border border-primary border-opacity-25">
										<div className="fs-3 fw-bold" style={{ color: "#0f766e" }}>{availableCount}</div>
										<div className="fs-8 text-secondary">Tersedia</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Filter Controls */}
					<div className="p-4 rounded-4 bg-black-2 border border-primary border-opacity-25 mb-6">
						<div className="row g-3 align-items-center justify-content-between">
							<div className="col-lg-6">
								<div className="fs-8 fw-bold text-uppercase text-primary mb-2">Pilih Tanggal</div>
								<div className="d-flex flex-wrap gap-2">
									{dateOptions.map((d) => (
										<button
											key={d.iso}
											type="button"
											onClick={() => setSelectedDate(d.iso)}
											className={`btn btn-sm px-3 py-2 rounded-2 ${
												selectedDate === d.iso ? "btn-primary" : "filter-btn"
											}`}
										>
											{d.shortLabel}
										</button>
									))}
								</div>
							</div>
							<div className="col-lg-6">
								<div className="d-flex justify-content-between align-items-center mb-2">
									<span className="fs-8 fw-bold text-uppercase text-primary">Filter Ruangan</span>
									<button
										type="button"
										onClick={handleReset}
										className="btn btn-link p-0 fs-8 text-secondary text-decoration-underline"
									>
										Reset Data Simulasi
									</button>
								</div>
								<div className="d-flex flex-wrap gap-2">
									<button
										type="button"
										onClick={() => setSelectedRoom("ALL")}
										className={`btn btn-sm px-3 py-2 rounded-2 ${
											selectedRoom === "ALL" ? "btn-primary" : "filter-btn"
										}`}
									>
										Semua Ruang
									</button>
									{STUDIO_ROOMS.map((r) => (
										<button
											key={r.id}
											type="button"
											onClick={() => setSelectedRoom(r.id)}
											className={`btn btn-sm px-3 py-2 rounded-2 ${
												selectedRoom === r.id ? "btn-primary" : "filter-btn"
											}`}
										>
											{r.short}
										</button>
									))}
								</div>
							</div>
						</div>
					</div>

					{/* Schedule Tables per Room */}
					<div className="d-flex flex-column gap-5">
						{visibleRooms.map((room) => (
							<div key={room.id} className="rounded-4 border border-primary border-opacity-25 overflow-hidden bg-black-1 shadow-sm">
								<div
									className="px-4 py-3 d-flex flex-wrap justify-content-between align-items-center gap-2"
									style={{ backgroundColor: "#003b73", color: "#ffffff" }}
								>
									<div>
										<h5 className="mb-0" style={{ color: "#ffffff" }}>{room.name}</h5>
									</div>
									<span
										className="badge px-3 py-2 fs-8"
										style={{ backgroundColor: "rgba(255,255,255,0.16)", color: "#ffffff" }}
									>
										{room.capacity}
									</span>
								</div>
								<div className="table-responsive">
									<table className="table align-middle mb-0 jadwal-table">
										<thead>
											<tr>
												<th style={{ width: "145px" }}>Jam Sesi</th>
												<th style={{ width: "160px" }}>Status</th>
												<th>Pemesan (ASN KKP)</th>
												<th>Unit Eselon I &amp; Direktorat</th>
												<th>Kegiatan / Band</th>
												<th className="text-end" style={{ width: "170px" }}>Aksi / Ref</th>
											</tr>
										</thead>
										<tbody>
											{TIME_SLOTS.map((slot) => {
												const entry = findBooking(room.name, slot)
												const bookingUrl = `/contact?date=${encodeURIComponent(selectedDate)}&slot=${encodeURIComponent(slot)}&room=${encodeURIComponent(room.name)}#booking-asn`

												return (
													<tr key={slot} className={entry ? "jadwal-row-booked" : "jadwal-row-open"}>
														<td className="fw-bold text-nowrap" style={{ color: "#003b73" }}>
															<i className="bi bi-clock me-2 text-primary" />
															{slot}
														</td>
														<td>
															{entry ? (
																<span
																	className="badge px-3 py-2 fs-8"
																	style={{
																		backgroundColor: entry.status === "Disetujui" ? "#005bac" : "#0284c7",
																		color: "#ffffff",
																	}}
																>
																	{entry.status === "Disetujui" ? "Terisi • Disetujui" : "Terisi • Menunggu"}
																</span>
															) : (
																<span
																	className="badge px-3 py-2 fs-8"
																	style={{
																		backgroundColor: "#e6f6f4",
																		color: "#0f766e",
																		border: "1px solid #99e2d8",
																	}}
																>
																	Tersedia
																</span>
															)}
														</td>
														<td>
															{entry ? (
																<div>
																	<div className="fw-bold" style={{ color: "#0b2545" }}>{entry.fullName}</div>
																	<div className="fs-8 text-secondary">NIP/NIK: {formatDisplayNip(entry.nipNik)}</div>
																</div>
															) : (
																<span className="text-secondary fs-7">— Belum ada pemesan —</span>
															)}
														</td>
														<td>
															{entry ? (
																<div>
																	<div className="fw-semibold fs-7" style={{ color: "#005bac" }}>{entry.eselonUnit}</div>
																	<div className="fs-8 text-secondary">{entry.directorate}</div>
																</div>
															) : (
																<span className="text-secondary fs-8">Terbuka untuk seluruh unit KKP</span>
															)}
														</td>
														<td>
															{entry ? (
																<span className="fs-7" style={{ color: "#0b2545" }}>{entry.bandOrActivity}</span>
															) : (
																<span className="text-secondary fs-8">Latihan / Rekaman / Acara KKP</span>
															)}
														</td>
														<td className="text-end text-nowrap">
															{entry ? (
																<span className="fs-8 fw-semibold px-2 py-1 rounded-1" style={{ backgroundColor: "#e6f0fa", color: "#003b73" }}>
																	{entry.refCode}
																</span>
															) : (
																<Link href={bookingUrl} className="btn btn-sm btn-outline-primary px-3 py-2">
																	Booking Slot Ini
																</Link>
															)}
														</td>
													</tr>
												)
											})}
										</tbody>
									</table>
								</div>
							</div>
						))}
					</div>

					{/* Presentation Note & CTA */}
					<div className="mt-6 p-4 rounded-4 bg-black-2 border border-primary border-opacity-25 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
						<div>
							<h6 className="mb-1">Catatan Mockup Presentasi</h6>
							<p className="mb-0 fs-7 text-secondary">
								Data di atas adalah simulasi sementara berbasis browser. Saat pengajuan baru dikirim melalui menu <strong>Booking ASN</strong>,
								slot jam yang dipilih otomatis muncul di tabel jadwal ini sebagai pratinjau alur sistem CMS penuh.
							</p>
						</div>
						<Link href="/contact" className="btn btn-primary text-nowrap">
							Ajukan Booking Baru
							<i className="ri-arrow-right-up-line ms-1" />
						</Link>
					</div>
				</div>
			</section>
		</Layout>
	)
}
