'use client'
import Link from "next/link"
import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react"
import {
	BookingEntry,
	FACILITY_BOOKING_CONFIGS,
	HELPDESK_BIRO_UMUM,
	STUDIO_MUSIK_TIME_SLOTS,
	formatDisplayNip,
	formatFullDateId,
	getUnitShortLabel,
	getWeekDays,
	toIsoDate,
} from "@/utils/bookings"
import { GiatPost } from "@/utils/giat"
import { adminFetch } from "@/utils/adminFetch"

type AdminTab = "dashboard" | "bookings" | "giat"
type StatusFilter = "ALL" | BookingEntry["status"]

const GIAT_CATEGORIES: GiatPost["category"][] = ["Band & Musik", "Acara KKP", "Olahraga & Gym", "Billiard"]
const COVER_PRESETS = [
	{ label: "Mantastudio", url: "/assets/imgs/facilities/mantastudio.jpg" },
	{ label: "Gym & Olahraga", url: "/assets/imgs/facilities/gym-olahraga.jpg" },
	{ label: "Billiard", url: "/assets/imgs/facilities/billiard.jpg" },
	{ label: "Klinik KKP", url: "/assets/imgs/facilities/klinik-kkp.jpg" },
]
const REJECT_PRESETS = [
	"Lampiran berupa KTP — wajib menggunakan Kartu Pegawai KKP.",
	"Studio digunakan untuk kegiatan kedinasan prioritas Biro Umum.",
	"Data NIP atau unit kerja tidak sesuai verifikasi admin.",
]

function dataUrlToBlob(dataUrl: string): Blob {
	const [meta, b64] = dataUrl.split(",")
	const mime = meta.match(/data:([^;]+)/)?.[1] || "image/jpeg"
	const bin = atob(b64)
	const arr = new Uint8Array(bin.length)
	for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
	return new Blob([arr], { type: mime })
}

function compressCoverImage(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader()
		reader.onerror = () => reject(new Error("Gagal membaca file."))
		reader.onload = () => {
			const img = new Image()
			img.onerror = () => reject(new Error("File bukan gambar valid."))
			img.onload = () => {
				const maxWidth = 720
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
				resolve(canvas.toDataURL("image/jpeg", 0.75))
			}
			img.src = String(reader.result || "")
		}
		reader.readAsDataURL(file)
	})
}

interface AdminDashboardProps {
	initialBookings: BookingEntry[]
	initialPosts: GiatPost[]
	adminEmail: string
}

