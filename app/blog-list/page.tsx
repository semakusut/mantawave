'use client'
import { Swiper, SwiperSlide } from "swiper/react"
import Layout from "@/components/layout/Layout"
import BookingFormKkp from "@/components/sections/BookingFormKkp"
import { slider5, slider6 } from '@/utils/swiperOptions'
import Link from "next/link"

const topicCards = [
	{ icon: "icon-1.svg", label: "Kabar Studio" },
	{ icon: "icon-2.svg", label: "Rilisan Band" },
	{ icon: "icon-3.svg", label: "Tips Recording" },
	{ icon: "icon-4.svg", label: "Mixing & Master" },
	{ icon: "icon-5.svg", label: "Ulasan Gear" },
	{ icon: "icon-6.svg", label: "Live Session" },
	{ icon: "icon-7.svg", label: "Akustik Ruang" },
	{ icon: "icon-8.svg", label: "Profil Band" },
	{ icon: "icon-1.svg", label: "Kabar Studio" },
	{ icon: "icon-2.svg", label: "Rilisan Band" },
]

const gridArticles = [
	{ img: "img-2.png", cat: "Recording", date: "15 November 2026", title: "5 hal yang wajib dicek sebelum band masuk shift tracking drum", desc: "Mulai dari kondisi drumhead, tuning snare, hingga klik tempo agar satu shift 6 jam cukup untuk 3 lagu." },
	{ img: "img-3.png", cat: "Latihan", date: "08 November 2026", title: "Cara mengatur posisi ampli saat latihan supaya suara vokal tidak tenggelam", desc: "Trik sederhana memiringkan kabinet gitar dan menjaga dinamika pukulan drum di ruang akustik tertutup." },
	{ img: "img-4.png", cat: "Mixing", date: "01 November 2026", title: "Analog outboard vs plugin DAW: kapan band butuh keduanya?", desc: "Memahami karakter preamp Neve, kompresor bus, dan fleksibilitas automasi digital untuk rilisan indie." },
	{ img: "img-5.png", cat: "Live Session", date: "24 Oktober 2026", title: "Panduan menyiapkan setlist live session 4K dalam satu hari produksi", desc: "Dari blocking kamera, pemilihan warna lighting, sampai pemisahan jalur audio multitrack di Deep Stage." },
	{ img: "img-6.png", cat: "Gear", date: "17 Oktober 2026", title: "Memilih mikrofon vokal: Neumann U87, SM7B, atau kondensor ribbon?", desc: "Kenali karakter tiap mikrofon agar warna suara vokalis langsung menonjol tanpa EQ berlebihan." },
	{ img: "img-7.png", cat: "Rilisan", date: "10 Oktober 2026", title: "Standar loudness Spotify & Apple Music 2026 yang wajib musisi tahu", desc: "Kenapa terlalu keras justru membuat lagumu terasa datar dan bagaimana mastering menjaga punch tetap utuh." },
	{ img: "img-8.png", cat: "Aransemen", date: "02 Oktober 2026", title: "Pentingnya sesi pra-produksi sebelum merekam EP perdana bandmu", desc: "Membedah struktur lagu, harmoni backing vocal, dan transisi tempo sebelum menyentuh tombol record." },
	{ img: "img-9.png", cat: "Panggung", date: "25 September 2026", title: "Menyiapkan sequencer dan in-ear monitor untuk band modern", desc: "Alur routing click track dan backing stems dari studio latihan hingga siap dibawa ke panggung festival." },
]

const sidebarCategories = ["Kabar Studio", "Tips Recording", "Mixing & Mastering", "Ulasan Gear & Backline", "Live Session", "Aransemen & Latihan", "Rilisan Band Partner"]
const sidebarLatest = [
	{ img: "img-10.png", title: "Checklist pra-produksi band sebelum masuk ruang rekaman" },
	{ img: "img-11.png", title: "5 hal yang wajib dicek sebelum band masuk shift tracking drum" },
	{ img: "img-12.png", title: "Panduan menyiapkan setlist live session 4K dalam satu hari" },
	{ img: "img-13.png", title: "Cara mengatur posisi ampli supaya vokal tidak tenggelam" },
	{ img: "img-14.png", title: "Standar loudness Spotify & Apple Music yang wajib diketahui" },
]
const popularTags = ["Recording", "Rehearsal", "Mixing", "Mastering", "Live Session", "Drum Tracking", "Ampli Tabung", "Indie Band", "Akustik"]

