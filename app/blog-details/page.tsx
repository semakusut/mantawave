'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { slider1, slider5 } from '@/utils/swiperOptions'

const sidebarCategories = ["Kabar Studio", "Tips Recording", "Mixing & Mastering", "Ulasan Gear & Backline", "Live Session", "Aransemen & Latihan", "Rilisan Band Partner"]
const sidebarLatest = [
	{ img: "img-10.png", title: "Checklist pra-produksi band sebelum masuk ruang rekaman" },
	{ img: "img-11.png", title: "5 hal yang wajib dicek sebelum band masuk shift tracking drum" },
	{ img: "img-12.png", title: "Panduan menyiapkan setlist live session 4K dalam satu hari" },
	{ img: "img-13.png", title: "Cara mengatur posisi ampli supaya vokal tidak tenggelam" },
	{ img: "img-14.png", title: "Standar loudness Spotify & Apple Music yang wajib diketahui" },
]
const popularTags = ["Recording", "Rehearsal", "Mixing", "Mastering", "Live Session", "Drum Tracking", "Ampli Tabung", "Indie Band", "Akustik"]

export default function BlogDetails() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* page header */}
				<section className="page-header position-relative overflow-hidden">
					<div className="container pt-160 pb-160 position-relative z-1">
						<h1 className="mb-3 text-uppercase">Jurnal Studio</h1>
						<div className="d-flex align-items-center flex-wrap">
							<Link href="/" className="text-secondary">Beranda</Link>
							<div className="align-items-center d-flex">
								<span className="mx-2 line-soft bg-secondary" />
								<Link href="/blog-list" className="text-secondary">Jurnal Studio</Link>
							</div>
							<span className="mx-2 line-soft bg-primary" />
							<Link href="#" className="text-primary">Checklist Pra-Produksi Rekaman</Link>
						</div>
					</div>
					<div className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0" data-background="assets/imgs/page-header/img-bg-8.png" />
				</section>
				{/* blog-details */}
				<section className="section-blog-details section-padding pt-80 pb-130">
					<div className="container">
						<div className="row">
							<div className="col-lg-9 pb-5">
								<div className="bg-primary text-dark rounded-1 px-3 py-2 fs-8 d-inline-block fw-bold mb-3">Recording</div>
								<h1>Checklist pra-produksi band sebelum masuk ruang rekaman agar hemat shift</h1>
								<div className="d-flex flex-wrap gap-3 mb-3">
									<Link href="/blog-list" className="text-secondary border-end border-secondary pe-3 fs-7">
										<i className="bi-bookmark-fill text-primary me-2" />
										Tips Recording
									</Link>
									<Link href="/blog-list" className="text-secondary border-end border-secondary pe-3 fs-7">
										<i className="bi-stopwatch-fill text-primary me-2" />
										18 November 2026
									</Link>
									<Link href="/blog-list" className="text-secondary fs-7">
										<i className="bi-person-fill  text-primary me-2" />
										Raka Pratama
									</Link>
								</div>
							</div>
						</div>
						<div className="row mt-80">
							{/* blog */}
							<div className="col-lg-9 pe-lg-8">
								<Swiper {...slider1} className="swiper slider-1">
									<div className="swiper-wrapper z-1">
										<SwiperSlide><img src="/assets/imgs/blog/blog-details/img-1.png" alt="sesi rekaman 1" /></SwiperSlide>
										<SwiperSlide><img src="/assets/imgs/blog/blog-details/img-1.png" alt="sesi rekaman 2" /></SwiperSlide>
										<SwiperSlide><img src="/assets/imgs/blog/blog-details/img-1.png" alt="sesi rekaman 3" /></SwiperSlide>
									</div>
									<div className="swiper-button-prev bg-primary border-0 rounded-2 d-none d-md-flex">
										<i className="bi bi-caret-left-fill text-dark" />
									</div>
									<div className="swiper-button-next bg-primary border-0 rounded-2 d-none d-md-flex">
										<i className="bi bi-caret-right-fill text-dark" />
									</div>
								</Swiper>
								<div className="d-flex flex-column gap-3 mt-4">
									<p className="fs-18">Banyak band menghabiskan setengah waktu shift rekaman hanya untuk mengutak-atik struktur lagu atau mengganti senar yang sudah mati. Padahal, persiapan pra-produksi yang rapi di ruang latihan dapat membuat sesi tracking jauh lebih hemat dan hasilnya jauh lebih bertenaga.</p>
									<h6>1. Kunci Tempo &amp; Struktur Aransemen</h6>
									<p>Sebelum menyentuh Room B, pastikan semua personel sudah hafal <span className="text-primary">tempo (BPM)</span> dan perubahan ketukan di setiap lagu. Latih seluruh lagu menggunakan metronom minimal dua kali di sesi rehearsal agar drummer dan bassis langsung rapat sejak take pertama.</p>
									<div className="d-md-flex bg-black-2 border-bottom border-primary border-4 p-lg-6 p-md-5 p-4">
										<div className="pe-5 pb-md-0 pb-3">
											<svg xmlns="http://www.w3.org/2000/svg" width={60} height={60} viewBox="0 0 60 60" fill="none">
												<path d="M0 37.4881H15.252L10.257 47.7223V52.548L28.188 37.4881V9.30005H0L0 37.4881Z" fill="#005BAC" />
												<path d="M36.9902 14.6172V37.488H49.3646L45.311 45.792V49.7058L59.8592 37.488V14.6172H36.9902Z" fill="#005BAC" />
											</svg>
										</div>
										<div>
											<p>Rekaman yang bagus tidak pernah dimulai di tahap mixing. Semuanya ditentukan oleh seberapa siap performa band, kondisi instrumen yang prima, dan ketepatan pemilihan mikrofon di hari tracking.</p>
											<p className="text-primary mb-0">-- Raka Pratama, Head Audio Engineer MantaWave</p>
										</div>
									</div>
									<p>Pastikan juga bagian bridge, fill drum, dan harmoni vokal sudah disepakati bersama sebelum masuk studio supaya energi band tidak habis untuk berdebat di control room.</p>
									<div className="d-flex flex-wrap flex-lg-nowrap gap-3 justify-content-center">
										<img src="/assets/imgs/blog/blog-details/img-2.png" alt="setup drum" />
										<img src="/assets/imgs/blog/blog-details/img-3.png" alt="setup gitar" />
										<img src="/assets/imgs/blog/blog-details/img-4.png" alt="control room" />
									</div>
									<h6>2. Perawatan Instrumen H-2 Sebelum Shift</h6>
									<p>Ganti senar gitar dan bass minimal <span className="text-primary">2 hari sebelum rekaman</span> agar intonasi sudah stabil dan tidak mudah fals saat ditarik. Untuk gitaris yang memakai pedalboard, cek seluruh kabel patch dan power supply untuk menghindari noise dengung di sinyal ampli.</p>
									<h6>3. Siapkan 2–3 Lagu Referensi Sound</h6>
									<p>Bawa daftar referensi lagu dengan warna drum, distorsi gitar, dan karakter ruang vokal yang mendekati selera bandmu. Referensi membantu <span className="text-primary">sound engineer</span> menentukan pilihan preamp, kabinet, dan mikrofon jauh lebih cepat saat soundcheck.</p>
									<h6>4. Jaga Stamina &amp; Istirahat Cukup</h6>
									<p>Rekaman multitrack menuntut fokus tinggi, terutama untuk vokalis dan drummer. Hindari begadang tepat sebelum hari tracking dan manfaatkan lounge MantaWave untuk jeda singkat setiap 90 menit agar telinga tetap segar.</p>
									<h6>Penutup</h6>
									<p>Dengan checklist sederhana ini, satu shift 6 jam di Room B Wave Control cukup untuk merekam 2–3 lagu dengan hasil raw track yang bersih dan siap masuk tahap mixing.</p>
									<div className="d-flex flex-wrap gap-3 align-items-center justify-content-between mt-5 py-4 border-top border-bottom border-4 border-black-2">
										<div className="d-flex flex-wrap gap-3">
											<Link href="/blog-list" className="border border-secondary btn btn-outline-primary rounded-1 px-3 py-2 fs-8"> Recording </Link>
											<Link href="/blog-list" className="border border-secondary btn btn-outline-primary rounded-1 px-3 py-2 fs-8"> Pra-Produksi </Link>
											<Link href="/blog-list" className="border border-secondary btn btn-outline-primary rounded-1 px-3 py-2 fs-8"> Mixing </Link>
											<Link href="/blog-list" className="border border-secondary btn btn-outline-primary rounded-1 px-3 py-2 fs-8"> Tips Band </Link>
										</div>
										<div className="d-flex align-items-center ms-2">
											<p className="fs-8 text-white mb-0">Bagikan</p>
											<div className="d-flex social-icons">
												<a href="https://instagram.com" target="_blank" rel="noreferrer" className="icon-shape icon-md bg-black-1"><i className="bi bi-instagram text-white" /></a>
												<a href="https://x.com" target="_blank" rel="noreferrer" className="icon-shape icon-md bg-black-1"><i className="bi bi-twitter-x text-white" /></a>
												<a href="https://spotify.com" target="_blank" rel="noreferrer" className="icon-shape icon-md bg-black-1"><i className="bi bi-spotify text-white" /></a>
												<a href="https://youtube.com" target="_blank" rel="noreferrer" className="icon-shape icon-md bg-black-1"><i className="bi bi-youtube text-white" /></a>
											</div>
										</div>
									</div>
									<div className="d-flex gap-5 px-lg-10 border-bottom border-black-2 border-4 pb-7 pt-4">
										<div className="text-end w-50">
											<Link className="fs-6 border-0 bg-black-1" href="/blog-list" aria-label="Artikel sebelumnya">
												<i className="bi bi-caret-left-fill text-primary" />
												<span className="fs-8 text-white ms-2 fw-medium">Artikel Sebelumnya</span>
											</Link>
											<h6 className="text-end mt-3 mb-0 d-none d-md-block">Cara menjaga kick drum dan bass tetap padat di Spotify</h6>
										</div>
										<div className="text-start w-50">
											<Link className="fs-6 border-0 bg-black-1" href="/blog-list" aria-label="Artikel berikutnya">
												<span className="fs-8 text-nowrap text-white me-2 fw-medium">Artikel Berikutnya</span>
												<i className="bi bi-caret-right-fill text-primary" />
											</Link>
											<h6 className="text-start mt-3 mb-0 d-none d-md-block">Panduan menyiapkan setlist live session 4K dalam satu shift</h6>
										</div>
									</div>
									<h3 className="mt-8 wow img-custom-anim-left">3 Komentar</h3>
									<div className="d-flex align-items-start pt-3 wow img-custom-anim-top">
										<img className="me-4 w-md-auto w-75" src="/assets/imgs/blog/blog-details/avatar-1.png" alt="komentar 1" />
										<div>
											<div className="d-flex flex-md-row flex-column align-items-md-center">
												<h6 className="mb-0">Bagas Mahendra</h6>
												<p className="fw-regular mb-0 ms-md-2 fs-8">19 November 2026</p>
											</div>
											<p className="py-3">Poin ganti senar H-2 itu bener banget! Kemarin band kami coba terapkan sebelum tracking di Room B dan hasilnya jauh lebih cepat selesai.</p>
											<Link href="#comment-form" className="d-flex align-items-center d-inline-flex mb-8">
												<span className="text-primary fw-semibold fs-7"> Balas </span>
											</Link>
										</div>
									</div>
									<div className="d-flex align-items-start pt-6 ms-md-10 ms-5 wow img-custom-anim-top">
										<img className="me-4 w-md-auto w-75" src="/assets/imgs/blog/blog-details/avatar-2.png" alt="komentar 2" />
										<div>
											<div className="d-flex flex-md-row flex-column align-items-md-center">
												<h6 className="mb-0">Dimas Nugroho</h6>
												<p className="fw-regular mb-0 ms-md-2 fs-8">19 November 2026</p>
											</div>
											<p className="py-3">Mantap Gas! Apalagi kalau sudah latihan pakai click track dari awal, sesi editing drum bisa jauh lebih ringkas dan natural.</p>
											<Link href="#comment-form" className="d-flex align-items-center d-inline-flex mb-8">
												<span className="text-primary fw-semibold fs-7"> Balas </span>
											</Link>
										</div>
									</div>
									<div className="d-flex align-items-start pt-6 pb-5 wow img-custom-anim-top border-bottom border-black-2 border-4">
										<img className="me-4 w-md-auto w-75" src="/assets/imgs/blog/blog-details/avatar-3.png" alt="komentar 3" />
										<div>
											<div className="d-flex flex-md-row flex-column align-items-md-center">
												<h6 className="mb-0">Alya Prameswari</h6>
												<p className="fw-regular mb-0 ms-md-2 fs-8">20 November 2026</p>
											</div>
											<p className="py-3">Artikelnya ngebantu banget buat band yang baru pertama kali mau rekaman EP. Minggu depan kami booking buat pra-produksi ya!</p>
											<Link href="#comment-form" className="d-flex align-items-center d-inline-flex mb-8">
												<span className="text-primary fw-semibold fs-7"> Balas </span>
											</Link>
										</div>
									</div>
									<div id="comment-form" className="d-flex flex-column">
										<h3 className="mt-7 mb-2">Tulis Komentar</h3>
										<p className="pb-3">Alamat emailmu tidak akan dipublikasikan.&nbsp;Kolom wajib ditandai&nbsp;*</p>
									</div>
									<form action="#">
										<div className="row g-3">
											<div className="col-12"><textarea className="form-control rounded-0" id="message" name="message" placeholder="Tulis komentarmu..." aria-label="komentar" /></div>
											<div className="col-md-4"><input type="text" className="form-control rounded-0" id="name" name="name" placeholder="Nama *" aria-label="nama" /></div>
											<div className="col-md-4"><input type="text" className="form-control rounded-0" id="email" name="email" placeholder="Email *" aria-label="email" /></div>
											<div className="col-md-4"><input type="text" className="form-control rounded-0" id="Website" name="Website" placeholder="Link Band / Spotify" aria-label="website" /></div>
											<div className="col-12">
												<div className="form-check mt-3">
													<input className="form-check-input" type="checkbox" id="General" />
													<label className="form-check-label text-secondary" htmlFor="General"> Simpan nama dan email saya di browser ini untuk komentar berikutnya. </label>
												</div>
											</div>
											<div className="col-12">
												<button type="submit" className="btn btn-primary mt-3">
													Kirim Komentar
													<i className="ri-arrow-right-up-line" />
												</button>
											</div>
										</div>
									</form>
								</div>
							</div>
							{/* sidebar */}
							<div className="col-lg-3 d-flex flex-column gap-4 mt-lg-0 mt-8">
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
