'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { GiatPost } from "@/utils/giat"

const CATEGORIES = ["Semua Giat", "Band & Musik", "Acara KKP", "Olahraga & Gym", "Billiard"] as const

export default function GiatPage() {
	const [posts, setPosts] = useState<GiatPost[]>([])
	const [loading, setLoading] = useState(true)
	const [selectedCat, setSelectedCat] = useState<string>("Semua Giat")
	const [query, setQuery] = useState<string>("")
	const [activePost, setActivePost] = useState<GiatPost | null>(null)

	useEffect(() => {
		fetch("/api/giat", { cache: "no-store" })
			.then((r) => (r.ok ? r.json() : { posts: [] }))
			.then((j) => setPosts(j.posts ?? []))
			.catch(() => setPosts([]))
			.finally(() => setLoading(false))
	}, [])

	useEffect(() => {
		if (!activePost) return
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setActivePost(null)
		}
		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [activePost])

	const filteredPosts = useMemo(() => {
		const q = query.trim().toLowerCase()
		return posts.filter((p) => {
			const matchCat = selectedCat === "Semua Giat" || p.category === selectedCat
			const matchQ =
				!q ||
				p.title.toLowerCase().includes(q) ||
				p.summary.toLowerCase().includes(q) ||
				p.unitAuthor.toLowerCase().includes(q) ||
				p.tags.some((t) => t.toLowerCase().includes(q))
			return matchCat && matchQ
		})
	}, [posts, selectedCat, query])

	return (
		<Layout headerStyle={1} footerStyle={1}>
			{/* Page Header Biru KKP */}
			<section className="page-header position-relative overflow-hidden">
				<div className="container kkp-page-header-inner position-relative z-1">
					<div className="d-flex align-items-center justify-content-center mb-3">
						<span className="line-gradient" />
						<span className="text-uppercase fw-bold text-primary mx-3 fs-8">
							Dokumentasi &amp; Kegiatan Pegawai
						</span>
						<span className="line-gradient-reverse" />
					</div>
					<h1 className="mb-3 text-uppercase">Giat ASN KKP</h1>
					<p className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.9)", maxWidth: "660px" }}>
						Liputan kegiatan latihan band, rekaman, live session, olahraga, hingga turnamen persahabatan pegawai di lingkungan Kompleks Gedung Mina Bahari.
					</p>
					<div className="d-flex align-items-center justify-content-center flex-wrap">
						<Link href="/" className="text-secondary">Beranda</Link>
						<span className="mx-2 line-soft bg-primary" />
						<span className="text-primary">Giat</span>
					</div>
				</div>
				<div
					className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0"
					style={{ backgroundImage: "url(/assets/imgs/facilities/mantastudio.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
				/>
			</section>

			{/* Filter & Daftar Postingan Giat */}
			<section className="section-padding bg-black-1">
				<div className="container">
					{/* Filter bar */}
					<div className="p-4 rounded-4 bg-black-2 border border-primary border-opacity-25 mb-6">
						<div className="row g-3 align-items-center justify-content-between">
							<div className="col-lg-8">
								<div className="d-flex flex-wrap gap-2">
									{CATEGORIES.map((cat) => (
										<button
											key={cat}
											type="button"
											onClick={() => setSelectedCat(cat)}
											className={`btn btn-sm px-3 py-2 rounded-pill ${
												selectedCat === cat ? "btn-primary" : "filter-btn"
											}`}
										>
											{cat}
										</button>
									))}
								</div>
							</div>
							<div className="col-lg-4">
								<div className="position-relative">
									<input
										type="search"
										value={query}
										onChange={(e) => setQuery(e.target.value)}
										placeholder="Cari giat, band, atau unit kerja..."
										aria-label="Cari postingan giat"
										className="form-control rounded-pill py-2 px-4"
										style={{ minHeight: "42px", fontSize: "0.9rem" }}
									/>
								</div>
							</div>
						</div>
					</div>

					{/* Grid Postingan Giat */}
					{loading ? (
						<div className="p-5 text-center rounded-4 bg-black-2 border border-primary border-opacity-25">
							<p className="text-secondary fs-7 mb-0">Memuat dokumentasi kegiatan…</p>
						</div>
					) : posts.length === 0 ? (
						<div className="p-5 text-center rounded-4 bg-black-2 border border-primary border-opacity-25">
							<h5 className="mb-2">Belum ada dokumentasi kegiatan</h5>
							<p className="text-secondary fs-7 mb-0">
								Dokumentasi kegiatan pegawai KKP akan tampil di halaman ini setelah diterbitkan oleh Biro Umum.
							</p>
						</div>
					) : filteredPosts.length === 0 ? (
						<div className="p-5 text-center rounded-4 bg-black-2 border border-primary border-opacity-25">
							<h5 className="mb-2">Belum ada postingan yang cocok</h5>
							<p className="text-secondary fs-7 mb-3">Coba pilih kategori lain atau kosongkan kata kunci pencarian.</p>
							<button
								type="button"
								className="btn btn-outline-primary btn-sm px-4"
								onClick={() => {
									setSelectedCat("Semua Giat")
									setQuery("")
								}}
							>
								Tampilkan Semua Giat
							</button>
						</div>
					) : (
						<div className="row g-4">
							{filteredPosts.map((post) => (
								<div key={post.id} className="col-lg-4 col-md-6">
									<article className="giat-card h-100 d-flex flex-column rounded-4 overflow-hidden bg-black-1 border border-primary border-opacity-25 shadow-sm">
										<div className="position-relative" style={{ height: "210px", overflow: "hidden", backgroundColor: "#003b73" }}>
											<img
												src={post.image}
												alt={post.title}
												style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
											/>
											<span
												className="badge position-absolute top-0 start-0 m-3 px-3 py-2 fs-8"
												style={{ backgroundColor: "#005bac", color: "#ffffff" }}
											>
												{post.category}
											</span>
										</div>
										<div className="p-4 d-flex flex-column flex-grow-1">
											<div className="d-flex flex-wrap gap-3 fs-8 text-secondary mb-2">
												<span><i className="bi bi-calendar3 text-primary me-1" />{post.dateLabel}</span>
												<span><i className="bi bi-building text-primary me-1" />{post.unitAuthor}</span>
											</div>
											<h5 className="mb-2" style={{ fontSize: "1.05rem", lineHeight: 1.35 }}>
												{post.title}
											</h5>
											<p className="fs-7 text-secondary mb-3 flex-grow-1">{post.summary}</p>
											<div className="d-flex flex-wrap gap-1 mb-3">
												{post.tags.map((tag) => (
													<span key={tag} className="kkp-timeline-tag" style={{ fontSize: "0.72rem", padding: "3px 8px" }}>
														#{tag}
													</span>
												))}
											</div>
											<div className="pt-3 border-top border-primary border-opacity-10 d-flex justify-content-between align-items-center">
												<span className="fs-8 text-secondary">{post.participants}</span>
												<button
													type="button"
													className="btn btn-sm btn-outline-primary px-3 py-1"
													onClick={() => setActivePost(post)}
												>
													Baca Giat
												</button>
											</div>
										</div>
									</article>
								</div>
							))}
						</div>
					)}

				</div>
			</section>

			{/* Modal Baca Detail Giat */}
			{activePost && (
				<div
					className="kkp-modal-backdrop"
					role="dialog"
					aria-modal="true"
					aria-labelledby="giat-modal-title"
					onClick={() => setActivePost(null)}
				>
					<div className="kkp-modal-dialog" style={{ maxWidth: "740px", maxHeight: "90vh", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
						<div className="kkp-modal-hero">
							<img src={activePost.image} alt={activePost.title} />
							<span className="kkp-facility-badge">{activePost.category} &bull; {activePost.dateLabel}</span>
							<button
								type="button"
								className="kkp-modal-close"
								aria-label="Tutup detail giat"
								onClick={() => setActivePost(null)}
							>
								<i className="bi bi-x-lg" />
							</button>
						</div>
						<div className="p-4 p-md-5">
							<h3 id="giat-modal-title" className="mb-2">{activePost.title}</h3>
							<div className="d-flex flex-wrap gap-3 fs-8 text-secondary mb-3 pb-3 border-bottom border-primary border-opacity-10">
								<span><i className="bi bi-building text-primary me-1" /><strong>Pelaksana:</strong> {activePost.unitAuthor}</span>
								<span><i className="bi bi-geo-alt text-primary me-1" /><strong>Lokasi:</strong> {activePost.location}</span>
								<span><i className="bi bi-people text-primary me-1" /><strong>Peserta:</strong> {activePost.participants}</span>
							</div>
							{activePost.body.map((paragraph, idx) => (
								<p key={idx} className="fs-7 text-secondary mb-3">{paragraph}</p>
							))}
							<div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pt-3 border-top border-primary border-opacity-10">
								<div className="d-flex flex-wrap gap-2">
									{activePost.tags.map((tag) => (
										<span key={tag} className="kkp-timeline-tag">#{tag}</span>
									))}
								</div>
								<button type="button" className="btn btn-primary btn-sm px-4 py-2" onClick={() => setActivePost(null)}>
									Tutup
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</Layout>
	)
}
