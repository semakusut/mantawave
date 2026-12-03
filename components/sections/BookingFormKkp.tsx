'use client'
import Link from "next/link"
import { FormEvent, useEffect, useMemo, useState } from "react"
import {
	BookingEntry,
	KKP_UNITS,
	STUDIO_ROOMS,
	TIME_SLOTS,
	addBooking,
	getScheduleDates,
	loadBookings,
} from "@/utils/mockBookings"

interface BookingFormKkpProps {
	thumbImg?: string
}

export default function BookingFormKkp({ thumbImg = "/assets/imgs/contact/img-2.png" }: BookingFormKkpProps) {
	const dateOptions = useMemo(() => getScheduleDates(), [])
	const [bookings, setBookings] = useState<BookingEntry[]>([])
	const [nipNik, setNipNik] = useState("")
	const [fullName, setFullName] = useState("")
	const [eselonUnit, setEselonUnit] = useState("")
	const [directorate, setDirectorate] = useState("")
	const [phone, setPhone] = useState("")
	const [selectedDate, setSelectedDate] = useState(dateOptions[0].iso)
	const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[4])
	const [room, setRoom] = useState(STUDIO_ROOMS[0].name)
	const [scheduleNote, setScheduleNote] = useState("")
	const [errorMsg, setErrorMsg] = useState("")
	const [submittedEntry, setSubmittedEntry] = useState<BookingEntry | null>(null)

	useEffect(() => {
		setBookings(loadBookings())
		// Baca prefill dari tombol "Booking Slot Ini" di halaman /jadwal tanpa memicu error Suspense Next.js 14
		const params = new URLSearchParams(window.location.search)
		const qDate = params.get("date")
		const qSlot = params.get("slot")
		const qRoom = params.get("room")
		if (qDate && dateOptions.some((d) => d.iso === qDate)) setSelectedDate(qDate)
		if (qSlot && TIME_SLOTS.includes(qSlot)) setTimeSlot(qSlot)
		if (qRoom && STUDIO_ROOMS.some((r) => r.name === qRoom)) setRoom(qRoom)
	}, [dateOptions])

	const getSlotConflict = (slot: string): BookingEntry | undefined => {
		return bookings.find((b) => b.date === selectedDate && b.room === room && b.timeSlot === slot)
	}

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault()
		const cleanId = nipNik.replace(/\s+/g, "")
		if (!cleanId || cleanId.length < 8) {
			setErrorMsg("Masukkan NIP atau NIK pegawai ASN yang valid (minimal 8 digit).")
			return
		}
		if (!fullName.trim() || !eselonUnit || !directorate.trim()) {
			setErrorMsg("Lengkapi Nama Pegawai, Unit Eselon I, dan Direktorat/Biro asal.")
			return
		}
		const conflict = getSlotConflict(timeSlot)
		if (conflict) {
			setErrorMsg(`Jam ${timeSlot} pada ruangan ini sudah dibooking oleh ${conflict.fullName} (${conflict.directorate}). Pilih jam atau ruangan lain.`)
			return
		}
		setErrorMsg("")
		const saved = addBooking({
			date: selectedDate,
			timeSlot,
			room,
			nipNik: cleanId,
			fullName: fullName.trim(),
			eselonUnit,
			directorate: directorate.trim(),
			bandOrActivity: scheduleNote.trim() || "Latihan Band Internal ASN KKP",
			phone: phone.trim() || "-",
		})
		setBookings(loadBookings())
		setSubmittedEntry(saved)
	}

	const selectedDateLabel = dateOptions.find((d) => d.iso === selectedDate)?.label || selectedDate

	return (
		<section className="section-contact-1 section-padding bg-black-2" id="booking-asn">
			<div className="container">
				<div className="row">
					<div className="col-lg-5">
						<div className="d-flex align-items-center mb-2">
							<span className="line-gradient" />
							<span className="text-uppercase fw-bold text-primary ms-3 fs-7">Khusus Internal ASN KKP</span>
						</div>
						<h1 className="mb-0 wow img-custom-anim-left">Booking</h1>
						<div className="d-flex align-items-center mb-2">
							<h1 className="mb-0 me-4 wow img-custom-anim-left">studio band</h1>
							<div className="rounded-4 overflow-hidden zoom-img wow img-custom-anim-left">
								<img src={thumbImg} alt="Studio Band MantaWave KKP" />
							</div>
						</div>
						<p className="mb-0 mt-4">
							Fasilitas studio band internal bagi pegawai ASN Kementerian Kelautan dan Perikanan.
							Kompleks Gedung Mina Bahari, Jl. Medan Merdeka Timur No. 16, Jakarta Pusat 10110.
						</p>
						<div className="mt-4">
							<Link href="/jadwal" className="btn btn-outline-primary btn-sm px-3 py-2">
								<i className="bi bi-calendar-week me-2" />
								Cek Jadwal &amp; Slot Terisi
							</Link>
						</div>
						<a href="tel:+62213519070" className="d-flex align-items-center mb-3 mt-4">
							<i className="bi bi-telephone text-primary me-3 rounded-3 icon-shape icon-lg border border-primary" />
							<div>
								<p className="mb-0">Telepon &amp; Call Center KKP</p>
								<p className="mb-0 text-white">(021) 3519070 Ext. 7433 &bull; Call Center 141</p>
							</div>
						</a>
						<a href="mailto:humas.kkp@kkp.go.id" className="d-flex align-items-center">
							<i className="bi bi-envelope text-primary me-3 rounded-3 icon-shape icon-lg border border-primary" />
							<div>
								<p className="mb-0">Email Resmi KKP</p>
								<p className="mb-0 text-white">humas.kkp@kkp.go.id</p>
							</div>
						</a>
					</div>
					<div className="col-lg-7 pt-8 pt-lg-0">
						{submittedEntry ? (
							<div className="p-5 bg-black-1 border border-primary rounded-4">
								<span className="badge bg-primary text-dark mb-3 px-3 py-2">Pengajuan Tercatat di Jadwal</span>
								<h4 className="mb-3">Permintaan Booking ASN Terkirim</h4>
								<p className="mb-2">Nomor Referensi: <strong className="text-primary">{submittedEntry.refCode}</strong></p>
								<p className="mb-1"><strong>NIP / NIK:</strong> {submittedEntry.nipNik}</p>
								<p className="mb-1"><strong>Nama Pegawai:</strong> {submittedEntry.fullName}</p>
								<p className="mb-1"><strong>Unit Eselon I:</strong> {submittedEntry.eselonUnit}</p>
								<p className="mb-1"><strong>Direktorat / Biro:</strong> {submittedEntry.directorate}</p>
								<p className="mb-1"><strong>Tanggal &amp; Jam:</strong> {selectedDateLabel} &bull; {submittedEntry.timeSlot}</p>
								<p className="mb-4"><strong>Ruangan:</strong> {submittedEntry.room}</p>
								<div className="d-flex flex-wrap gap-3">
									<Link href="/jadwal" className="btn btn-primary">
										Lihat di Jadwal Studio
										<i className="ri-arrow-right-up-line ms-1" />
									</Link>
									<button
										type="button"
										className="btn btn-outline-primary"
										onClick={() => {
											setSubmittedEntry(null)
											setScheduleNote("")
										}}
									>
										Buat Pengajuan Baru
									</button>
								</div>
							</div>
						) : (
							<form onSubmit={handleSubmit} noValidate>
								<div className="row g-3">
									{errorMsg && (
										<div className="col-12">
											<div className="alert alert-danger py-2 px-3 mb-0 fs-7" role="alert">
												{errorMsg}
											</div>
										</div>
									)}
									<div className="col-md-6">
										<input
											type="text"
											inputMode="numeric"
											className="form-control rounded-0"
											id="nipNik"
											name="nipNik"
											value={nipNik}
											onChange={(e) => setNipNik(e.target.value)}
											placeholder="NIP / NIK Pegawai ASN *"
											aria-label="NIP atau NIK Pegawai ASN"
											required
										/>
									</div>
									<div className="col-md-6">
										<input
											type="text"
											className="form-control rounded-0"
											id="fullName"
											name="fullName"
											value={fullName}
											onChange={(e) => setFullName(e.target.value)}
											placeholder="Nama Lengkap Pegawai *"
											aria-label="Nama Lengkap Pegawai"
											required
										/>
									</div>
									<div className="col-md-6">
										<select
											className="form-control form-select-kkp rounded-0"
											id="eselonUnit"
											name="eselonUnit"
											value={eselonUnit}
											onChange={(e) => setEselonUnit(e.target.value)}
											aria-label="Unit Kerja Eselon I KKP"
											required
										>
											<option value="">Pilih Unit Eselon I KKP *</option>
											{KKP_UNITS.map((unit) => (
												<option key={unit} value={unit}>{unit}</option>
											))}
										</select>
									</div>
									<div className="col-md-6">
										<input
											type="text"
											className="form-control rounded-0"
											id="directorate"
											name="directorate"
											value={directorate}
											onChange={(e) => setDirectorate(e.target.value)}
											placeholder="Direktorat / Biro / Bagian *"
											aria-label="Direktorat atau Biro"
											required
										/>
									</div>
									<div className="col-md-6">
										<select
											className="form-control form-select-kkp rounded-0"
											id="selectedDate"
											name="selectedDate"
											value={selectedDate}
											onChange={(e) => setSelectedDate(e.target.value)}
											aria-label="Tanggal Sesi"
										>
											{dateOptions.map((d) => (
												<option key={d.iso} value={d.iso}>{d.label}</option>
											))}
										</select>
									</div>
									<div className="col-md-6">
										<select
											className="form-control form-select-kkp rounded-0"
											id="timeSlot"
											name="timeSlot"
											value={timeSlot}
											onChange={(e) => setTimeSlot(e.target.value)}
											aria-label="Jam Sesi"
										>
											{TIME_SLOTS.map((slot) => {
												const taken = getSlotConflict(slot)
												return (
													<option key={slot} value={slot}>
														{slot}{taken ? ` (Terisi — ${taken.fullName})` : " (Tersedia)"}
													</option>
												)
											})}
										</select>
									</div>
									<div className="col-md-6">
										<select
											className="form-control form-select-kkp rounded-0"
											id="room"
											name="room"
											value={room}
											onChange={(e) => setRoom(e.target.value)}
											aria-label="Pilihan Ruang Studio"
										>
											{STUDIO_ROOMS.map((r) => (
												<option key={r.id} value={r.name}>{r.name}</option>
											))}
										</select>
									</div>
									<div className="col-md-6">
										<input
											type="text"
											className="form-control rounded-0"
											id="phone"
											name="phone"
											value={phone}
											onChange={(e) => setPhone(e.target.value)}
											placeholder="No. WhatsApp / Ekstensi Kantor"
											aria-label="Nomor WhatsApp atau Ekstensi"
										/>
									</div>
									<div className="col-12">
										<textarea
											className="form-control rounded-0"
											id="scheduleNote"
											name="scheduleNote"
											value={scheduleNote}
											onChange={(e) => setScheduleNote(e.target.value)}
											placeholder="Nama band unit kerja / kegiatan (misal: Latihan HUT KKP) dan daftar personel ASN..."
											aria-label="Kegiatan dan catatan sesi"
										/>
									</div>
									<div className="col-12">
										<button type="submit" className="btn btn-primary mt-3">
											Ajukan Booking Internal ASN
											<i className="ri-arrow-right-up-line" />
										</button>
									</div>
								</div>
							</form>
						)}
					</div>
				</div>
			</div>
		</section>
	)
}
