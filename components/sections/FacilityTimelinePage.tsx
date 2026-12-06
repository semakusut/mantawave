'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { FACILITY_TIMELINE_LIST, FacilityTimelineData } from "@/utils/facilityTimelines"

interface FacilityTimelinePageProps {
	facility: FacilityTimelineData
}

export default function FacilityTimelinePage({ facility }: FacilityTimelinePageProps) {
	const timelineRef = useRef<HTMLDivElement | null>(null)
	const itemRefs = useRef<(HTMLDivElement | null)[]>([])
	const [progress, setProgress] = useState<number>(8)
	const [visibleSet, setVisibleSet] = useState<Set<number>>(() => new Set([0]))

	useEffect(() => {
		// Reset animasi setiap kali berpindah antar 3 halaman fasilitas
		setVisibleSet(new Set([0]))
		setProgress(8)

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const idxAttr = entry.target.getAttribute("data-milestone-idx")
						if (idxAttr !== null) {
							const idx = Number(idxAttr)
							setVisibleSet((prev) => {
								if (prev.has(idx)) return prev
								const next = new Set(prev)
								next.add(idx)
								return next
							})
						}
					}
				})
			},
			{ threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
		)

		itemRefs.current.forEach((el) => {
			if (el) observer.observe(el)
		})

		let rafId = 0
		const updateScrollProgress = () => {
			rafId = 0
			const container = timelineRef.current
			if (!container) return
			const rect = container.getBoundingClientRect()
			const viewportMid = window.innerHeight * 0.62
			const raw = ((viewportMid - rect.top) / Math.max(1, rect.height)) * 100
			const clamped = Math.max(6, Math.min(100, raw))
			setProgress(clamped)
		}

		const onScroll = () => {
			if (!rafId) {
				rafId = window.requestAnimationFrame(updateScrollProgress)
			}
		}

		updateScrollProgress()
		window.addEventListener("scroll", onScroll, { passive: true })
		window.addEventListener("resize", onScroll, { passive: true })

		return () => {
			observer.disconnect()
			window.removeEventListener("scroll", onScroll)
			window.removeEventListener("resize", onScroll)
			if (rafId) window.cancelAnimationFrame(rafId)
		}
	}, [facility.slug])

	return (
		<Layout headerStyle={1} footerStyle={1}>
			{/* Page Header Biru KKP */}
			<section className="page-header position-relative overflow-hidden">
				<div className="container kkp-page-header-inner position-relative z-1">
					<div className="d-flex align-items-center justify-content-center mb-3">
						<span className="line-gradient" />
						<span className="text-uppercase fw-bold text-primary mx-3 fs-8">
							Tentang Fasilitas &bull; Sejak {facility.foundedYear}
						</span>
						<span className="line-gradient-reverse" />
					</div>
					<h1 className="mb-3 text-uppercase">{facility.name}</h1>
					<p className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.9)", maxWidth: "660px" }}>
						{facility.heroSubtitle}
					</p>
					<div className="d-flex align-items-center justify-content-center flex-wrap mb-4">
						<Link href="/" className="text-secondary">Beranda</Link>
						<span className="mx-2 line-soft bg-secondary" />
						<span className="text-secondary">Tentang</span>
						<span className="mx-2 line-soft bg-primary" />
						<span className="text-primary">{facility.name}</span>
					</div>
					{/* Quick Switcher antar 3 Halaman Tentang */}
					<div className="d-flex flex-wrap justify-content-center gap-2 pt-1">
						{FACILITY_TIMELINE_LIST.map((item) => {
							const isActive = item.slug === facility.slug
							return (
								<Link
									key={item.slug}
									href={`/tentang/${item.slug}`}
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

			{/* Ringkasan Latar Belakang & Alasan Berdiri */}
			<section className="py-5 bg-black-2 border-bottom border-primary border-opacity-10">
				<div className="container py-3">
					<div className="row g-4 align-items-center">
						<div className="col-lg-5">
							<div className="rounded-4 overflow-hidden border border-primary border-opacity-25 shadow-sm" style={{ height: "270px" }}>
								<img
									src={facility.image}
									alt={facility.name}
									style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
								/>
							</div>
						</div>
						<div className="col-lg-7">
							<span className="badge bg-primary text-dark px-3 py-2 mb-3">
								Latar Belakang &amp; Alasan Berdiri
							</span>
							<h3 className="mb-3">Mengapa {facility.name} Hadir di Gedung Mina Bahari?</h3>
							<p className="mb-4 text-secondary">{facility.foundingReason}</p>
							<div className="row g-3">
								{facility.stats.map((st, idx) => (
									<div key={idx} className="col-4">
										<div className="p-3 rounded-3 bg-black-1 border border-primary border-opacity-25 text-center">
											<div className="fs-5 fw-bold text-primary">{st.value}</div>
											<div className="fs-8 text-secondary">{st.label}</div>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Animated Scrolling Timeline */}
			<section className="section-padding bg-black-1">
				<div className="container">
					<div className="text-center mb-8">
						<div className="d-flex align-items-center justify-content-center mb-2">
							<span className="line-gradient" />
							<span className="text-uppercase fw-bold text-primary mx-3 fs-8">
								Lini Masa Sejarah {facility.name}
							</span>
							<span className="line-gradient-reverse" />
						</div>
						<h2 className="mb-2">Dari {facility.foundedYear} Hingga Kini</h2>
						<p className="text-secondary mb-0">
							Gulir ke bawah untuk mengikuti perjalanan berdirinya {facility.name} tahap demi tahap.
						</p>
					</div>

					<div className="kkp-timeline" ref={timelineRef}>
						{/* Garis latar belakang + garis progres biru KKP yang terisi saat scroll */}
						<div className="kkp-timeline-track" aria-hidden="true">
							<div
								className="kkp-timeline-progress"
								style={{ height: `${progress}%` }}
							/>
						</div>

						{facility.milestones.map((m, idx) => {
							const isLeft = idx % 2 === 0
							const isVisible = visibleSet.has(idx)
							const nodeThreshold = ((idx + 0.5) / facility.milestones.length) * 100
							const isReached = progress >= nodeThreshold - 8

							return (
								<div
									key={m.year + idx}
									ref={(el) => {
										itemRefs.current[idx] = el
									}}
									data-milestone-idx={idx}
									className={`kkp-timeline-item ${isLeft ? "is-left" : "is-right"} ${isVisible ? "is-visible" : ""}`}
								>
									{/* Titik penanda tahun pada garis tengah */}
									<div className={`kkp-timeline-node ${isReached ? "is-reached" : ""}`}>
										<span>{m.year}</span>
									</div>

									{/* Kartu Cerita Milestone */}
									<div className="kkp-timeline-card">
										<div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
											<span className="kkp-timeline-phase">{m.phase}</span>
											<span className="kkp-timeline-year-mobile">{m.year}</span>
										</div>
										<h4 className="mb-2" style={{ fontSize: "1.2rem" }}>{m.title}</h4>
										<p className="text-secondary fs-7 mb-3">{m.description}</p>
										<div className="d-flex flex-wrap gap-2">
											{m.highlights.map((hl, hIdx) => (
												<span key={hIdx} className="kkp-timeline-tag">
													<i className="bi bi-check2-circle me-1 text-primary" />
													{hl}
												</span>
											))}
										</div>
									</div>
								</div>
							)
						})}
					</div>

					{/* Kartu Penutup Akhir Timeline */}
					<div
						className="mt-8 p-5 rounded-4 text-center"
						style={{
							background: "linear-gradient(135deg, #003b73 0%, #005bac 100%)",
							color: "#ffffff",
						}}
					>
						<span
							className="badge px-3 py-2 mb-3"
							style={{ backgroundColor: "rgba(255,255,255,0.16)", color: "#ffffff" }}
						>
							{facility.location}
						</span>
						<h3 className="mb-2" style={{ color: "#ffffff" }}>{facility.closingTitle}</h3>
						<p className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.88)", maxWidth: "620px" }}>
							{facility.closingDesc}
						</p>
						<div className="d-flex flex-wrap justify-content-center gap-3">
							<Link
								href="/jadwal"
								className="btn px-4 py-2 fw-semibold"
								style={{ backgroundColor: "#ffffff", color: "#003b73" }}
							>
								<i className="bi bi-calendar-week me-2" />
								Lihat Jadwal Pemakaian
							</Link>
							<Link
								href="/contact"
								className="btn px-4 py-2 fw-semibold"
								style={{ backgroundColor: "transparent", color: "#ffffff", border: "1px solid rgba(255,255,255,0.65)" }}
							>
								Ajukan Booking ASN
								<i className="ri-arrow-right-up-line ms-1" />
							</Link>
						</div>
					</div>
				</div>
			</section>
		</Layout>
	)
}
