'use client'
import Link from "next/link"
import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from "react"
import {
	BOOKING_RULES,
	BookingEntry,
	FACILITY_BOOKING_CONFIGS,
	FacilitySlug,
	HELPDESK_BIRO_UMUM,
	KKP_UNITS,
	STUDIO_MUSIK_RULES,
	StudioSessionType,
	PublicScheduleEntry,
	formatFullDateId,
	toIsoDate,
} from "@/utils/bookings"

const BOOKING_FACILITY_OPTIONS: { slug: FacilitySlug; icon: string; title: string; sub: string; disabled?: boolean }[] = [
	{ slug: "mantastudio", icon: "bi-music-note-beamed", title: "Studio Band", sub: "Mantastudio" },
	{ slug: "gym-olahraga", icon: "bi-trophy", title: "Gym & Olahraga", sub: "Belum tersedia", disabled: true },
	{ slug: "billiard", icon: "bi-circle-half", title: "Billiard", sub: "Belum tersedia", disabled: true },
]

const ALLOWED_ID_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_ID_BYTES = 5 * 1024 * 1024

// Perkecil & normalisasi foto Kartu Pegawai ke JPEG sebelum upload (hemat kuota, buang metadata EXIF/GPS)
function compressIdCardImage(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader()
		reader.onerror = () => reject(new Error("Gagal membaca file gambar."))
		reader.onload = () => {
			const img = new Image()
			img.onerror = () => reject(new Error("File bukan gambar yang valid."))
			img.onload = () => {
				const maxWidth = 1280
				const scale = img.width > maxWidth ? maxWidth / img.width : 1
				const canvas = document.createElement("canvas")
				canvas.width = Math.round(img.width * scale)
				canvas.height = Math.round(img.height * scale)
				const ctx = canvas.getContext("2d")
				if (!ctx) {
					resolve(String(reader.result || ""))
					return
				}
				ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
				resolve(canvas.toDataURL("image/jpeg", 0.82))
			}
			img.src = String(reader.result || "")
		}
		reader.readAsDataURL(file)
	})
}

