'use client'
import { Swiper, SwiperSlide } from "swiper/react"
import Layout from "@/components/layout/Layout"
import BookingFormKkp from "@/components/sections/BookingFormKkp"
import Testimonials3 from "@/components/sections/Testimonials3"
import Link from "next/link"
import { slider5 } from '@/utils/swiperOptions'

const recentProjects = [
	{ num: "01", title: "Room A — Manta Hall", img: "/assets/imgs/portfolio/portfolio-1/img-1.png", lines: ["VIP Rehearsal", "Marshall & Ampeg", "Drum Tama Starclassic"] },
	{ num: "02", title: "Room B — Wave Control", img: "/assets/imgs/portfolio/portfolio-1/img-2.png", lines: ["Recording 32-Ch", "Neve & API Preamp", "Mixing & Mastering"] },
	{ num: "03", title: "Room C — Deep Stage", img: "/assets/imgs/portfolio/portfolio-1/img-3.png", lines: ["Live Session 4K", "Lighting Panggung", "Audio Multitrack"] },
	{ num: "04", title: "Room D — Reef Booth", img: "/assets/imgs/portfolio/portfolio-1/img-4.png", lines: ["Vocal & Overdub", "Mic Neumann U87", "Akustik Dead Room"] },
]

export default function Services1() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* page header */}
				<section className="page-header position-relative overflow-hidden">
					<div className="container pt-160 pb-160 position-relative z-1">
						<h1 className="mb-3 text-uppercase">Layanan Studio</h1>
						<div className="d-flex align-items-center flex-wrap">
							<Link href="/" className="text-secondary">Beranda</Link>
							<div className="align-items-center d-none">
								<span className="mx-2 line-soft bg-secondary" />
								<Link href="/services-1" className="text-secondary">Layanan Studio</Link>
							</div>
							<span className="mx-2 line-soft bg-primary" />
							<Link href="#" className="text-primary">Layanan Studio</Link>
						</div>
					</div>
					<div className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0" data-background="assets/imgs/page-header/img-bg-1.png" />
				</section>
				{/* services-4 */}
				<section className="section-services-4 section-padding">
					<div className="container">
						<div className="row">
							<div className="position-relative z-1">
								<div className="col-lg-9 offset-lg-2 pe-lg-8 position-relative z-1 wow img-custom-anim-left">
									<h4 className="ds-xs-4 text-secondary">Di <span className="text-primary">MantaWave</span><span className="text-white">,</span> kami menghadirkan <span className="text-white">akustik presisi</span>, <span className="text-white">backline pro</span>, dan <span className="text-white">engineer berpengalaman</span> untuk setiap sesi. Baik latihan rutin, rekaman single, maupun live session, <span className="text-white">kami siap wujudkan sound terbaik bandmu</span>.</h4>
								</div>
								<div className="position-absolute top-50 start-0 translate-middle pe-10 pt-10 z-0 d-none d-lg-block">
									<img className="pe-10 pt-10 alltuchtopdown" src="/assets/imgs/services/services-4/figure.png" alt="mantawave audio" />
								</div>
							</div>
						</div>
					</div>
					<div className="container pt-10">
						<div className="card-scroll">
							<div className="cards">
								<div className="card-custom">
									<div className="card__inner">
										<div className="p-lg-7 p-md-5 p-4 row d-flex border border-primary bg-black-2 rounded-4">
											<div className="col-lg-7 d-flex align-items-start flex-column">
												<div className="pe-lg-7">
													<div className="d-flex align-items-center">
														<div className="rectangle" />
														<strong className="ms-3">Siap Colok, Langsung Jamming</strong>
													</div>
													<h2 className="mt-3 wow img-custom-anim-left">Studio Latihan Band</h2>
													<ul className="list-style ps-6 mt-5">
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Akustik Kedap &amp; Seimbang: <span className="text-secondary">Treatment panel absorber dan bass trap menjaga suara drum, gitar, dan vokal tetap jelas.</span></p>
														</li>
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Backline Standar Panggung: <span className="text-secondary">Ampli Marshall JCM, Fender Twin, Ampeg SVT, dan drum Tama Starclassic selalu disetel rutin.</span></p>
														</li>
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Rekam Latihan Instan: <span className="text-secondary">Tersedia fasilitas rekam stereo langsung ke USB/HP untuk evaluasi materi dan setlist band.</span></p>
														</li>
													</ul>
												</div>
												<Link href="/services-details" className="btn btn-outline-primary mt-lg-auto mt-3"> Selengkapnya </Link>
											</div>
											<div className="col-lg-5 px-lg-0">
												<div className="text-end mt-lg-0 mt-5 position-relative">
													<div className="zoom-img overflow-hidden rounded-4">
														<img className="w-100 w-lg-auto wow img-custom-anim-left" src="/assets/imgs/services/services-4/img-1.png" alt="studio latihan" />
													</div>
													<div className="d-flex align-items-center bg-black-1 px-5 py-3 rounded-4 ms-5 mb-4 position-absolute bottom-0 start-0">
														<h5 className="ds-5 text-primary">+4</h5>
														<p className="text-primary fw-semibold text-start ms-3 mb-0">
															Ruang <br className="d-block" />
															Akustik Pro
														</p>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
								<div className="card-custom">
									<div className="card__inner">
										<div className="p-lg-7 p-md-5 p-4 row d-flex border border-primary bg-black-2 rounded-4">
											<div className="col-lg-7 d-flex align-items-start flex-column">
												<div className="pe-lg-7">
													<div className="d-flex align-items-center">
														<div className="rectangle" />
														<strong className="ms-3">Tracking Jernih 32-Channel</strong>
													</div>
													<h2 className="mt-3 wow img-custom-anim-left">
														<Link href="/services-details">Rekaman Multitrack</Link>
													</h2>
													<ul className="list-style ps-6 mt-5">
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Live Tracking &amp; Overdub: <span className="text-secondary">Rekam satu band serentak untuk menjaga groove atau track per instrumen dengan isolasi rapat.</span></p>
														</li>
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Koleksi Mic &amp; Preamp Pro: <span className="text-secondary">Neumann U87, Shure SM7B, AKG C414, dipadukan preamp analog Neve dan API.</span></p>
														</li>
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Backup Cloud &amp; Stems: <span className="text-secondary">Semua file raw WAV 24-bit/48kHz tersimpan aman dan siap dikirim ke tim mixingmu.</span></p>
														</li>
													</ul>
												</div>
												<Link href="/services-details" className="btn btn-outline-primary mt-lg-auto mt-3"> Selengkapnya </Link>
											</div>
											<div className="col-lg-5 px-lg-0">
												<div className="text-end mt-lg-0 mt-5 position-relative">
													<div className="zoom-img overflow-hidden rounded-4">
														<img className="w-100 w-lg-auto wow img-custom-anim-left" src="/assets/imgs/services/services-4/img-2.png" alt="rekaman multitrack" />
													</div>
													<div className="d-flex align-items-center bg-primary px-5 py-3 rounded-4 mb-4 position-absolute bottom-0 end-0">
														<h5 className="ds-5 text-dark">+320</h5>
														<p className="text-dark fw-semibold text-start ms-3 mb-0">
															Lagu <br className="d-block" />
															Dirilis
														</p>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
								<div className="card-custom">
									<div className="card__inner">
										<div className="p-lg-7 p-md-5 p-4 row d-flex border border-primary bg-black-2 rounded-4">
											<div className="col-lg-7 d-flex align-items-start flex-column">
												<div className="pe-lg-7">
													<div className="d-flex align-items-center">
														<div className="rectangle" />
														<strong className="ms-3">Siap Bersaing di DSP</strong>
													</div>
													<h2 className="mt-3 wow img-custom-anim-left">
														<Link href="/services-details">Mixing &amp; Mastering</Link>
													</h2>
													<ul className="list-style ps-6 mt-5">
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Balancing &amp; Tone Shaping: <span className="text-secondary">Penataan ruang stereo, EQ, dan kompresi analog agar tiap instrumen punya tempat jelas.</span></p>
														</li>
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Standar Streaming &amp; Fisik: <span className="text-secondary">Mastering presisi untuk Spotify, Apple Music, YouTube, hingga master CD &amp; vinyl.</span></p>
														</li>
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Revisi Transparan: <span className="text-secondary">Termasuk hingga 3x sesi revisi bersama engineer sampai karakter sound sesuai referensi band.</span></p>
														</li>
													</ul>
												</div>
												<Link href="/services-details" className="btn btn-outline-primary mt-lg-auto mt-3"> Selengkapnya </Link>
											</div>
											<div className="col-lg-5 px-lg-0">
												<div className="text-end mt-lg-0 mt-5 position-relative">
													<div className="zoom-img overflow-hidden rounded-4">
														<img className="w-100 w-lg-auto wow img-custom-anim-left" src="/assets/imgs/services/services-4/img-3.png" alt="mixing mastering" />
													</div>
													<div className="bg-primary p-4 rounded-circle m-4 icon-shape icon_140 position-absolute bottom-0 start-0">
														<p className="text-dark fw-semibold text-start text-center mb-0">
															Alur
															<br className="d-block" />
															Kerja Kami
														</p>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
								<div className="card-custom">
									<div className="card__inner">
										<div className="p-lg-7 p-md-5 p-4 row d-flex border border-primary bg-black-2 rounded-4">
											<div className="col-lg-7 d-flex align-items-start flex-column">
												<div className="pe-lg-7">
													<div className="d-flex align-items-center">
														<div className="rectangle" />
														<strong className="ms-3">Tampil Maksimal di Layar</strong>
													</div>
													<h2 className="mt-3 wow img-custom-anim-left">
														<Link href="/services-details">Live Session &amp; Video</Link>
													</h2>
													<ul className="list-style ps-6 mt-5">
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Produksi 4K Multi-Kamera: <span className="text-secondary">3–4 angle kamera sinematik dengan color grading dan tata cahaya panggung penuh.</span></p>
														</li>
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Audio Live Multitrack: <span className="text-secondary">Setiap instrumen direkam terpisah lalu di-mixing rapi agar suara live tetap setajam studio.</span></p>
														</li>
														<li className="mb-lg-4 mb-md-3 mb-2">
															<p className="text-primary">Format Promo Lengkap: <span className="text-secondary">Dapat video full YouTube sekaligus potongan vertikal Reels/TikTok siap posting.</span></p>
														</li>
													</ul>
												</div>
												<div className="d-flex flex-column flex-md-row mt-lg-auto mt-3 justify-content-center">
													<Link href="/services-details" className="btn btn-outline-primary"> Selengkapnya </Link>
													<Link href="/contact" className="btn text-primary"> Booking ASN KKP </Link>
												</div>
											</div>
											<div className="col-lg-5 px-lg-0">
												<div className="text-end mt-lg-0 mt-5 position-relative">
													<div className="zoom-img overflow-hidden rounded-4">
														<img className="w-100 w-lg-auto wow img-custom-anim-left" src="/assets/imgs/services/services-4/img-4.png" alt="live session" />
													</div>
													<div className="d-flex align-items-center position-absolute bottom-0 end-0">
														<div className="d-flex h-100 w-100 position-relative">
															<div className="rectangle-1 mt-5" />
															<div className="rectangle-2" />
														</div>
														<p className="text-primary fs-100 fw-bold text-start ms-2 mb-0">Live</p>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div className="space" />
						</div>
					</div>
				</section>
				{/* support-1 */}
				<section className="section-support-1 section-padding bg-black-2">
					<div className="container">
						<div className="row">
							<div className="col-lg-6 tg-heading-subheading animation-style3">
								<strong>Pendampingan Setelah Rekaman</strong>
								<h1 className="mt-3 tg-element-title">
									Dukungan Rilisan <br />
									&amp; Persiapan Tur
								</h1>
								<p className="pe-lg-2 wow img-custom-anim-left">Kerja sama tidak berhenti saat lampu rekaman padam. MantaWave membantu menyiapkan file backing track panggung, stems untuk FOH, hingga revisi master untuk berbagai platform distribusi.</p>
								<div className="d-md-flex border-bottom border-white border-opacity-10 pb-5 pt-5">
									<div className="pe-md-8 wow img-custom-anim-left">
										<div className="d-flex align-items-center mb-3">
											<img src="/assets/imgs/support/support-1/icon-1.svg" alt="backing track" />
											<h6 className="mb-0 ms-3">
												Sequencer &amp; <br />
												Live Stems
											</h6>
										</div>
										<p>
											Penyiapan click track dan <br />
											stems panggung agar performa live band makin rapat.
										</p>
									</div>
									<div className="pe-lg-8 wow img-custom-anim-left">
										<div className="d-flex align-items-center mb-3">
											<img src="/assets/imgs/support/support-1/icon-2.svg" alt="distribusi digital" />
											<h6 className="mb-0 ms-3">
												Kesiapan <br />
												Distribusi DSP
											</h6>
										</div>
										<p>Pengecekan metadata, loudness, dan versi radio edit siap rilis.</p>
									</div>
								</div>
								<div className="d-md-flex mt-7 wow img-custom-anim-left">
									<Link href="/contact" className="btn btn-outline-primary ms-lg-0 ms-4 mb-2 mb-md-0">Ajukan Jadwal</Link>
									<a href="tel:+62213519070" className="btn text-white">(021) 3519070 Ext. 7433</a>
									<a href="mailto:humas.kkp@kkp.go.id" className="btn text-white">humas.kkp<span className="text-primary">@</span>kkp.go.id</a>
								</div>
							</div>
							<div className="col-lg-6 position-relative mt-lg-0 mt-8">
								<div className="position-lg-absolute position-relative end-lg-0 top-lg-50 translate-middle-lg-y z-1">
									<img className="ps-lg-8" src="/assets/imgs/support/support-1/figure.png" alt="mantawave crew" />
								</div>
								<div className="position-absolute start-0 top-50 translate-middle-y z-0">
									<img src="/assets/imgs/support/support-1/vector.png" alt="gelombang suara" />
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* steps-1 */}
				<section className="section-services-2 pt-120 pb-120">
					<div className="container">
						<div className="text-center tg-heading-subheading animation-style3">
							<div className="d-flex align-items-center justify-content-center mb-3">
								<span className=" line-gradient" />
								<span className="text-uppercase fw-bold text-primary mx-3">Alur Produksi Kami</span>
								<span className="line-gradient-reverse" />
							</div>
							<h1 className=" tg-element-title">
								Alur Kerja Praktis, Terukur, <br />
								dan Bebas Ribet
							</h1>
							<p>Dari latihan demo sampai master siap rilis hanya dalam 4 langkah jelas</p>
						</div>
					</div>
					<div className="container mt-8">
						<div className="row g-4">
							<div className="col-lg-6 col-md-6 col-12">
								<div className="card-service-2 wow img-custom-anim-top d-flex bg-black-2 flex-column flex-lg-row h-100 flex-row p-5">
									<div className="icon flex-shrink-0">
										<img src="/assets/imgs/steps/steps-1/icon-1.svg" alt="pra-produksi" />
									</div>
									<div className="content d-flex flex-column flex-grow-1 ms-md-0 ms-lg-5 mt-md-4 mt-lg-0 mt-4">
										<h5><span className="text-primary">01.</span> Diskusi &amp; Pra-Produksi</h5>
										<p className="fw-regular">Bedah referensi sound, tempo, struktur lagu, dan kebutuhan instrumen band sebelum jadwal shift dimulai agar waktu rekaman efisien.</p>
										<Link href="/contact" className="fs-7 fw-bold mt-auto"> Konsultasi </Link>
									</div>
								</div>
							</div>
							<div className="col-lg-6 col-md-6 col-12">
								<div className="card-service-2 wow img-custom-anim-top d-flex bg-black-2 flex-column flex-lg-row h-100 flex-row p-5">
									<div className="icon flex-shrink-0">
										<img src="/assets/imgs/steps/steps-1/icon-2.svg" alt="setup dan tracking" />
									</div>
									<div className="content d-flex flex-column flex-grow-1 ms-md-0 ms-lg-5 mt-md-4 mt-lg-0 mt-4">
										<h5><span className="text-primary">02.</span> Soundcheck &amp; Tracking</h5>
										<p className="fw-regular">Penempatan mikrofon presisi, tuning drum, dan pencarian tone ampli gitar/bass hingga raw take sudah terdengar matang.</p>
										<Link href="/services-details" className="fs-7 fw-bold mt-auto"> Detail Teknis </Link>
									</div>
								</div>
							</div>
							<div className="col-lg-6 col-md-6 col-12">
								<div className="card-service-2 wow img-custom-anim-top d-flex bg-black-2 flex-column flex-lg-row h-100 flex-row p-5">
									<div className="icon flex-shrink-0">
										<img src="/assets/imgs/steps/steps-1/icon-3.svg" alt="editing mixing" />
									</div>
									<div className="content d-flex flex-column flex-grow-1 ms-md-0 ms-lg-5 mt-md-4 mt-lg-0 mt-4">
										<h5><span className="text-primary">03.</span> Editing &amp; Mixing</h5>
										<p className="fw-regular">Comping take terbaik, penyeimbangan frekuensi, dinamika, dan efek ruang dengan sesi review bersama seluruh personel band.</p>
										<Link href="/services-details" className="fs-7 fw-bold mt-auto"> Detail Teknis </Link>
									</div>
								</div>
							</div>
							<div className="col-lg-6 col-md-6 col-12">
								<div className="card-service-2 wow img-custom-anim-top d-flex bg-black-2 flex-column flex-lg-row h-100 flex-row p-5">
									<div className="icon flex-shrink-0">
										<img src="/assets/imgs/steps/steps-1/icon-4.svg" alt="mastering rilis" />
									</div>
									<div className="content d-flex flex-column flex-grow-1 ms-md-0 ms-lg-5 mt-md-4 mt-lg-0 mt-4">
										<h5><span className="text-primary">04.</span> Mastering &amp; Serah Terima</h5>
										<p className="fw-regular">Finalisasi audio master untuk keperluan acara resmi KKP, dokumentasi unit kerja, dan arsip digital band ASN.</p>
										<Link href="/contact" className="fs-7 fw-bold mt-auto"> Booking Jadwal </Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* Portfolio 4 */}
				<section className="section-portfolio-4 section-padding bg-black-2">
					<div className="container">
						<div className="row mb-8">
							<div className="col-lg-12">
								<strong>Fasilitas Unggulan</strong>
								<div className="d-flex flex-column flex-lg-row justify-content-between align-items-center mt-3 tg-heading-subheading animation-style3">
									<h1 className="text-secondary mb-0 tg-element-title">
										Ruang <span className="text-white">Studio</span>, <br />
										Standar <span className="text-primary">Panggung Pro</span>
									</h1>
									<Link href="/our-game" className="hover-up mt-lg-0 mt-5 rounded-circle border border-primary text-primary d-block bg-black-1 icon-shape icon_160">Lihat Semua</Link>
								</div>
							</div>
						</div>
					</div>
					<div className="container">
						{recentProjects.map((item, idx) => (
							<div key={idx} className={`portfolio-project wow img-custom-anim-top ${idx > 0 ? "pt-5" : ""}`}>
								<div className="project d-flex flex-column flex-lg-row align-items-lg-center">
									<div className="d-flex align-items-center gap-4">
										<strong>{item.num}</strong>
										<h2 className="mb-0">{item.title}</h2>
									</div>
									<div className="d-flex flex-column flex-md-row ms-lg-auto gap-5 gap-lg-0">
										<div className="d-flex align-items-center gap-5 mt-5 mt-lg-0">
											<img className="rounded-4" src={item.img} alt={item.title} />
											<p className="mb-0">
												{item.lines[0]} <br />
												{item.lines[1]} <br />
												{item.lines[2]}
											</p>
										</div>
										<Link href="/game-details" className="ms-lg-10 ms-auto ps-lg-8 ps-md-6 text-nowrap py-md-5 mt-md-5 mt-lg-0 opacity-25 fw-semibold text-white"> Detail Ruang </Link>
									</div>
								</div>
								<div className="line-bottom border-bottom border-white border-opacity-10 pt-6" />
							</div>
						))}
					</div>
				</section>
				{/* Testimonials-3 */}
				<Testimonials3 />
				{/* Booking ASN KKP */}
				<BookingFormKkp thumbImg="/assets/imgs/contact/img-1.png" />
				{/* Insta 1 */}
				<div className="section-insta-1 position-relative">
					<div className="position-relative z-0">
						<Swiper {...slider5} className="swiper slider-5">
							<div className="swiper-wrapper z-1">
								<SwiperSlide className="swiper-slide"><img src="/assets/imgs/insta/insta-1/img-2.png" alt="mantawave 1" /></SwiperSlide>
								<SwiperSlide className="swiper-slide"><img src="/assets/imgs/insta/insta-1/img-3.png" alt="mantawave 2" /></SwiperSlide>
								<SwiperSlide className="swiper-slide"><img src="/assets/imgs/insta/insta-1/img-4.png" alt="mantawave 3" /></SwiperSlide>
								<SwiperSlide className="swiper-slide"><img src="/assets/imgs/insta/insta-1/img-2.png" alt="mantawave 4" /></SwiperSlide>
								<SwiperSlide className="swiper-slide"><img src="/assets/imgs/insta/insta-1/img-3.png" alt="mantawave 5" /></SwiperSlide>
								<SwiperSlide className="swiper-slide"><img src="/assets/imgs/insta/insta-1/img-4.png" alt="mantawave 6" /></SwiperSlide>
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