export default function BlogList() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* page header */}
				<section className="page-header position-relative overflow-hidden">
					<div className="container pt-160 pb-160 position-relative z-1">
						<h1 className="mb-3 text-uppercase">Jurnal &amp; Tips Studio</h1>
						<div className="d-flex align-items-center flex-wrap">
							<Link href="/" className="text-secondary">Beranda</Link>
							<div className="align-items-center d-none">
								<span className="mx-2 line-soft bg-secondary" />
								<Link href="#" className="text-secondary" />
							</div>
							<span className="mx-2 line-soft bg-primary" />
							<Link href="#" className="text-primary">Jurnal Studio</Link>
						</div>
					</div>
					<div className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0" data-background="assets/imgs/page-header/img-bg-7.png" />
				</section>
				{/* blog-list */}
				<section className="section-blog-list section-padding pt-80 pb-130">
					<div className="container">
						<div className="row">
							<div className="col-lg-8 pb-5">
								<h4 className="ds-xs-4">Tingkatkan <span className="text-secondary">Sound Bandmu:</span> Catatan <span className="text-secondary">Recording, Gear,</span> dan Budaya Musik</h4>
							</div>
							<div className="col-lg-11">
								<Swiper {...slider6} className="swiper slider-6">
									<div className="swiper-wrapper z-1">
										{topicCards.map((item, idx) => (
											<SwiperSlide key={idx}>
												<Link href="/blog-details" className="card-category d-block p-3 pe-5 bg-black-2 border-bottom border-secondary border-4">
													<img src={`/assets/imgs/blog/blog-list/${item.icon}`} alt={item.label} />
													<p className="text-white mb-0 mt-2">{item.label}</p>
												</Link>
											</SwiperSlide>
										))}
									</div>
								</Swiper>
							</div>
							<div className="col-1 position-relative d-none d-lg-block">
								<div className="position-relative mt-6">
									<div className="swiper-button-next bg-black-2 border-0 rounded-2">
										<i className="bi bi-caret-right-fill" />
									</div>
								</div>
							</div>
						</div>
						<div className="row mt-80">
							{/* blog */}
							<div className="col-lg-9 pe-lg-8">
								<div className="card-careers mb-5">
									<div className="d-flex flex-column gap-4">
										<Link href="/blog-details" className="zoom-img overflow-hidden">
											<img src="/assets/imgs/blog/blog-list/img-1.png" alt="checklist rekaman band" />
										</Link>
										<div className="card-content ">
											<h4 className="mb-3">
												<Link href="/blog-details">
													Checklist pra-produksi band sebelum masuk ruang rekaman <br />
													agar hemat shift dan maksimal
												</Link>
											</h4>
											<div className="d-flex flex-wrap gap-3 mb-3">
												<Link href="/blog-details" className="text-secondary border-end border-secondary pe-2 fs-7">
													<i className="bi-bookmark-fill text-primary me-2" />
													Recording
												</Link>
												<Link href="/blog-details" className="text-secondary border-end border-secondary pe-2 fs-7">
													<i className="bi-stopwatch-fill text-primary me-2" />
													18 November 2026
												</Link>
												<Link href="/blog-details" className="text-secondary fs-7">
													<i className="bi-person-fill  text-primary me-2" />
													Raka Pratama
												</Link>
											</div>
											<p>
												Persiapan yang matang sebelum masuk Room B bisa memangkas waktu tracking hingga 40%. <br />
												Simak panduan lengkap dari head engineer MantaWave soal tempo, senar baru, hingga referensi mix.
											</p>
											<Link href="/blog-details" className="btn btn-sm btn-primary mt-3">
												Baca selengkapnya
												<svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 28 28" fill="none">
													<path d="M18.6714 10.9832L8.63038 21.0243L6.98047 19.3744L17.0215 9.33333H8.17142V7H21.0047V19.8333H18.6714V10.9832Z" fill="#FFFFFF" />
												</svg>
											</Link>
										</div>
									</div>
								</div>
								<div className="row mt-6">
									{gridArticles.map((art, idx) => (
										<div key={idx} className="card-careers col-md-6 mb-5">
											<div className="d-flex flex-column gap-4">
												<Link href="/blog-details" className="zoom-img overflow-hidden">
													<img className="w-100" src={`/assets/imgs/blog/blog-list/${art.img}`} alt={art.title} />
												</Link>
												<div className="card-content ">
													<h5 className="mb-3"><Link href="/blog-details">{art.title}</Link> </h5>
													<div className="d-flex flex-wrap gap-3 mb-4">
														<Link href="/blog-details" className="text-secondary border-end border-secondary pe-2 fs-7">
															<i className="bi-bookmark-fill text-primary me-2" />
															{art.cat}
														</Link>
														<Link href="/blog-details" className="text-secondary pe-2 fs-7">
															<i className="bi-stopwatch-fill text-primary me-2" />
															{art.date}
														</Link>
													</div>
													<p>{art.desc}</p>
												</div>
											</div>
										</div>
									))}
								</div>
								{/* pagination */}
								<div className="d-flex justify-content-start align-items-center mb-lg-0 mb-8 mt-4">
									<nav aria-label="Navigasi halaman artikel">
										<ul className="pagination gap-2">
											<li className="page-item"><Link className="icon-lg fs-5 page-link pagination_item border-0 rounded-2 icon-shape fw-regular" href="#" aria-label="Sebelumnya"><i className="bi bi-caret-left-fill" /></Link></li>
											<li className="page-item"><Link className="icon-lg fs-5 page-link pagination_item border-0 active rounded-2 icon-shape fw-regular" href="#">1</Link></li>
											<li className="page-item"><Link className="icon-lg fs-5 page-link pagination_item border-0 rounded-2 icon-shape fw-regular" href="#">2</Link></li>
											<li className="page-item"><Link className="icon-lg fs-5 page-link pagination_item border-0 rounded-2 icon-shape fw-regular" href="#">3</Link></li>
											<li className="page-item"><Link className="icon-lg fs-5 page-link pagination_item border-0 rounded-2 icon-shape fw-regular" href="#" aria-label="Berikutnya"><i className="bi bi-caret-right-fill" /></Link></li>
										</ul>
									</nav>
								</div>
							</div>
							{/* sidebar */}
							<div className="col-lg-3 d-flex flex-column gap-4">
								<div className="bg-black-2 p-6 mb-md-4 mb-lg-0 mb-0">
									<h5>Cari Artikel</h5>
									<form className="input-group mt-3" data-aos="zoom-in">
										<input type="text" id="input-search" className="form-control height-42 border border-end-0 rounded-0 border-secondary" placeholder="Kata kunci..." aria-label="Kata kunci" />
										<button className="border border-start-0 border-secondary bg-black-2 px-3" id="button-search">
											<i className="bi bi-search text-primary" />
										</button>
									</form>
								</div>
								<div className="bg-black-2 p-6 mb-md-4 mb-lg-0 mb-0">
									<h5>Kategori</h5>
									<div className="d-flex flex-column gap-3 mt-5">
										{sidebarCategories.map((cat, idx) => (
											<Link key={idx} href="/blog-list" className="d-flex align-items-center gap-3">
												<div className="icon-shape icon-18 bg-primary">
													<svg xmlns="http://www.w3.org/2000/svg" width={8} height={8} viewBox="0 0 8 8" fill="none">
														<path fillRule="evenodd" clipRule="evenodd" d="M0 4.00002C0 3.86741 0.0526785 3.74024 0.146447 3.64647C0.240215 3.5527 0.367392 3.50002 0.5 3.50002H6.293L4.146 1.35402C4.05211 1.26013 3.99937 1.1328 3.99937 1.00002C3.99937 0.867246 4.05211 0.739908 4.146 0.646021C4.23989 0.552135 4.36722 0.49939 4.5 0.49939C4.63278 0.49939 4.76011 0.552135 4.854 0.646021L7.854 3.64602C7.90056 3.69247 7.93751 3.74764 7.96271 3.80839C7.98792 3.86913 8.00089 3.93425 8.00089 4.00002C8.00089 4.06579 7.98792 4.13091 7.96271 4.19165C7.93751 4.2524 7.90056 4.30758 7.854 4.35402L4.854 7.35402C4.76011 7.44791 4.63278 7.50065 4.5 7.50065C4.36722 7.50065 4.23989 7.44791 4.146 7.35402C4.05211 7.26013 3.99937 7.1328 3.99937 7.00002C3.99937 6.86725 4.05211 6.73991 4.146 6.64602L6.293 4.50002H0.5C0.367392 4.50002 0.240215 4.44734 0.146447 4.35358C0.0526785 4.25981 0 4.13263 0 4.00002Z" fill="#FFFFFF" />
													</svg>
												</div>
												{cat}
											</Link>
										))}
									</div>
								</div>
								<div className="bg-black-2 p-6 mb-md-4 mb-lg-0 mb-0">
									<h5>Artikel Terbaru</h5>
									<div className="d-flex flex-column gap-3 mt-5">
										{sidebarLatest.map((item, idx) => (
											<Link key={idx} href="/blog-details" className="d-flex align-items-center gap-3 text-white fs-8">
												<img src={`/assets/imgs/blog/blog-list/${item.img}`} alt={item.title} />
												{item.title}
											</Link>
										))}
									</div>
								</div>
								<div className="bg-black-2 p-6 mb-md-4 mb-lg-0 mb-0">
									<h5>Tag Populer</h5>
									<div className="d-flex flex-wrap gap-3 mt-5">
										{popularTags.map((tag, idx) => (
											<Link key={idx} href="/blog-list" className="border border-secondary btn btn-outline-primary rounded-1 px-3 py-2 fs-8"> {tag} </Link>
										))}
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* Booking ASN KKP */}
				<BookingFormKkp />
				{/* Insta 1 */}
				<div className="section-insta-1 position-relative">
					<div className="position-relative z-0">
						<Swiper {...slider5} className="swiper slider-5">
							<div className="swiper-wrapper z-1">
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-2.png" alt="mantawave 1" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-3.png" alt="mantawave 2" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-4.png" alt="mantawave 3" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-2.png" alt="mantawave 4" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-3.png" alt="mantawave 5" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-4.png" alt="mantawave 6" /></SwiperSlide>
							</div>
						</Swiper>
						<div className="position-absolute top-50 start-50 translate-middle z-2">
							<a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="btn btn-primary">
								<i className="bi bi-instagram me-1" />
								Cerita di Instagram
							</a>
						</div>
					</div>
				</div>

			</Layout >
		</>
	)
}