export default function AdminDashboard({ initialBookings, initialPosts, adminEmail }: AdminDashboardProps) {
	const today = useMemo(() => new Date(), [])
	const todayIso = useMemo(() => toIsoDate(today), [today])

	const [activeTab, setActiveTab] = useState<AdminTab>("dashboard")
	const [bookings, setBookings] = useState<BookingEntry[]>(initialBookings)
	const [posts, setPosts] = useState<GiatPost[]>(initialPosts)
	const [busy, setBusy] = useState(false)
	const [toastMsg, setToastMsg] = useState("")

	// Filter & Modal Verifikasi Booking
	const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL")
	const [bookingQuery, setBookingQuery] = useState("")
	const [inspectBooking, setInspectBooking] = useState<BookingEntry | null>(null)
	const [zoomIdPhoto, setZoomIdPhoto] = useState(false)
	const [rejectReason, setRejectReason] = useState(REJECT_PRESETS[0])

	// Form CMS Giat
	const [editingPostId, setEditingPostId] = useState<string | null>(null)
	const [giatTitle, setGiatTitle] = useState("")
	const [giatCategory, setGiatCategory] = useState<GiatPost["category"]>("Band & Musik")
	const [giatUnit, setGiatUnit] = useState("Sekretariat Jenderal KKP")
	const [giatLocation, setGiatLocation] = useState("Mantastudio — Gedung Mina Bahari")
	const [giatParticipants, setGiatParticipants] = useState("")
	const [giatImage, setGiatImage] = useState(COVER_PRESETS[0].url)
	const [giatSummary, setGiatSummary] = useState("")
	const [giatBody, setGiatBody] = useState("")
	const [giatTags, setGiatTags] = useState("Mantastudio, ASN KKP")
	const [giatError, setGiatError] = useState("")

	useEffect(() => {
		if (!toastMsg) return
		const timer = window.setTimeout(() => setToastMsg(""), 3200)
		return () => window.clearTimeout(timer)
	}, [toastMsg])

	useEffect(() => {
		if (!inspectBooking) {
			setZoomIdPhoto(false)
			return
		}
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				if (zoomIdPhoto) setZoomIdPhoto(false)
				else setInspectBooking(null)
			}
		}
		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [inspectBooking, zoomIdPhoto])

	// Statistik Bento Dashboard — fokus utama pada booking Mantastudio yang aktif
	const studioBookings = useMemo(
		() => bookings.filter((b) => b.facility === "mantastudio"),
		[bookings]
	)
	const activeStudioBookings = useMemo(
		() => studioBookings.filter((b) => b.status !== "Ditolak"),
		[studioBookings]
	)

	const pendingList = useMemo(
		() => studioBookings.filter((b) => b.status === "Menunggu Verifikasi"),
		[studioBookings]
	)
	const approvedCount = useMemo(
		() => studioBookings.filter((b) => b.status === "Disetujui").length,
		[studioBookings]
	)
	const rejectedCount = useMemo(
		() => studioBookings.filter((b) => b.status === "Ditolak").length,
		[studioBookings]
	)

	const todaySlots = useMemo(() => {
		return STUDIO_MUSIK_TIME_SLOTS.map((slot) => ({
			slot,
			booking: activeStudioBookings.find((b) => b.date === todayIso && b.timeSlot === slot),
		}))
	}, [activeStudioBookings, todayIso])

	const sessionBreakdown = useMemo(() => {
		const liveRec = activeStudioBookings.filter((b) => b.sessionType === "Live Recording").length
		const latihan = activeStudioBookings.length - liveRec
		const total = activeStudioBookings.length || 1
		return {
			latihan,
			liveRec,
			latihanPct: Math.round((latihan / total) * 100),
			liveRecPct: Math.round((liveRec / total) * 100),
		}
	}, [activeStudioBookings])

	const weeklyBars = useMemo(() => {
		const days = getWeekDays(today)
		return days.map((d) => {
			const dayItems = activeStudioBookings.filter((b) => b.date === d.iso)
			const recCount = dayItems.filter((b) => b.sessionType === "Live Recording").length
			const latCount = dayItems.length - recCount
			return {
				iso: d.iso,
				label: d.dayShort,
				dayNum: d.dayNum,
				isToday: d.iso === todayIso,
				total: dayItems.length,
				recCount,
				latCount,
			}
		})
	}, [activeStudioBookings, today, todayIso])

	const topUnits = useMemo(() => {
		const counts: Record<string, number> = {}
		for (const bk of activeStudioBookings) {
			const short = getUnitShortLabel(bk.eselonUnit)
			counts[short] = (counts[short] || 0) + 1
		}
		const sorted = Object.entries(counts)
			.map(([unit, count]) => ({ unit, count }))
			.sort((a, b) => b.count - a.count)
			.slice(0, 5)
		const maxVal = sorted[0]?.count || 1
		return sorted.map((item) => ({ ...item, pct: Math.round((item.count / maxVal) * 100) }))
	}, [activeStudioBookings])

	const filteredBookings = useMemo(() => {
		const q = bookingQuery.trim().toLowerCase()
		return studioBookings.filter((b) => {
			const matchStatus = statusFilter === "ALL" || b.status === statusFilter
			const matchQ =
				!q ||
				b.fullName.toLowerCase().includes(q) ||
				b.nipNik.toLowerCase().includes(q) ||
				b.refCode.toLowerCase().includes(q) ||
				b.eselonUnit.toLowerCase().includes(q) ||
				b.directorate.toLowerCase().includes(q)
			return matchStatus && matchQ
		})
	}, [studioBookings, statusFilter, bookingQuery])

	const updateStatus = async (entry: BookingEntry, status: "Disetujui" | "Ditolak", reason?: string) => {
		if (busy) return
		setBusy(true)
		const res = await adminFetch(`/api/admin/bookings/${entry.id}`, {
			method: "PATCH",
			body: JSON.stringify({ status, rejectionReason: reason }),
		})
		setBusy(false)
		if (!res.ok) {
			setToastMsg(res.data?.error || "Gagal memperbarui booking.")
			return
		}
		setBookings((list) => list.map((b) => (b.id === entry.id ? res.data.booking : b)))
		if (inspectBooking?.id === entry.id) setInspectBooking(null)
		setToastMsg(
			status === "Disetujui"
				? `Booking ${entry.refCode} (${entry.fullName}) disetujui.`
				: `Booking ${entry.refCode} ditolak, slot jam dibuka kembali.`
		)
	}

	const handleApprove = (entry: BookingEntry) => updateStatus(entry, "Disetujui")

	const handleReject = (entry: BookingEntry, reason?: string) =>
		updateStatus(entry, "Ditolak", (reason || rejectReason).trim() || REJECT_PRESETS[0])

	const handleDeleteBooking = async (entry: BookingEntry) => {
		if (busy || !window.confirm(`Hapus permanen booking ${entry.refCode} beserta foto Kartu Pegawai?`)) return
		setBusy(true)
		const res = await adminFetch(`/api/admin/bookings/${entry.id}`, { method: "DELETE" })
		setBusy(false)
		if (!res.ok) {
			setToastMsg(res.data?.error || "Gagal menghapus booking.")
			return
		}
		setBookings((list) => list.filter((b) => b.id !== entry.id))
		if (inspectBooking?.id === entry.id) setInspectBooking(null)
		setToastMsg(`Data booking ${entry.refCode} dihapus.`)
	}

	const handleLogout = async () => {
		await adminFetch("/api/auth/admin/logout", { method: "POST" }).catch(() => null)
		setBookings([])
		setPosts([])
		window.location.replace("/admin/login")
	}

	// Handler CMS Giat
	const resetGiatForm = () => {
		setEditingPostId(null)
		setGiatTitle("")
		setGiatCategory("Band & Musik")
		setGiatUnit("Sekretariat Jenderal KKP")
		setGiatLocation("Mantastudio — Gedung Mina Bahari")
		setGiatParticipants("")
		setGiatImage(COVER_PRESETS[0].url)
		setGiatSummary("")
		setGiatBody("")
		setGiatTags("Mantastudio, ASN KKP")
		setGiatError("")
	}

	const handleEditPost = (post: GiatPost) => {
		setEditingPostId(post.id)
		setGiatTitle(post.title)
		setGiatCategory(post.category)
		setGiatUnit(post.unitAuthor)
		setGiatLocation(post.location)
		setGiatParticipants(post.participants)
		setGiatImage(post.image)
		setGiatSummary(post.summary)
		setGiatBody(post.body.join("\n\n"))
		setGiatTags(post.tags.join(", "))
		setGiatError("")
		setActiveTab("giat")
	}

	const handleCoverUpload = async (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (!file) return
		if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
			setGiatError("Format foto cover harus JPG, PNG, atau WEBP.")
			return
		}
		try {
			const compressed = await compressCoverImage(file)
			const form = new FormData()
			form.append("file", dataUrlToBlob(compressed), "cover.jpg")
			const res = await adminFetch("/api/admin/giat/upload", { method: "POST", body: form })
			if (!res.ok) {
				setGiatError(res.data?.error || "Foto cover gagal diunggah.")
				return
			}
			setGiatImage(res.data.url)
			setGiatError("")
		} catch {
			setGiatError("Foto cover gagal diproses.")
		} finally {
			e.target.value = ""
		}
	}

	const handleSaveGiat = async (e: FormEvent) => {
		e.preventDefault()
		if (!giatTitle.trim() || !giatSummary.trim()) {
			setGiatError("Judul dan ringkasan kegiatan wajib diisi.")
			return
		}
		const paragraphs = giatBody
			.split(/\n+/)
			.map((p) => p.trim())
			.filter(Boolean)
		const parsedTags = giatTags
			.split(",")
			.map((t) => t.trim())
			.filter(Boolean)

		const dateLabel = today.toLocaleDateString("id-ID", {
			day: "2-digit",
			month: "long",
			year: "numeric",
		})

		if (busy) return
		setBusy(true)
		const res = await adminFetch(editingPostId ? `/api/admin/giat/${editingPostId}` : "/api/admin/giat", {
			method: editingPostId ? "PATCH" : "POST",
			body: JSON.stringify({
			title: giatTitle.trim(),
			category: giatCategory,
			dateLabel,
			unitAuthor: giatUnit.trim() || "Biro Umum KKP",
			location: giatLocation.trim() || "Mantastudio — Gedung Mina Bahari",
			participants: giatParticipants.trim() || "Pegawai ASN KKP",
			image: giatImage || COVER_PRESETS[0].url,
			summary: giatSummary.trim(),
			body: paragraphs.length > 0 ? paragraphs : [giatSummary.trim()],
			tags: parsedTags.length > 0 ? parsedTags : ["Mantastudio"],
			}),
		})
		setBusy(false)
		if (!res.ok) {
			setGiatError(res.data?.error || "Gagal menyimpan postingan.")
			return
		}
		const saved: GiatPost = res.data.post
		setPosts((list) => (editingPostId ? list.map((p) => (p.id === saved.id ? saved : p)) : [saved, ...list]))
		setToastMsg(editingPostId ? "Postingan Giat diperbarui." : "Postingan Giat diterbitkan.")
		resetGiatForm()
	}

	const handleDeletePost = async (post: GiatPost) => {
		if (busy || !window.confirm(`Hapus postingan "${post.title}"?`)) return
		setBusy(true)
		const res = await adminFetch(`/api/admin/giat/${post.id}`, { method: "DELETE" })
		setBusy(false)
		if (!res.ok) {
			setToastMsg(res.data?.error || "Gagal menghapus postingan.")
			return
		}
		setPosts((list) => list.filter((p) => p.id !== post.id))
		if (editingPostId === post.id) resetGiatForm()
		setToastMsg(`Postingan "${post.title}" dihapus.`)
	}

	// Parameter donut SVG murni (keliling lingkaran r=36 adalah 226.2)
	const donutCircumference = 2 * Math.PI * 36
	const liveRecDash = (sessionBreakdown.liveRecPct / 100) * donutCircumference

	return (
		<div className="kkp-admin-shell">
			{/* Sidebar Admin Biro Umum */}
			<aside className="kkp-admin-sidebar">
				<div className="kkp-admin-brand">
					<Link href="/" className="d-flex align-items-center text-decoration-none">
						<img src="/assets/imgs/template/logo.svg" alt="MantaWave KKP" style={{ width: "30px", height: "30px" }} />
						<div className="ms-2">
							<div className="kkp-admin-brand-title">MantaWave</div>
							<div className="kkp-admin-brand-sub">Admin Biro Umum</div>
						</div>
					</Link>
				</div>

				<nav className="kkp-admin-nav" aria-label="Navigasi Admin">
					<button
						type="button"
						className={`kkp-admin-nav-btn ${activeTab === "dashboard" ? "is-active" : ""}`}
						onClick={() => setActiveTab("dashboard")}
					>
						<i className="bi bi-grid-1x2-fill" />
						<span>Bento Dashboard</span>
					</button>
					<button
						type="button"
						className={`kkp-admin-nav-btn ${activeTab === "bookings" ? "is-active" : ""}`}
						onClick={() => setActiveTab("bookings")}
					>
						<i className="bi bi-clipboard-check-fill" />
						<span>Verifikasi Booking</span>
						{pendingList.length > 0 && (
							<span className="kkp-admin-nav-badge">{pendingList.length}</span>
						)}
					</button>
					<button
						type="button"
						className={`kkp-admin-nav-btn ${activeTab === "giat" ? "is-active" : ""}`}
						onClick={() => setActiveTab("giat")}
					>
						<i className="bi bi-newspaper" />
						<span>CMS Giat</span>
						<span className="kkp-admin-nav-badge is-muted">{posts.length}</span>
					</button>
				</nav>

				<div className="kkp-admin-side-foot">
					<div className="kkp-admin-helpdesk-box mb-3">
						<div className="fs-8 fw-bold text-primary mb-1">{HELPDESK_BIRO_UMUM.label}</div>
						<a
							href={HELPDESK_BIRO_UMUM.waHref}
							target="_blank"
							rel="noreferrer"
							className="fs-8 fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
							style={{ color: "#0b2545" }}
						>
							<i className="bi bi-whatsapp text-success" />
							{HELPDESK_BIRO_UMUM.phoneDisplay}
						</a>
					</div>
					<Link href="/jadwal" className="btn btn-sm btn-outline-primary w-100 mb-2 py-2">
						<i className="bi bi-calendar3 me-1" />
						Lihat Kalender Publik
					</Link>
					<Link href="/" className="btn btn-sm btn-light w-100 py-2 border">
						<i className="bi bi-arrow-left me-1" />
						Kembali ke Portal
					</Link>
				</div>
			</aside>

			{/* Area Utama Admin */}
			<div className="kkp-admin-main">
				{/* Topbar */}
				<header className="kkp-admin-topbar">
					<div>
						<h4 className="mb-0" style={{ fontSize: "1.25rem", color: "#0b2545" }}>
							{activeTab === "dashboard"
								? "Dashboard Operasional Mantastudio"
								: activeTab === "bookings"
									? "Verifikasi Booking & Kartu Pegawai"
									: "CMS Dokumentasi Giat ASN KKP"}
						</h4>
						<div className="fs-8 text-secondary">
							{formatFullDateId(todayIso)} &bull; Biro Umum Kementerian Kelautan dan Perikanan RI
						</div>
					</div>
					<div className="d-flex flex-wrap align-items-center gap-2">
						<button
							type="button"
							className="btn btn-sm btn-primary px-3 py-2"
							onClick={() => {
								resetGiatForm()
								setActiveTab("giat")
							}}
						>
							<i className="bi bi-plus-lg me-1" />
							Tulis Giat Baru
						</button>
						<button
							type="button"
							className="btn btn-sm btn-outline-secondary px-3 py-2"
							onClick={handleLogout}
							title={adminEmail}
						>
							<i className="bi bi-box-arrow-right me-1" />
							Keluar
						</button>
					</div>
				</header>

				{toastMsg && (
					<div className="px-4 pt-3">
						<div className="alert alert-primary py-2 px-3 mb-0 fs-7 d-flex align-items-center justify-content-between" role="status">
							<span><i className="bi bi-check-circle-fill me-2" />{toastMsg}</span>
							<button type="button" className="btn-close btn-sm" aria-label="Tutup notifikasi" onClick={() => setToastMsg("")} />
						</div>
					</div>
				)}

				<div className="kkp-admin-content">
					{/* ======================== TAB 1: BENTO DASHBOARD (DEFAULT) ======================== */}
					{activeTab === "dashboard" && (
						<div className="kkp-bento-grid">
							{/* Bento 1 (span 5): Mantastudio Hari Ini (2 Sesi Resmi) */}
							<div className="kkp-bento-card kkp-bento-hero kkp-span-5">
								<div className="d-flex align-items-center justify-content-between gap-2 mb-3">
									<div>
										<span className="kkp-bento-eyebrow is-light">Jadwal Hari Ini</span>
										<h5 className="mb-0 mt-1" style={{ color: "#ffffff", fontSize: "1.15rem" }}>
											Mantastudio — 2 Sesi Resmi
										</h5>
									</div>
									<span className="kkp-bento-pill-live">
										<span className="dot" /> Aktif
									</span>
								</div>
								<div className="d-flex flex-column gap-2">
									{todaySlots.map(({ slot, booking }) => {
										const isRec = booking?.sessionType === "Live Recording"
										return (
											<div key={slot} className="kkp-bento-slot-row">
												<div>
													<div className="fw-bold fs-8" style={{ color: "#ffffff" }}>{slot} WIB</div>
													{booking ? (
														<div className="fs-8" style={{ color: "rgba(255,255,255,0.88)" }}>
															{booking.fullName} &bull; {getUnitShortLabel(booking.eselonUnit)} ({booking.personnelCount || 5} org)
														</div>
													) : (
														<div className="fs-8" style={{ color: "rgba(255,255,255,0.75)" }}>
															Belum ada pemesanan
														</div>
													)}
												</div>
												{booking ? (
													<button
														type="button"
														className="badge border-0 px-2 py-1 fs-8"
														style={{
															backgroundColor: isRec ? "#dc2626" : "#ffffff",
															color: isRec ? "#ffffff" : "#003b73",
															cursor: "pointer",
														}}
														onClick={() => setInspectBooking(booking)}
													>
														{booking.sessionType || "Latihan"}
													</button>
												) : (
													<span
														className="badge px-2 py-1 fs-8"
														style={{ backgroundColor: "rgba(16, 185, 129, 0.24)", color: "#a7f3d0" }}
													>
														Tersedia
													</span>
												)}
											</div>
										)
									})}
								</div>
							</div>

							{/* Bento 2 (span 3): Menunggu Verifikasi */}
							<div className="kkp-bento-card kkp-bento-pending kkp-span-3 d-flex flex-column justify-content-between">
								<div>
									<div className="d-flex align-items-center justify-content-between mb-2">
										<span className="kkp-bento-eyebrow">Menunggu Verifikasi</span>
										<span className="kkp-bento-icon is-amber"><i className="bi bi-hourglass-split" /></span>
									</div>
									<div className="kkp-bento-kpi">{pendingList.length}</div>
									<p className="fs-8 text-secondary mb-3">
										Pengajuan perlu pengecekan NIP &amp; foto Kartu Pegawai KKP.
									</p>
								</div>
								<button
									type="button"
									className="btn btn-sm btn-primary w-100 py-2"
									onClick={() => {
										setStatusFilter("Menunggu Verifikasi")
										setActiveTab("bookings")
									}}
								>
									Tinjau Antrean <i className="bi bi-arrow-right ms-1" />
								</button>
							</div>

							{/* Bento 3 (span 2): Booking Disetujui / Ditolak */}
							<div className="kkp-bento-card kkp-span-2 d-flex flex-column justify-content-between">
								<div>
									<div className="d-flex align-items-center justify-content-between gap-2 mb-2">
										<span className="kkp-bento-eyebrow">Disetujui</span>
										<span className="kkp-bento-icon is-blue"><i className="bi bi-check2-circle" /></span>
									</div>
									<div className="kkp-bento-kpi">{approvedCount}</div>
									<div className="fs-8 text-secondary">Total sesi aktif</div>
								</div>
								<div className="pt-2 mt-3 border-top d-flex align-items-center justify-content-between fs-8">
									<span className="text-secondary">Ditolak</span>
									<span className="fw-bold" style={{ color: rejectedCount > 0 ? "#dc2626" : "#64748b" }}>
										{rejectedCount}
									</span>
								</div>
							</div>

							{/* Bento 4 (span 2): Total Postingan Giat */}
							<div className="kkp-bento-card kkp-span-2 d-flex flex-column justify-content-between">
								<div>
									<div className="d-flex align-items-center justify-content-between mb-2">
										<span className="kkp-bento-eyebrow">Giat CMS</span>
										<span className="kkp-bento-icon is-teal"><i className="bi bi-newspaper" /></span>
									</div>
									<div className="kkp-bento-kpi">{posts.length}</div>
									<div className="fs-8 text-secondary">Artikel terbit</div>
								</div>
								<button
									type="button"
									className="btn btn-sm btn-outline-primary w-100 py-1 mt-3 fs-8"
									onClick={() => setActiveTab("giat")}
								>
									Kelola Giat
								</button>
							</div>

							{/* Bento 5 (span 7): Antrean Verifikasi Cepat */}
							<div className="kkp-bento-card kkp-span-7">
								<div className="d-flex align-items-center justify-content-between gap-2 mb-3">
									<div>
										<span className="kkp-bento-eyebrow">Aksi Cepat Admin</span>
										<h5 className="mb-0 mt-1" style={{ fontSize: "1.02rem" }}>
											{pendingList.length > 0 ? "Antrean Verifikasi Kartu Pegawai" : "Booking Mantastudio Terbaru"}
										</h5>
									</div>
									<button
										type="button"
										className="btn btn-sm btn-outline-primary px-3 py-1 fs-8"
										onClick={() => {
											setStatusFilter("ALL")
											setActiveTab("bookings")
										}}
									>
										Lihat Semua ({studioBookings.length})
									</button>
								</div>

								<div className="d-flex flex-column gap-2">
									{(pendingList.length > 0 ? pendingList : studioBookings.slice(0, 4)).slice(0, 4).map((bk) => {
										const isRec = bk.sessionType === "Live Recording"
										return (
											<div key={bk.id} className="kkp-bento-queue-item">
												<div className="min-w-0">
													<div className="d-flex flex-wrap align-items-center gap-2 mb-1">
														<span className="fw-bold fs-7" style={{ color: "#0b2545" }}>{bk.fullName}</span>
														<span
															className="badge px-2 py-1"
															style={{
																fontSize: "0.66rem",
																backgroundColor: isRec ? "#dc2626" : "#005bac",
																color: "#ffffff",
															}}
														>
															{bk.sessionType || "Latihan"}
														</span>
														<span className={`kkp-status-pill is-${bk.status === "Disetujui" ? "ok" : bk.status === "Ditolak" ? "no" : "wait"}`}>
															{bk.status}
														</span>
													</div>
													<div className="fs-8 text-secondary">
														NIP {formatDisplayNip(bk.nipNik)} &bull; {getUnitShortLabel(bk.eselonUnit)} &bull; {bk.date} ({bk.timeSlot})
													</div>
												</div>
												<div className="d-flex align-items-center gap-1 flex-shrink-0">
													<button
														type="button"
														className="btn btn-sm btn-light border px-2 py-1 fs-8"
														onClick={() => {
															setRejectReason(REJECT_PRESETS[0])
															setInspectBooking(bk)
														}}
														title="Periksa Foto Kartu Pegawai & Detail"
													>
														<i className="bi bi-person-badge me-1 text-primary" />
														Cek ID
													</button>
													{bk.status !== "Disetujui" && (
														<button
															type="button"
															className="btn btn-sm btn-success px-2 py-1 fs-8"
															onClick={() => handleApprove(bk)}
															aria-label={`Setujui booking ${bk.fullName}`}
														>
															<i className="bi bi-check-lg" />
														</button>
													)}
													{bk.status !== "Ditolak" && (
														<button
															type="button"
															className="btn btn-sm btn-outline-danger px-2 py-1 fs-8"
															onClick={() => {
																setRejectReason(REJECT_PRESETS[0])
																setInspectBooking(bk)
															}}
															aria-label={`Tolak booking ${bk.fullName}`}
														>
															<i className="bi bi-x-lg" />
														</button>
													)}
												</div>
											</div>
										)
									})}
								</div>
							</div>

							{/* Bento 6 (span 5): Proporsi Latihan vs Live Recording + Grafik 7 Hari */}
							<div className="kkp-bento-card kkp-span-5 d-flex flex-column justify-content-between gap-3">
								<div>
									<span className="kkp-bento-eyebrow">Analitik Sesi Mantastudio</span>
									<h5 className="mb-3 mt-1" style={{ fontSize: "1.02rem" }}>Latihan vs Live Recording</h5>
									<div className="d-flex align-items-center gap-4">
										<svg width="92" height="92" viewBox="0 0 92 92" aria-label="Diagram proporsi jenis sesi">
											<circle cx="46" cy="46" r="36" fill="none" stroke="#005bac" strokeWidth="12" />
											<circle
												cx="46"
												cy="46"
												r="36"
												fill="none"
												stroke="#dc2626"
												strokeWidth="12"
												strokeDasharray={`${liveRecDash} ${donutCircumference}`}
												transform="rotate(-90 46 46)"
											/>
											<text x="46" y="49" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0b2545">
												{activeStudioBookings.length}
											</text>
										</svg>
										<div className="flex-grow-1 d-flex flex-column gap-2 fs-8">
											<div className="d-flex align-items-center justify-content-between">
												<span className="d-inline-flex align-items-center gap-2">
													<span className="kkp-session-dot dot-blue" />
													<strong>Latihan</strong>
												</span>
												<span>{sessionBreakdown.latihan} sesi ({sessionBreakdown.latihanPct}%)</span>
											</div>
											<div className="d-flex align-items-center justify-content-between">
												<span className="d-inline-flex align-items-center gap-2">
													<span className="kkp-session-dot dot-red" />
													<strong>Live Recording</strong>
												</span>
												<span>{sessionBreakdown.liveRec} sesi ({sessionBreakdown.liveRecPct}%)</span>
											</div>
										</div>
									</div>
								</div>

								{/* Mini Bar Chart Okupansi Minggu Ini (maks 2 sesi/hari) */}
								<div className="pt-3 border-top">
									<div className="d-flex align-items-center justify-content-between mb-2">
										<span className="fs-8 fw-semibold text-secondary">Okupansi Minggu Ini (Maks. 2 Sesi/Hari)</span>
										<span className="fs-8 text-primary fw-semibold">
											{weeklyBars.reduce((acc, d) => acc + d.total, 0)}/14 slot
										</span>
									</div>
									<div className="kkp-mini-bars">
										{weeklyBars.map((d) => (
											<div key={d.iso} className="kkp-mini-bar-col">
												<div className="kkp-mini-bar-track" title={`${d.label} ${d.dayNum}: ${d.total}/2 sesi`}>
													{d.latCount > 0 && (
														<div
															className="kkp-mini-bar-seg is-blue"
															style={{ height: `${(d.latCount / 2) * 100}%` }}
														/>
													)}
													{d.recCount > 0 && (
														<div
															className="kkp-mini-bar-seg is-red"
															style={{ height: `${(d.recCount / 2) * 100}%` }}
														/>
													)}
												</div>
												<span className={`kkp-mini-bar-lbl ${d.isToday ? "is-today" : ""}`}>
													{d.label}
												</span>
											</div>
										))}
									</div>
								</div>
							</div>

							{/* Bento 7 (span 6): Top Unit Eselon I Paling Aktif */}
							<div className="kkp-bento-card kkp-span-6">
								<div className="d-flex align-items-center justify-content-between mb-3">
									<div>
										<span className="kkp-bento-eyebrow">Distribusi Pemakaian</span>
										<h5 className="mb-0 mt-1" style={{ fontSize: "1.02rem" }}>Unit Eselon I Paling Aktif</h5>
									</div>
									<span className="fs-8 text-secondary">Berdasarkan sesi aktif</span>
								</div>
								<div className="d-flex flex-column gap-3">
									{topUnits.map((item) => (
										<div key={item.unit}>
											<div className="d-flex justify-content-between fs-8 mb-1">
												<span className="fw-semibold" style={{ color: "#0b2545" }}>{item.unit}</span>
												<span className="text-primary fw-bold">{item.count} sesi</span>
											</div>
											<div className="kkp-unit-bar-track">
												<div className="kkp-unit-bar-fill" style={{ width: `${item.pct}%` }} />
											</div>
										</div>
									))}
								</div>
							</div>

							{/* Bento 8 (span 6): Status Modul Fasilitas & Giat Terbaru */}
							<div className="kkp-bento-card kkp-span-6 d-flex flex-column justify-content-between gap-3">
								<div>
									<span className="kkp-bento-eyebrow">Status Modul Booking</span>
									<div className="d-flex flex-wrap gap-2 mt-2 mb-3">
										<span className="kkp-mod-chip is-on">
											<i className="bi bi-music-note-beamed me-1" />
											Mantastudio: Aktif
										</span>
										<span className="kkp-mod-chip is-off">
											<i className="bi bi-trophy me-1" />
											Gym &amp; Olahraga: Nonaktif
										</span>
										<span className="kkp-mod-chip is-off">
											<i className="bi bi-circle-half me-1" />
											Billiard: Nonaktif
										</span>
									</div>

									<div className="d-flex align-items-center justify-content-between mb-2 pt-2 border-top">
										<h6 className="mb-0" style={{ fontSize: "0.95rem" }}>Postingan Giat Terbaru</h6>
										<button
											type="button"
											className="btn btn-link btn-sm p-0 text-primary text-decoration-none fs-8 fw-semibold"
											onClick={() => setActiveTab("giat")}
										>
											Buka CMS Giat →
										</button>
									</div>
									<div className="d-flex flex-column gap-2" style={{ minWidth: 0 }}>
										{posts.slice(0, 3).map((post) => (
											<div key={post.id} className="d-flex align-items-center justify-content-between gap-2 p-2 rounded-3 bg-black-2" style={{ minWidth: 0, overflow: "hidden" }}>
												<div className="d-flex align-items-center gap-2 flex-grow-1" style={{ minWidth: 0, overflow: "hidden" }}>
													<img
														src={post.image}
														alt={post.title}
														style={{ width: "44px", height: "34px", objectFit: "cover", borderRadius: "6px", flexShrink: 0 }}
													/>
													<div style={{ minWidth: 0, flex: "1 1 0%", overflow: "hidden" }}>
														<div className="fs-8 fw-semibold text-truncate" style={{ color: "#0b2545" }}>
															{post.title}
														</div>
														<div className="text-truncate" style={{ fontSize: "0.7rem", color: "#64748b" }}>
															{post.category} &bull; {post.dateLabel}
														</div>
													</div>
												</div>
												<button
													type="button"
													className="btn btn-sm btn-light border px-2 py-1 fs-8 flex-shrink-0"
													onClick={() => handleEditPost(post)}
												>
													Edit
												</button>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					)}

					{/* ======================== TAB 2: VERIFIKASI BOOKING ======================== */}
					{activeTab === "bookings" && (
						<div className="kkp-bento-card">
							<div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
								<div className="d-flex flex-wrap gap-2">
									{(["ALL", "Menunggu Verifikasi", "Disetujui", "Ditolak"] as StatusFilter[]).map((st) => (
										<button
											key={st}
											type="button"
											className={`btn btn-sm px-3 py-2 rounded-pill ${statusFilter === st ? "btn-primary" : "filter-btn"}`}
											onClick={() => setStatusFilter(st)}
										>
											{st === "ALL" ? `Semua (${studioBookings.length})` : st}
										</button>
									))}
								</div>
								<input
									type="search"
									className="form-control rounded-pill py-2 px-3"
									style={{ maxWidth: "300px", minHeight: "40px", fontSize: "0.86rem" }}
									placeholder="Cari nama, NIP, ref, atau unit..."
									value={bookingQuery}
									onChange={(e) => setBookingQuery(e.target.value)}
									aria-label="Cari data booking"
								/>
							</div>

							<div className="table-responsive">
								<table className="table align-middle mb-0 jadwal-table">
									<thead>
										<tr>
											<th>Ref &amp; Pemesan</th>
											<th>Unit &amp; Personil</th>
											<th>Jadwal &amp; Jenis Sesi</th>
											<th>Status</th>
											<th className="text-end">Aksi Verifikasi</th>
										</tr>
									</thead>
									<tbody>
										{filteredBookings.length === 0 ? (
											<tr>
												<td colSpan={5} className="text-center py-5 text-secondary fs-7">
													Tidak ada data booking pada filter ini.
												</td>
											</tr>
										) : (
											filteredBookings.map((bk) => {
												const isRec = bk.sessionType === "Live Recording"
												return (
													<tr key={bk.id}>
														<td>
															<div className="fs-8 fw-bold text-primary">{bk.refCode}</div>
															<div className="fw-semibold fs-7" style={{ color: "#0b2545" }}>{bk.fullName}</div>
															<div className="fs-8 text-secondary">NIP: {formatDisplayNip(bk.nipNik)} &bull; {bk.phone}</div>
														</td>
														<td>
															<div className="fw-semibold fs-8" style={{ color: "#0b2545" }}>{getUnitShortLabel(bk.eselonUnit)}</div>
															<div className="fs-8 text-secondary">{bk.directorate}</div>
															<div className="fs-8 text-primary">{bk.personnelCount || 5} orang</div>
														</td>
														<td>
															<div className="fw-semibold fs-8" style={{ color: "#0b2545" }}>{bk.date}</div>
															<div className="fs-8 text-secondary mb-1">{bk.timeSlot}</div>
															<span
																className="badge px-2 py-1"
																style={{
																	fontSize: "0.68rem",
																	backgroundColor: isRec ? "#dc2626" : "#005bac",
																	color: "#ffffff",
																}}
															>
																{bk.sessionType || "Latihan"}
															</span>
														</td>
														<td>
															<span className={`kkp-status-pill is-${bk.status === "Disetujui" ? "ok" : bk.status === "Ditolak" ? "no" : "wait"}`}>
																{bk.status}
															</span>
															{bk.rejectionReason && (
																<div className="fs-8 text-danger mt-1" style={{ maxWidth: "200px" }}>
																	{bk.rejectionReason}
																</div>
															)}
														</td>
														<td className="text-end text-nowrap">
															<div className="d-inline-flex gap-1">
																<button
																	type="button"
																	className="btn btn-sm btn-light border px-2 py-1 fs-8"
																	onClick={() => {
																		setRejectReason(REJECT_PRESETS[0])
																		setInspectBooking(bk)
																	}}
																>
																	<i className="bi bi-person-badge me-1 text-primary" />
																	Cek ID
																</button>
																{bk.status !== "Disetujui" && (
																	<button
																		type="button"
																		className="btn btn-sm btn-success px-2 py-1 fs-8"
																		onClick={() => handleApprove(bk)}
																	>
																		Setujui
																	</button>
																)}
																{bk.status !== "Ditolak" && (
																	<button
																		type="button"
																		className="btn btn-sm btn-outline-danger px-2 py-1 fs-8"
																		onClick={() => {
																			setRejectReason(REJECT_PRESETS[0])
																			setInspectBooking(bk)
																		}}
																	>
																		Tolak
																	</button>
																)}
																<button
																	type="button"
																	className="btn btn-sm btn-outline-secondary px-2 py-1 fs-8"
																	onClick={() => handleDeleteBooking(bk)}
																	aria-label={`Hapus ${bk.refCode}`}
																>
																	<i className="bi bi-trash" />
																</button>
															</div>
														</td>
													</tr>
												)
											})
										)}
									</tbody>
								</table>
							</div>
						</div>
					)}

					{/* ======================== TAB 3: CMS GIAT ======================== */}
					{activeTab === "giat" && (
						<div className="row g-4">
							{/* Kolom Kiri: Form Buat / Edit Postingan Giat */}
							<div className="col-lg-5">
								<div className="kkp-bento-card">
									<div className="d-flex align-items-center justify-content-between mb-3">
										<h5 className="mb-0" style={{ fontSize: "1.05rem" }}>
											{editingPostId ? "Edit Postingan Giat" : "Buat Postingan Giat Baru"}
										</h5>
										{editingPostId && (
											<button type="button" className="btn btn-sm btn-outline-secondary py-1 px-2 fs-8" onClick={resetGiatForm}>
												Batal Edit
											</button>
										)}
									</div>

									<form onSubmit={handleSaveGiat} noValidate>
										<div className="row g-3">
											{giatError && (
												<div className="col-12">
													<div className="alert alert-danger py-2 px-3 mb-0 fs-8">{giatError}</div>
												</div>
											)}
											<div className="col-12">
												<label className="form-label fs-8 fw-semibold mb-1" htmlFor="giatTitle">Judul Giat *</label>
												<input
													id="giatTitle"
													type="text"
													className="form-control kkp-admin-input"
													value={giatTitle}
													onChange={(e) => setGiatTitle(e.target.value)}
													placeholder="Contoh: Live Session Band PSDKP Menjelang HUT KKP"
													required
												/>
											</div>
											<div className="col-md-6">
												<label className="form-label fs-8 fw-semibold mb-1" htmlFor="giatCategory">Kategori</label>
												<select
													id="giatCategory"
													className="form-control form-select-kkp kkp-admin-input"
													value={giatCategory}
													onChange={(e) => setGiatCategory(e.target.value as GiatPost["category"])}
												>
													{GIAT_CATEGORIES.map((c) => (
														<option key={c} value={c}>{c}</option>
													))}
												</select>
											</div>
											<div className="col-md-6">
												<label className="form-label fs-8 fw-semibold mb-1" htmlFor="giatUnit">Unit Pelaksana</label>
												<input
													id="giatUnit"
													type="text"
													className="form-control kkp-admin-input"
													value={giatUnit}
													onChange={(e) => setGiatUnit(e.target.value)}
												/>
											</div>
											<div className="col-md-6">
												<label className="form-label fs-8 fw-semibold mb-1" htmlFor="giatLocation">Lokasi</label>
												<input
													id="giatLocation"
													type="text"
													className="form-control kkp-admin-input"
													value={giatLocation}
													onChange={(e) => setGiatLocation(e.target.value)}
												/>
											</div>
											<div className="col-md-6">
												<label className="form-label fs-8 fw-semibold mb-1" htmlFor="giatParticipants">Peserta</label>
												<input
													id="giatParticipants"
													type="text"
													className="form-control kkp-admin-input"
													value={giatParticipants}
													onChange={(e) => setGiatParticipants(e.target.value)}
													placeholder="Misal: 8 Pegawai ASN"
												/>
											</div>
											<div className="col-12">
												<label className="form-label fs-8 fw-semibold mb-1">Foto Cover</label>
												<div className="d-flex flex-wrap gap-2 mb-2">
													{COVER_PRESETS.map((preset) => (
														<button
															key={preset.url}
															type="button"
															className={`btn btn-sm py-1 px-2 fs-8 ${giatImage === preset.url ? "btn-primary" : "btn-outline-primary"}`}
															onClick={() => setGiatImage(preset.url)}
														>
															{preset.label}
														</button>
													))}
													<label className="btn btn-sm btn-outline-secondary py-1 px-2 fs-8 mb-0" style={{ cursor: "pointer" }}>
														<i className="bi bi-upload me-1" />Upload Foto
														<input type="file" accept="image/jpeg,image/png,image/webp" className="d-none" onChange={handleCoverUpload} />
													</label>
												</div>
												<img
													src={giatImage}
													alt="Preview cover giat"
													style={{ width: "100%", height: "130px", objectFit: "cover", borderRadius: "10px", border: "1px solid #d4e4f4" }}
												/>
											</div>
											<div className="col-12">
												<label className="form-label fs-8 fw-semibold mb-1" htmlFor="giatSummary">Ringkasan Singkat *</label>
												<textarea
													id="giatSummary"
													className="form-control kkp-admin-textarea"
													value={giatSummary}
													onChange={(e) => setGiatSummary(e.target.value)}
													placeholder="Ringkasan 1–2 kalimat yang tampil di kartu halaman /giat..."
													required
												/>
											</div>
											<div className="col-12">
												<label className="form-label fs-8 fw-semibold mb-1" htmlFor="giatBody">Isi Berita (pisahkan paragraf dengan Enter)</label>
												<textarea
													id="giatBody"
													className="form-control kkp-admin-textarea"
													style={{ minHeight: "110px" }}
													value={giatBody}
													onChange={(e) => setGiatBody(e.target.value)}
													placeholder="Tulis laporan lengkap kegiatan di sini..."
												/>
											</div>
											<div className="col-12">
												<label className="form-label fs-8 fw-semibold mb-1" htmlFor="giatTags">Tag (pisahkan dengan koma)</label>
												<input
													id="giatTags"
													type="text"
													className="form-control kkp-admin-input"
													value={giatTags}
													onChange={(e) => setGiatTags(e.target.value)}
												/>
											</div>
											<div className="col-12">
												<button type="submit" className="btn btn-primary w-100 py-2">
													<i className="bi bi-send-check me-2" />
													{editingPostId ? "Simpan Perubahan Giat" : "Terbitkan ke Halaman /giat"}
												</button>
											</div>
										</div>
									</form>
								</div>
							</div>

							{/* Kolom Kanan: Daftar Postingan Giat Terbit */}
							<div className="col-lg-7">
								<div className="kkp-bento-card">
									<div className="d-flex align-items-center justify-content-between mb-3">
										<div>
											<h5 className="mb-0" style={{ fontSize: "1.05rem" }}>Postingan Terbit ({posts.length})</h5>
											<div className="fs-8 text-secondary">Sinkron langsung dengan halaman publik /giat</div>
										</div>
										<Link href="/giat" className="btn btn-sm btn-outline-primary px-3 py-1 fs-8">
											Buka /giat <i className="bi bi-box-arrow-up-right ms-1" />
										</Link>
									</div>

									<div className="d-flex flex-column gap-3" style={{ minWidth: 0 }}>
										{posts.map((post) => (
											<div key={post.id} className="p-3 rounded-3 bg-black-2 border border-primary border-opacity-10 d-flex flex-column flex-sm-row gap-3 align-items-sm-center" style={{ minWidth: 0, overflow: "hidden" }}>
												<img
													src={post.image}
													alt={post.title}
													style={{ width: "100px", height: "72px", objectFit: "cover", borderRadius: "8px", flexShrink: 0 }}
												/>
												<div style={{ minWidth: 0, flex: "1 1 0%", overflow: "hidden" }}>
													<div className="d-flex flex-wrap align-items-center gap-2 mb-1">
														<span className="badge bg-primary text-dark px-2 py-1" style={{ fontSize: "0.66rem" }}>
															{post.category}
														</span>
														<span className="fs-8 text-secondary">{post.dateLabel} &bull; {post.unitAuthor}</span>
													</div>
													<div className="fw-semibold fs-7 mb-1 text-truncate" style={{ color: "#0b2545" }}>{post.title}</div>
													<div className="fs-8 text-secondary text-truncate">{post.summary}</div>
												</div>
												<div className="d-flex gap-1 flex-shrink-0">
													<button
														type="button"
														className="btn btn-sm btn-outline-primary px-2 py-1 fs-8"
														onClick={() => handleEditPost(post)}
													>
														Edit
													</button>
													<button
														type="button"
														className="btn btn-sm btn-outline-danger px-2 py-1 fs-8"
														onClick={() => handleDeletePost(post)}
														aria-label={`Hapus ${post.title}`}
													>
														<i className="bi bi-trash" />
													</button>
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Modal Verifikasi Kartu Pegawai & Keputusan Admin */}
			{inspectBooking && (
				<div
					className="kkp-modal-backdrop"
					role="dialog"
					aria-modal="true"
					aria-labelledby="verify-booking-title"
					onClick={() => setInspectBooking(null)}
				>
					<div className="kkp-modal-dialog" style={{ maxWidth: "620px", maxHeight: "92vh", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
						<div
							className="p-4 d-flex align-items-start justify-content-between gap-3"
							style={{
								background:
									inspectBooking.sessionType === "Live Recording"
										? "linear-gradient(135deg, #991b1b 0%, #dc2626 100%)"
										: "linear-gradient(135deg, #003b73 0%, #005bac 100%)",
								color: "#ffffff",
							}}
						>
							<div style={{ minWidth: 0, flex: "1 1 0%" }}>
								<span className="badge px-2 py-1 mb-2 fs-8" style={{ backgroundColor: "rgba(255,255,255,0.2)", color: "#ffffff" }}>
									{inspectBooking.refCode} &bull; {inspectBooking.sessionType || "Latihan"} &bull; {inspectBooking.status}
								</span>
								<h4 id="verify-booking-title" className="mb-0" style={{ color: "#ffffff", fontSize: "1.15rem" }}>
									Verifikasi Kartu Pegawai KKP
								</h4>
							</div>
							<button
								type="button"
								className="kkp-modal-close position-static flex-shrink-0"
								aria-label="Tutup modal verifikasi"
								onClick={() => setInspectBooking(null)}
							>
								<i className="bi bi-x-lg" />
							</button>
						</div>

						<div className="p-4">
							<div className="row g-2 fs-8 mb-3">
								<div className="col-sm-6">
									<div className="p-2 px-3 rounded-3 bg-black-2">
										<div className="text-primary fw-bold">Pemesan &amp; NIP</div>
										<div className="fw-semibold" style={{ color: "#0b2545" }}>{inspectBooking.fullName}</div>
										<div className="text-secondary">NIP: {inspectBooking.nipNik}</div>
									</div>
								</div>
								<div className="col-sm-6">
									<div className="p-2 px-3 rounded-3 bg-black-2">
										<div className="text-primary fw-bold">Jadwal &amp; Personil</div>
										<div className="fw-semibold" style={{ color: "#0b2545" }}>{inspectBooking.date} &bull; {inspectBooking.timeSlot}</div>
										<div className="text-secondary">{inspectBooking.personnelCount || 5} orang &bull; HP: {inspectBooking.phone}</div>
									</div>
								</div>
								<div className="col-12">
									<div className="p-2 px-3 rounded-3 bg-black-2">
										<div className="text-primary fw-bold">Unit Kerja &amp; Kegiatan</div>
										<div className="fw-semibold" style={{ color: "#0b2545" }}>{inspectBooking.eselonUnit} — {inspectBooking.directorate}</div>
										<div className="text-secondary">{inspectBooking.bandOrActivity}</div>
									</div>
								</div>
							</div>

							{/* Preview Foto Kartu Pegawai */}
							<div className="p-3 rounded-3 border border-primary border-opacity-25 bg-black-2 mb-3">
								<div className="d-flex align-items-center justify-content-between gap-2 mb-2">
									<div className="fs-8 fw-bold text-primary">
										<i className="bi bi-person-badge me-1" />
										Lampiran Foto Identitas Pemesan
									</div>
									{inspectBooking.hasIdCard && (
										<button
											type="button"
											className="btn btn-sm btn-light border py-1 px-2 fs-8 text-nowrap flex-shrink-0"
											onClick={() => setZoomIdPhoto(true)}
										>
											<i className="bi bi-zoom-in me-1" />
											Perbesar
										</button>
									)}
								</div>
								{inspectBooking.hasIdCard ? (
									<div>
										<img
											src={`/api/admin/bookings/${inspectBooking.id}/id-card`}
											alt={`Lampiran identitas ${inspectBooking.fullName}`}
											onClick={() => setZoomIdPhoto(true)}
											style={{
												width: "100%",
												maxHeight: "260px",
												objectFit: "contain",
												borderRadius: "10px",
												backgroundColor: "#ffffff",
												border: "1px solid #d4e4f4",
												cursor: "zoom-in",
											}}
										/>
										<div className="fs-8 text-secondary mt-2 d-flex flex-wrap justify-content-between align-items-center gap-1">
											<span className="text-break">{inspectBooking.idCardFileName || "kartu-pegawai.jpg"}</span>
											<span className="text-primary flex-shrink-0">Klik foto untuk perbesar</span>
										</div>
									</div>
								) : (
									<div className="fs-8 text-secondary py-2">
										Tidak ada file foto identitas yang terlampir pada pengajuan ini.
									</div>
								)}
							</div>

							{/* Alasan Penolakan Cepat */}
							<div className="mb-3">
								<label className="form-label fs-8 fw-semibold mb-1" htmlFor="rejectReason">
									Alasan Penolakan (jika ditolak admin):
								</label>
								<div className="d-flex flex-wrap gap-1 mb-2">
									{REJECT_PRESETS.map((preset) => (
										<button
											key={preset}
											type="button"
											className={`btn btn-sm py-1 px-2 ${rejectReason === preset ? "btn-danger" : "btn-outline-secondary"}`}
											style={{ fontSize: "0.7rem" }}
											onClick={() => setRejectReason(preset)}
										>
											{preset.length > 44 ? `${preset.slice(0, 44)}...` : preset}
										</button>
									))}
								</div>
								<input
									id="rejectReason"
									type="text"
									className="form-control kkp-admin-input"
									value={rejectReason}
									onChange={(e) => setRejectReason(e.target.value)}
									placeholder="Tulis alasan penolakan..."
								/>
							</div>

							<div className="d-flex flex-wrap justify-content-end gap-2">
								<button
									type="button"
									className="btn btn-sm btn-outline-danger px-3 py-2"
									onClick={() => handleReject(inspectBooking, rejectReason)}
								>
									<i className="bi bi-x-circle me-1" />
									Tolak Booking
								</button>
								<button
									type="button"
									className="btn btn-sm btn-success px-4 py-2"
									onClick={() => handleApprove(inspectBooking)}
								>
									<i className="bi bi-check-circle me-1" />
									Setujui Booking
								</button>
							</div>
						</div>
					</div>
				</div>
			)}

			{/* Lightbox Perbesar Foto Kartu Pegawai / Identitas */}
			{inspectBooking?.hasIdCard && zoomIdPhoto && (
				<div
					className="kkp-modal-backdrop"
					style={{ zIndex: 1080 }}
					role="dialog"
					aria-modal="true"
					aria-label="Pratinjau ukuran penuh kartu identitas"
					onClick={() => setZoomIdPhoto(false)}
				>
					<div className="position-relative" style={{ maxWidth: "860px", width: "100%" }} onClick={(e) => e.stopPropagation()}>
						<button
							type="button"
							className="kkp-modal-close"
							aria-label="Tutup perbesaran foto"
							onClick={() => setZoomIdPhoto(false)}
						>
							<i className="bi bi-x-lg" />
						</button>
						<img
							src={`/api/admin/bookings/${inspectBooking.id}/id-card`}
							alt={`Perbesaran identitas ${inspectBooking.fullName}`}
							style={{
								width: "100%",
								maxHeight: "84vh",
								objectFit: "contain",
								borderRadius: "14px",
								backgroundColor: "#ffffff",
								boxShadow: "0 20px 60px rgba(0, 0, 0, 0.45)",
							}}
						/>
					</div>
				</div>
			)}
		</div>
	)
}