export default function BookingFormKkp() {
	const todayIso = useMemo(() => toIsoDate(new Date()), [])
	const fileInputRef = useRef<HTMLInputElement | null>(null)
	const [bookings, setBookings] = useState<PublicScheduleEntry[]>([])
	const [facility, setFacility] = useState<FacilitySlug>("mantastudio")
	const [sessionType, setSessionType] = useState<StudioSessionType>("Latihan")
	const [nipNik, setNipNik] = useState("")
	const [fullName, setFullName] = useState("")
	const [eselonUnit, setEselonUnit] = useState("")
	const [directorate, setDirectorate] = useState("")
	const [phone, setPhone] = useState("")
	const [personnelCount, setPersonnelCount] = useState("")
	const [selectedDate, setSelectedDate] = useState(todayIso)
	const [timeSlot, setTimeSlot] = useState(FACILITY_BOOKING_CONFIGS.mantastudio.timeSlots[1] || FACILITY_BOOKING_CONFIGS.mantastudio.timeSlots[0])
	const [room, setRoom] = useState(FACILITY_BOOKING_CONFIGS.mantastudio.rooms[0].name)
	const [scheduleNote, setScheduleNote] = useState("")
	const [idCardFileName, setIdCardFileName] = useState("")
	const [idCardPreview, setIdCardPreview] = useState("")
	const [agreedRules, setAgreedRules] = useState(false)
	const [showOfficialRules, setShowOfficialRules] = useState(false)
	const [errorMsg, setErrorMsg] = useState("")
	const [submittedEntry, setSubmittedEntry] = useState<BookingEntry | null>(null)
	const [submitting, setSubmitting] = useState(false)

	const refreshSchedule = () =>
		fetch(`/api/schedule?from=${toIsoDate(new Date())}`, { cache: "no-store" })
			.then((r) => (r.ok ? r.json() : { schedule: [] }))
			.then((j) => setBookings(j.schedule ?? []))
			.catch(() => setBookings([]))

	useEffect(() => {
		refreshSchedule()
		const params = new URLSearchParams(window.location.search)
		const qFac = params.get("facility") as FacilitySlug | null
		const qDate = params.get("date")
		const qSlot = params.get("slot")
		const qRoom = params.get("room")

		let resolvedFac: FacilitySlug = "mantastudio"
		const matchedOption = BOOKING_FACILITY_OPTIONS.find((o) => o.slug === qFac && !o.disabled)
		if (qFac && matchedOption && FACILITY_BOOKING_CONFIGS[qFac]) {
			resolvedFac = qFac
			setFacility(qFac)
		}
		const config = FACILITY_BOOKING_CONFIGS[resolvedFac]
		if (qRoom && config.rooms.some((r) => r.name === qRoom)) {
			setRoom(qRoom)
		} else {
			setRoom(config.rooms[0].name)
		}
		if (qDate && /^\d{4}-\d{2}-\d{2}$/.test(qDate)) setSelectedDate(qDate)
		if (qSlot && config.timeSlots.includes(qSlot)) {
			setTimeSlot(qSlot)
		} else {
			setTimeSlot(config.timeSlots[0])
		}
	}, [])

	useEffect(() => {
		if (!showOfficialRules) return
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setShowOfficialRules(false)
		}
		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [showOfficialRules])

	const currentFacility = FACILITY_BOOKING_CONFIGS[facility]
	const currentRooms = currentFacility.rooms
	const currentSlots = currentFacility.timeSlots
	const currentRules = BOOKING_RULES[facility]
	const activeRoomObj = currentRooms.find((r) => r.name === room) || currentRooms[0]
	const maxPersonnel = activeRoomObj.maxCapacity

	const handleFacilitySelect = (nextFac: FacilitySlug) => {
		// Abaikan fasilitas yang belum dibuka untuk booking online
		if (BOOKING_FACILITY_OPTIONS.find((o) => o.slug === nextFac)?.disabled) return
		const nextConfig = FACILITY_BOOKING_CONFIGS[nextFac]
		setFacility(nextFac)
		setRoom(nextConfig.rooms[0].name)
		setTimeSlot(nextConfig.timeSlots[0])
		setPersonnelCount("")
		setErrorMsg("")
	}

	const handleIdCardChange = async (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (!file) return
		if (!ALLOWED_ID_TYPES.includes(file.type)) {
			setErrorMsg("Format foto Kartu Pegawai KKP harus JPG, PNG, atau WEBP.")
			e.target.value = ""
			return
		}
		if (file.size > MAX_ID_BYTES) {
			setErrorMsg("Ukuran foto Kartu Pegawai KKP maksimal 5 MB.")
			e.target.value = ""
			return
		}
		try {
			const dataUrl = await compressIdCardImage(file)
			setIdCardFileName(file.name)
			setIdCardPreview(dataUrl)
			setErrorMsg("")
		} catch {
			setErrorMsg("Foto Kartu Pegawai KKP tidak dapat diproses. Coba file gambar lain.")
		}
	}

	const handleClearIdCard = () => {
		setIdCardFileName("")
		setIdCardPreview("")
		if (fileInputRef.current) fileInputRef.current.value = ""
	}

	const getSlotConflict = (slot: string): PublicScheduleEntry | undefined => {
		return bookings.find(
			(b) => b.facility === facility && b.date === selectedDate && b.room === room && b.timeSlot === slot
		)
	}

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()
		if (submitting) return
		const cleanId = nipNik.replace(/\s+/g, "")
		if (!cleanId || cleanId.length < 8) {
			setErrorMsg("Masukkan NIP pegawai KKP yang valid (minimal 8 digit).")
			return
		}
		if (!fullName.trim() || !eselonUnit || !directorate.trim()) {
			setErrorMsg("Lengkapi Nama Pegawai, Unit Eselon I, dan Direktorat/Biro asal.")
			return
		}
		if (!selectedDate) {
			setErrorMsg("Pilih tanggal pemakaian fasilitas terlebih dahulu.")
			return
		}
		if (!phone.trim()) {
			setErrorMsg("Masukkan No. HP pengguna yang dapat dihubungi.")
			return
		}
		const parsedPersonnel = Number(personnelCount)
		if (!personnelCount || !Number.isInteger(parsedPersonnel) || parsedPersonnel < 1 || parsedPersonnel > maxPersonnel) {
			setErrorMsg(`Jumlah personil harus diisi antara 1 sampai ${maxPersonnel} orang untuk ${currentFacility.shortLabel}.`)
			return
		}
		if (!idCardPreview || !idCardFileName) {
			setErrorMsg("Unggah foto Kartu Pegawai KKP terlebih dahulu (KTP tidak diterima).")
			return
		}
		if (!agreedRules) {
			setErrorMsg("Centang persetujuan Aturan & Tata Tertib Booking terlebih dahulu.")
			return
		}
		const conflict = getSlotConflict(timeSlot)
		if (conflict) {
			const targetLabel = currentRooms.length > 1 ? "pada lapangan/meja ini" : "pada Mantastudio"
			setErrorMsg(`Jam ${timeSlot} ${targetLabel} sudah dibooking oleh ${conflict.fullName} (${conflict.directorate}). Pilih jam lain.`)
			return
		}
		setErrorMsg("")
		const payload = {
			facility,
			date: selectedDate,
			timeSlot,
			room,
			sessionType: facility === "mantastudio" ? sessionType : undefined,
			nipNik: cleanId,
			fullName: fullName.trim(),
			eselonUnit,
			directorate: directorate.trim(),
			bandOrActivity: scheduleNote.trim() || `Penggunaan ${currentFacility.name} ASN KKP`,
			phone: phone.trim(),
			personnelCount: parsedPersonnel,
			idCardFileName,
		}
		const form = new FormData()
		Object.entries(payload).forEach(([k, v]) => {
			if (v !== undefined) form.append(k, String(v))
		})
		const [meta, b64] = idCardPreview.split(",")
		const bin = atob(b64)
		const bytes = new Uint8Array(bin.length)
		for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
		form.append("idCard", new Blob([bytes], { type: meta.match(/data:([^;]+)/)?.[1] || "image/jpeg" }), idCardFileName)

		setSubmitting(true)
		try {
			const res = await fetch("/api/bookings", { method: "POST", body: form })
			const json = await res.json().catch(() => ({}))
			if (!res.ok) {
				setErrorMsg(json.error || "Pengajuan booking gagal dikirim. Coba lagi.")
				if (res.status === 409) refreshSchedule()
				return
			}
			setSubmittedEntry({ ...payload, id: json.id, refCode: json.refCode, status: "Menunggu Verifikasi" })
			refreshSchedule()
		} catch {
			setErrorMsg("Tidak dapat terhubung ke server. Periksa koneksi Anda.")
		} finally {
			setSubmitting(false)
		}
	}

	const hasMultipleUnits = submittedEntry ? FACILITY_BOOKING_CONFIGS[submittedEntry.facility].rooms.length > 1 : false

	return (
		<section className="section-contact-1 section-padding bg-black-2 overflow-hidden" id="booking-asn">
			<div className="container">
				<div className="row g-4 g-lg-5">
					<div className="col-lg-5">
						<h2 className="mb-3">Booking Fasilitas</h2>
						<p className="mb-4">
							Layanan booking saat ini aktif untuk <strong>Studio Band (Mantastudio)</strong> di Kompleks Gedung Mina Bahari. Booking Gym &amp; Olahraga serta Billiard belum tersedia.
						</p>

						{/* Aturan & Tata Tertib Booking Resmi */}
						<div className="kkp-rules-card mb-4" id="aturan-booking">
							<div className="d-flex align-items-center justify-content-between gap-2 mb-2 flex-wrap">
								<div className="d-flex align-items-center gap-2">
									<i className="bi bi-file-earmark-text-fill text-primary" />
									<h6 className="mb-0" style={{ fontSize: "0.95rem" }}>{currentRules.title}</h6>
								</div>
								<span
									className="badge px-2 py-1"
									style={{ backgroundColor: "#edf5fd", color: "#005bac", fontSize: "0.68rem", fontWeight: 600 }}
								>
									{currentRules.badge}
								</span>
							</div>

							{facility === "mantastudio" && (
								<div className="p-2 px-3 rounded-3 mb-3 fs-8" style={{ backgroundColor: "#f0f6fc", border: "1px solid #d4e4f4" }}>
									<div className="fw-bold text-primary mb-1">
										<i className="bi bi-calendar-check me-1" />
										Jam Operasional ({STUDIO_MUSIK_RULES.schedule.days})
									</div>
									<div className="d-flex flex-wrap gap-2 text-secondary">
										<span><strong>Sesi 1:</strong> {STUDIO_MUSIK_RULES.schedule.session1}</span>
										<span>&bull;</span>
										<span><strong>Sesi 2:</strong> {STUDIO_MUSIK_RULES.schedule.session2}</span>
										<span>&bull;</span>
										<span><strong>Maks:</strong> {STUDIO_MUSIK_RULES.schedule.maxDuration} / {STUDIO_MUSIK_RULES.schedule.maxCapacity}</span>
									</div>
								</div>
							)}

							<ol className="kkp-rules-list">
								{currentRules.items.map((rule, idx) => (
									<li key={idx}>{rule}</li>
								))}
							</ol>

							{currentRules.hasOfficialDoc && (
								<button
									type="button"
									className="btn btn-sm btn-outline-primary mt-3 py-2 px-3 w-100"
									onClick={() => setShowOfficialRules(true)}
								>
									<i className="bi bi-journal-text me-2" />
									Baca Tata Tertib Lengkap Studio Musik (Bab I–IV)
								</button>
							)}
						</div>

						<div className="mb-4">
							<Link href={`/jadwal?facility=${facility}`} className="btn btn-outline-primary btn-sm px-3 py-2">
								<i className="bi bi-calendar-week me-2" />
								Cek Jadwal &amp; Kalender {currentFacility.shortLabel}
							</Link>
						</div>
						<a href={HELPDESK_BIRO_UMUM.waHref} target="_blank" rel="noreferrer" className="d-flex align-items-center">
							<i className="bi bi-whatsapp text-primary me-3 rounded-3 icon-shape icon-lg border border-primary" />
							<div>
								<p className="mb-0">WhatsApp {HELPDESK_BIRO_UMUM.label}</p>
								<p className="mb-0 text-white fw-semibold">{HELPDESK_BIRO_UMUM.phoneDisplay}</p>
							</div>
						</a>
					</div>

					<div className="col-lg-7">
						{submittedEntry ? (
							<div className="p-4 p-md-5 bg-black-1 border border-primary rounded-4">
								<span className="badge bg-primary text-dark mb-3 px-3 py-2">Menunggu Verifikasi Admin</span>
								<h4 className="mb-2">Permintaan Booking ASN Terkirim</h4>
								<p className="fs-7 text-secondary mb-3">
									Jadwal baru akan tampil di kalender publik setelah diverifikasi dan disetujui oleh Admin Biro Umum.
								</p>
								<p className="mb-2">Nomor Referensi: <strong className="text-primary">{submittedEntry.refCode}</strong></p>
								<p className="mb-1"><strong>Fasilitas:</strong> {FACILITY_BOOKING_CONFIGS[submittedEntry.facility].name}</p>
								{submittedEntry.sessionType && (
									<p className="mb-1">
										<strong>Jenis Sesi:</strong>{" "}
										<span
											className="badge px-2 py-1"
											style={{
												backgroundColor: submittedEntry.sessionType === "Live Recording" ? "#dc2626" : "#005bac",
												color: "#ffffff",
											}}
										>
											{submittedEntry.sessionType}
										</span>
									</p>
								)}
								{hasMultipleUnits && (
									<p className="mb-1"><strong>Lapangan / Meja:</strong> {submittedEntry.room}</p>
								)}
								<p className="mb-1"><strong>Tanggal &amp; Jam:</strong> {formatFullDateId(submittedEntry.date)} &bull; {submittedEntry.timeSlot}</p>
								<p className="mb-1"><strong>NIP:</strong> {submittedEntry.nipNik}</p>
								<p className="mb-1"><strong>Nama Pegawai:</strong> {submittedEntry.fullName}</p>
								<p className="mb-1"><strong>No. HP Pengguna:</strong> {submittedEntry.phone}</p>
								{submittedEntry.personnelCount && (
									<p className="mb-1"><strong>Jumlah Personil:</strong> {submittedEntry.personnelCount} orang</p>
								)}
								<p className="mb-1"><strong>Unit Eselon I:</strong> {submittedEntry.eselonUnit}</p>
								<p className="mb-3"><strong>Direktorat / Biro:</strong> {submittedEntry.directorate}</p>
								{idCardPreview && (
									<div className="d-flex align-items-center gap-3 p-3 rounded-3 bg-black-2 border border-primary border-opacity-25 mb-4">
										<img src={idCardPreview} alt="Kartu Pegawai KKP Pemesan" className="kkp-id-preview-img" />
										<div className="fs-8">
											<div className="fw-bold text-primary">Foto Kartu Pegawai KKP Terlampir</div>
											<div className="text-secondary text-break">{submittedEntry.idCardFileName}</div>
										</div>
									</div>
								)}
								<div className="d-flex flex-wrap gap-3">
									<Link href={`/jadwal?facility=${submittedEntry.facility}`} className="btn btn-primary">
										Lihat di Kalender Jadwal
										<i className="ri-arrow-right-up-line ms-1" />
									</Link>
									<button
										type="button"
										className="btn btn-outline-primary"
										onClick={() => {
											setSubmittedEntry(null)
										handleClearIdCard()
											setScheduleNote("")
											setPersonnelCount("")
											setAgreedRules(false)
											handleClearIdCard()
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

									{/* Pilihan 3 Fasilitas Booking */}
									<div className="col-12">
										<label className="form-label fs-8 fw-bold text-uppercase text-primary mb-2">
											1. Pilih Fasilitas yang Akan Dibooking *
										</label>
										<div className="kkp-booking-fac-grid" role="radiogroup" aria-label="Pilih fasilitas booking">
											{BOOKING_FACILITY_OPTIONS.map((opt) => {
												const active = facility === opt.slug
												return (
													<button
														key={opt.slug}
														type="button"
														role="radio"
														aria-checked={active}
														disabled={opt.disabled}
														aria-disabled={opt.disabled ? "true" : undefined}
														title={opt.disabled ? "Booking fasilitas ini belum tersedia" : undefined}
														className={`kkp-booking-fac-btn ${active ? "is-active" : ""} ${opt.disabled ? "is-disabled" : ""}`}
														onClick={() => handleFacilitySelect(opt.slug)}
													>
														<div className="d-flex align-items-center gap-2 fw-semibold fs-7">
															<i className={`bi ${opt.icon}`} />
															<span>{opt.title}</span>
														</div>
														<span className="fac-sub">{opt.sub}</span>
													</button>
												)
											})}
										</div>
									</div>

									{/* Jenis Sesi khusus Studio Band (Latihan = Biru, Live Recording = Merah di Kalender) */}
									{facility === "mantastudio" && (
										<div className="col-12">
											<label className="form-label fs-8 fw-bold text-uppercase text-primary mb-2">
												Jenis Sesi Studio Band *
											</label>
											<div className="kkp-session-type-grid" role="radiogroup" aria-label="Pilih jenis sesi Mantastudio">
												<button
													type="button"
													role="radio"
													aria-checked={sessionType === "Latihan"}
													className={`kkp-session-btn is-latihan ${sessionType === "Latihan" ? "is-active" : ""}`}
													onClick={() => setSessionType("Latihan")}
												>
													<span className="kkp-session-dot dot-blue" />
													<span className="kkp-session-label">Latihan</span>
												</button>
												<button
													type="button"
													role="radio"
													aria-checked={sessionType === "Live Recording"}
													className={`kkp-session-btn is-recording ${sessionType === "Live Recording" ? "is-active" : ""}`}
													onClick={() => setSessionType("Live Recording")}
												>
													<span className="kkp-session-dot dot-red" />
													<span className="kkp-session-label">Live Recording</span>
												</button>
											</div>
										</div>
									)}

									{/* Pilihan sub-unit hanya muncul untuk Gym & Olahraga / Billiard; Mantastudio tunggal */}
									{currentRooms.length > 1 && (
										<div className="col-12">
											<label htmlFor="room" className="form-label fs-8 fw-semibold text-secondary mb-1">
												Pilih Lapangan / Meja *
											</label>
											<select
												className="form-control form-select-kkp rounded-0"
												id="room"
												name="room"
												value={room}
												onChange={(e) => setRoom(e.target.value)}
												aria-label="Pilihan Lapangan atau Meja"
											>
												{currentRooms.map((r) => (
													<option key={r.id} value={r.name}>{r.name}</option>
												))}
											</select>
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
											placeholder="NIP Pegawai KKP *"
											aria-label="NIP Pegawai KKP"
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
										<input
											type="date"
											className="form-control rounded-0"
											id="selectedDate"
											name="selectedDate"
											value={selectedDate}
											onChange={(e) => setSelectedDate(e.target.value)}
											aria-label="Tanggal Sesi"
											required
										/>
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
											{currentSlots.map((slot) => {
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
										<input
											type="tel"
											className="form-control rounded-0"
											id="phone"
											name="phone"
											value={phone}
											onChange={(e) => setPhone(e.target.value)}
											placeholder="No. HP Pengguna *"
											aria-label="Nomor HP Pengguna"
											required
										/>
									</div>
									<div className="col-md-6">
										<input
											type="number"
											min={1}
											max={maxPersonnel}
											step={1}
											className="form-control rounded-0"
											id="personnelCount"
											name="personnelCount"
											value={personnelCount}
											onChange={(e) => {
												const raw = e.target.value
												if (raw === "") {
													setPersonnelCount("")
													return
												}
												const n = parseInt(raw, 10)
												if (!Number.isNaN(n)) {
													setPersonnelCount(String(Math.min(maxPersonnel, Math.max(1, n))))
												}
											}}
											placeholder={`Jumlah Personil (Maks. ${maxPersonnel} Orang) *`}
											aria-label={`Jumlah Personil Maksimal ${maxPersonnel} Orang`}
											required
										/>
									</div>
									<div className="col-12">
										<textarea
											className="form-control kkp-booking-textarea rounded-0"
											id="scheduleNote"
											name="scheduleNote"
											value={scheduleNote}
											onChange={(e) => setScheduleNote(e.target.value)}
											placeholder={
												facility === "mantastudio"
													? "Nama band / kegiatan latihan dan daftar personel ASN..."
													: "Nama kegiatan unit kerja dan perkiraan jumlah pegawai..."
											}
											aria-label="Kegiatan dan catatan sesi"
										/>
									</div>

									{/* Upload Foto Kartu Pegawai KKP (tidak menerima KTP) */}
									<div className="col-12">
										<label htmlFor="idCardUpload" className="form-label fs-8 fw-bold text-uppercase text-primary mb-2">
											2. Upload Foto Kartu Pegawai KKP *
										</label>
										<div className="kkp-upload-box">
											<input
												ref={fileInputRef}
												type="file"
												id="idCardUpload"
												name="idCardUpload"
												accept="image/jpeg,image/png,image/webp"
												onChange={handleIdCardChange}
												className="d-none"
											/>
											{idCardPreview ? (
												<div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
													<div className="d-flex align-items-center gap-3">
														<img src={idCardPreview} alt="Preview Kartu Pegawai KKP" className="kkp-id-preview-img" />
														<div>
															<div className="fw-semibold fs-7" style={{ color: "#0b2545" }}>
																<i className="bi bi-check-circle-fill text-success me-1" />
																Foto Kartu Pegawai Terunggah
															</div>
															<div className="fs-8 text-secondary text-break">{idCardFileName}</div>
														</div>
													</div>
													<div className="d-flex gap-2">
														<button
															type="button"
															className="btn btn-sm btn-outline-primary py-1 px-3"
															onClick={() => fileInputRef.current?.click()}
														>
															Ganti Foto
														</button>
														<button
															type="button"
															className="btn btn-sm btn-outline-danger py-1 px-3"
															onClick={handleClearIdCard}
														>
															Hapus
														</button>
													</div>
												</div>
											) : (
												<div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
													<div className="d-flex align-items-center gap-3">
														<div
															className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
															style={{ width: "44px", height: "44px", backgroundColor: "#edf5fd", color: "#005bac", fontSize: "1.25rem" }}
														>
															<i className="bi bi-person-badge" />
														</div>
														<div>
															<div className="fw-semibold fs-7" style={{ color: "#0b2545" }}>
																Unggah Foto Kartu Pegawai KKP (Khusus Kartu Pegawai)
															</div>
															<div className="fs-8 text-secondary">
																Format JPG, PNG, atau WEBP (maks. 5 MB). Khusus Kartu Pegawai KKP &mdash; pengajuan dengan KTP akan ditolak oleh admin.
															</div>
														</div>
													</div>
													<button
														type="button"
														className="btn btn-sm btn-outline-primary py-2 px-3"
														onClick={() => fileInputRef.current?.click()}
													>
														<i className="bi bi-upload me-1" />
														Pilih Foto
													</button>
												</div>
											)}
										</div>
									</div>

									{/* Checkbox Persetujuan Tata Tertib */}
									<div className="col-12">
										<div className="form-check mt-1">
											<input
												className="form-check-input"
												type="checkbox"
												id="agreedRules"
												checked={agreedRules}
												onChange={(e) => setAgreedRules(e.target.checked)}
											/>
											<label className="form-check-label fs-7 text-secondary" htmlFor="agreedRules">
												Saya telah membaca dan menyetujui{" "}
												{currentRules.hasOfficialDoc ? (
													<button
														type="button"
														className="btn btn-link p-0 align-baseline text-primary fw-semibold text-decoration-underline fs-7"
														onClick={() => setShowOfficialRules(true)}
													>
														Tata Tertib Penggunaan Studio Musik (Bab I–IV)
													</button>
												) : (
													<a href="#aturan-booking" className="text-primary fw-semibold text-decoration-underline">
														Aturan &amp; Tata Tertib {currentFacility.shortLabel}
													</a>
												)}{" "}
												serta memastikan foto yang diunggah adalah Kartu Pegawai KKP asli milik pemesan.
											</label>
										</div>
									</div>

									<div className="col-12">
										<button type="submit" className="btn btn-primary mt-2" disabled={submitting}>
											{submitting ? "Mengirim…" : `Ajukan Booking ${currentFacility.shortLabel}`}
											<i className="ri-arrow-right-up-line ms-1" />
										</button>
									</div>
								</div>
							</form>
						)}
					</div>
				</div>
			</div>

			{/* Modal Tata Tertib Resmi Penggunaan Studio Musik (Bab I–IV) */}
			{showOfficialRules && (
				<div
					className="kkp-modal-backdrop"
					role="dialog"
					aria-modal="true"
					aria-labelledby="official-rules-title"
					onClick={() => setShowOfficialRules(false)}
				>
					<div className="kkp-modal-dialog kkp-rules-modal-dialog" onClick={(e) => e.stopPropagation()}>
						<div
							className="p-4 d-flex align-items-start justify-content-between gap-3 flex-shrink-0"
							style={{ background: "linear-gradient(135deg, #003b73 0%, #005bac 100%)", color: "#ffffff" }}
						>
							<div>
								<span
									className="badge px-3 py-1 mb-2 fs-8"
									style={{ backgroundColor: "rgba(255,255,255,0.18)", color: "#ffffff" }}
								>
									Biro Umum KKP RI &bull; Dokumen Resmi
								</span>
								<h4 id="official-rules-title" className="mb-1" style={{ color: "#ffffff" }}>
									{STUDIO_MUSIK_RULES.title}
								</h4>
								<div className="fs-8" style={{ color: "rgba(255,255,255,0.9)" }}>
									{STUDIO_MUSIK_RULES.intro}
								</div>
							</div>
							<button
								type="button"
								className="kkp-modal-close position-static flex-shrink-0"
								aria-label="Tutup tata tertib"
								onClick={() => setShowOfficialRules(false)}
							>
								<i className="bi bi-x-lg" />
							</button>
						</div>

						<div className="kkp-rules-modal-body p-4">
							{/* Bab I */}
							<h6 className="text-primary mb-2">I. Ketentuan Umum &amp; Alur Akses — Jam Operasional &amp; Kapasitas</h6>
							<div className="table-responsive rounded-3 border border-primary border-opacity-25 mb-2">
								<table className="table table-sm align-middle mb-0 kkp-rules-table">
									<thead>
										<tr>
											<th>Fasilitas</th>
											<th>Hari Operasional</th>
											<th>Sesi 1 (WIB)</th>
											<th>Sesi 2 (WIB)</th>
											<th>Durasi Maksimal</th>
											<th>Kapasitas</th>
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
							<h6 className="text-primary mb-2">II. Tata Tertib Penggunaan Fasilitas</h6>
							<div className="fw-semibold fs-7 mb-2" style={{ color: "#b91c1c" }}>
								<i className="bi bi-slash-circle-fill me-1" />
								Hal-Hal yang Dilarang Keras
							</div>
							<div className="table-responsive rounded-3 border border-primary border-opacity-25 mb-3">
								<table className="table table-sm align-middle mb-0 kkp-rules-table">
									<thead>
										<tr>
											<th style={{ width: "210px" }}>Aturan Utama</th>
											<th>Keterangan</th>
											<th style={{ width: "130px" }}>Area</th>
										</tr>
									</thead>
									<tbody>
										{STUDIO_MUSIK_RULES.prohibitions.map((item, idx) => (
											<tr key={idx}>
												<td className="fw-semibold">{item.rule}</td>
												<td>{item.detail}</td>
												<td className="text-nowrap">{item.area}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>

							<div className="fw-semibold fs-7 mb-2" style={{ color: "#0f766e" }}>
								<i className="bi bi-check-circle-fill me-1" />
								Kewajiban Pengguna
							</div>
							<div className="table-responsive rounded-3 border border-primary border-opacity-25 mb-4">
								<table className="table table-sm align-middle mb-0 kkp-rules-table">
									<thead>
										<tr>
											<th style={{ width: "210px" }}>Kewajiban</th>
											<th>Keterangan</th>
											<th style={{ width: "130px" }}>Area</th>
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
												<td className="text-nowrap">{item.area}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>

							{/* Bab III */}
							<h6 className="text-primary mb-2">III. Sanksi &amp; Kewajiban Akhir</h6>
							<ul className="ps-4 fs-8 text-secondary mb-4">
								{STUDIO_MUSIK_RULES.sanctionsAndFinalDuties.map((item, idx) => (
									<li key={idx} className="mb-1">{item}</li>
								))}
							</ul>

							{/* Bab IV */}
							<h6 className="text-primary mb-2">IV. Tata Cara Pendaftaran</h6>
							<ol className="ps-4 fs-8 text-secondary mb-3">
								{STUDIO_MUSIK_RULES.registrationSteps.map((step, idx) => (
									<li key={idx} className="mb-1">{step}</li>
								))}
							</ol>

							<div className="p-3 rounded-3 bg-black-2 border border-primary border-opacity-25 d-flex flex-wrap align-items-center justify-content-between gap-2 fs-8">
								<span>
									<strong>{HELPDESK_BIRO_UMUM.label}:</strong>{" "}
									<a href={HELPDESK_BIRO_UMUM.waHref} target="_blank" rel="noreferrer" className="text-primary fw-semibold">
										{HELPDESK_BIRO_UMUM.phoneDisplay}
									</a>
								</span>
								<div className="d-flex gap-2">
									<button
										type="button"
										className="btn btn-sm btn-outline-primary py-1 px-3"
										onClick={() => setShowOfficialRules(false)}
									>
										Tutup
									</button>
									<button
										type="button"
										className="btn btn-sm btn-primary py-1 px-3"
										onClick={() => {
											setAgreedRules(true)
											setShowOfficialRules(false)
										}}
									>
										Saya Mengerti &amp; Setuju
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</section>
	)
}
