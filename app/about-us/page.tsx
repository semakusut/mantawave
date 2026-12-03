'use client'
import Layout from "@/components/layout/Layout"
import BookingFormKkp from "@/components/sections/BookingFormKkp"
import FAQs1 from "@/components/sections/FAQs1"
import News3 from "@/components/sections/News3"
import Sponsors1 from "@/components/sections/Sponsors1"
import { slider4, slider5 } from '@/utils/swiperOptions'
import Link from "next/link"
import { useState } from 'react'
import ModalVideo from 'react-modal-video'
import { Swiper, SwiperSlide } from "swiper/react"

const missionCards = [
	{ icon: "icon-1.png", img: "img-1.png", first: "Akustik", second: "Presisi", primaryFirst: true, desc: "Setiap ruang latihan dan tracking di Gedung Mina Bahari dirancang dengan peredam terukur agar instrumen terdengar jernih tanpa dengung." },
	{ icon: "icon-2.png", img: "img-2.png", first: "Ekspresi", second: "ASN KKP", primaryFirst: false, desc: "Wadah penyaluran minat dan bakat musik pegawai lintas Eselon I dan direktorat—dari pop, rock, jazz, akustik, hingga musik tradisi bahari." },
	{ icon: "icon-3.png", img: "img-3.png", first: "Panggung", second: "Kegiatan", primaryFirst: true, desc: "Dilengkapi ruang Deep Stage ber-lighting panggung untuk persiapan tampil di HUT KKP, Hari Nusantara, upacara, dan acara resmi kementerian." },
	{ icon: "icon-4.png", img: "img-4.png", first: "Kualitas", second: "Backline", primaryFirst: true, desc: "Ampli gitar, bass, drum kit, keyboard, dan mikrofon rutin dirawat teknisi setiap minggu agar selalu siap dipakai pegawai." },
	{ icon: "icon-5.png", img: "img-5.png", first: "Sinergi", second: "Lintas Unit", primaryFirst: false, desc: "MantaWave mempertemukan pegawai antar direktorat dan badan di lingkungan KKP untuk berkolaborasi di luar rutinitas kerja." },
	{ icon: "icon-6.png", img: "img-6.png", first: "Fasilitas", second: "Internal", primaryFirst: true, desc: "Disediakan khusus bagi internal ASN KKP secara gratis cukup dengan pendaftaran NIP/NIK dan identitas unit kerja." },
]

const teamMembers = [
	{ img: "/assets/imgs/team/team-2/img-1.png", name: "Raka Pratama", role: "Koordinator Audio Studio" },
	{ img: "/assets/imgs/team/team-2/img-2.png", name: "Dimas Nugroho", role: "Operator Mixing & Rekaman" },
	{ img: "/assets/imgs/team/team-2/img-3.png", name: "Nadia Kusuma", role: "Pengelola Jadwal ASN" },
	{ img: "/assets/imgs/team/team-2/img-4.png", name: "Bima Aditya", role: "Pembina Band Internal KKP" },
	{ img: "/assets/imgs/team/team-2/img-1.png", name: "Sinta Wulandari", role: "Dokumentasi & Live Video" },
	{ img: "/assets/imgs/team/team-2/img-2.png", name: "Fajar Hidayat", role: "Teknisi Alat & Akustik" },
]

export default function AboutUs() {
	const [isOpen, setOpen] = useState(false)

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* Hero-4 */}
				<section className="section-hero-4 position-relative pt-120 pb-120">
					<div className="container">
						<div className="row flex-nowrap">
							<div className="col-lg-6">
								<div className="d-flex align-items-center mb-2">
									<span className="line-gradient" />
									<span className="text-uppercase fw-bold text-primary ms-3 fs-7"> Kami MantaWave</span>
								</div>
								<h2 className="fs-96 text-white lh-1 wow img-custom-anim-left">Energi <span className="text-secondary">&amp;</span></h2>
								<h2 className="fs-96 text-white lh-1 wow img-custom-anim-left">Jiwa <span className="text-secondary">dalam</span></h2>
								<div className="d-flex align-items-center">
									<h2 className="fs-96 mb-0 me-4 stroke wow img-custom-anim-left">Musik</h2>
									<div className="rounded-4 overflow-hidden zoom-img">
										<img className=" wow img-custom-anim-left" src="/assets/imgs/hero/hero-4/img-1.png" alt="mantawave studio" />
									</div>
								</div>
								<p className="my-8 wow img-custom-anim-left">
									Fasilitas studio band internal ASN Kementerian Kelautan dan Perikanan <br />
									di Kompleks Gedung Mina Bahari, Jl. Medan Merdeka Timur No. 16, <br />
									Jakarta Pusat — ruang latihan, rekaman, dan kolaborasi pegawai.
								</p>
								<Link href="/our-game" className="btn btn-primary wow img-custom-anim-top">Lihat Ruang &amp; Kegiatan</Link>
							</div>
						</div>
					</div>
					<div className="img-bg position-lg-absolute bottom-0 end-0 top-0 w-lg-50 d-block w-100 h-100 z-1 text-center mt-lg-0 mt-10" data-background="assets/imgs/hero/hero-4/img-2.png">
						<div className="pt-120 pt-lg-0" />
						<Link href="/contact" className="position-lg-absolute top-lg-50 start-lg-50 translate-middle-lg z-2 ds-xs-6 fw-bold align-items-center bg-primary rounded-circle hover-up icon-shape icon_185 text-dark"> BOOKING ASN KKP </Link>
						<div className="pb-120 pb-lg-0" />
					</div>
				</section>
				{/* Our Story 1 */}
				<section className="section-our-story pt-lg-120 pb-138 position-relative">
					<img className="img-large h-100 mw-sm-100 position-lg-absolute top-0 end-50 bottom-0" src="/assets/imgs/our-story/our-story-1/img-1.png" alt="cerita mantawave" />
					<div className="container">
						<div className="row mt-lg-0 mt-8">
							<div className="col-lg-5 col-12 ms-lg-auto tg-heading-subheading animation-style3">
								<div className="d-flex align-items-center mb-2">
									<span className="line-gradient" />
									<span className="text-uppercase fw-bold text-primary ms-3 fs-7">fasilitas internal kkp</span>
								</div>
								<h2 className="position-relative tg-element-title">
									Ruang kreatif bagi <br className="d-none d-lg-block" />
									pegawai ASN KKP.
								</h2>
								<p className="mt-4">Dikelola di lingkungan Kompleks Gedung Mina Bahari untuk mendukung kegiatan seni musik, latihan band antar direktorat, serta persiapan penampilan acara resmi Kementerian Kelautan dan Perikanan.</p>
								<div className="row mt-5">
									<div className="col-md-6 text-start">
										<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
											<span className="line me-3" />
											Akustik kedap presisi
										</Link>
										<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
											<span className="line me-3" />
											Backline siap pakai
										</Link>
										<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/our-game">
											<span className="line me-3" />
											10 Unit Eselon I
										</Link>
									</div>
									<div className="col-md-6 text-start">
										<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
											<span className="line me-3" />
											Rekaman 32-channel
										</Link>
										<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
											<span className="line me-3" />
											Gratis khusus ASN
										</Link>
										<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/contact">
											<span className="line me-3" />
											Booking via NIP/NIK
										</Link>
									</div>
								</div>
								<Link href="/contact" className="btn btn-outline-primary mt-5"> Ajukan Jadwal </Link>
							</div>
						</div>
					</div>
				</section>
				{/* Why Choose Us-2 */}
				<section className="section-why-choose-us-2 section-padding bg-black-2">
					<div className="container">
						<div className="d-flex align-items-center justify-content-center mb-2">
							<span className="line-gradient" />
							<span className="text-uppercase fw-bold text-primary ms-3 fs-7"> Kami MantaWave</span>
						</div>
						<div className="text-center tg-heading-subheading animation-style3">
							<h2 className="tg-element-title">Nilai &amp; <span className="stroke text-transparent">Komitmen</span></h2>
						</div>
						<div className="row mt-8">
							{missionCards.map((card, idx) => (
								<div key={idx} className="col-lg-4 col-md-6 d-flex align-self-stretch">
									<div className="card bg-black-1 rounded-4 mb-4 hover-up">
										<div className="card-body pt-5 px-lg-7 px-md-5 px-4">
											<div className="card-title mb-4 pb-4 d-flex align-items-center justify-content-between border-bottom border-white border-opacity-10">
												<Link href="/services-details">
													<h4 className="ds-xs-6 pe-lg-8">
														<span className={card.primaryFirst ? "text-primary" : "text-white"}>{card.first} </span>
														<span className={card.primaryFirst ? "text-white" : "text-primary"}>{card.second}</span>
													</h4>
												</Link>
												<img src={`/assets/imgs/why-choose-us/why-choose-us-2/${card.icon}`} alt={card.first} />
											</div>
											<p className="card-text">{card.desc}</p>
										</div>
										<Link href="/services-details">
											<img src={`/assets/imgs/why-choose-us/why-choose-us-2/${card.img}`} className="card-img-top" alt={card.first} />
										</Link>
										<Link href="/services-details" className="icon-shape icon_50 bg-primary rounded-4 position-absolute bottom-0 start-0 ms-5 mb-3 opacity-0">
											<img src="/assets/imgs/services/services-3/arrow.svg" alt="detail" />
										</Link>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>
				{/* Sponsors */}
				<Sponsors1 />
				{/* team-2 */}
				<section className="section-team-2 section-padding @@bg-color">
					<div className="container">
						<div className="row mb-8 mb-lg-6">
							<div className="col-lg-4">
								<div className="d-flex align-items-center mb-2">
									<span className="line-gradient" />
									<span className="text-uppercase fw-bold text-primary ms-3 fs-7">Tim Studio</span>
								</div>
								<h2 className=" position-relative wow img-custom-anim-left">Kru audio yang <span className="text-primary">tumbuh</span> tiap hari</h2>
							</div>
							<div className="col-lg-6 d-flex align-items-end">
								<p className="mb-0 fs-5 wow img-custom-anim-left">
									Kami percaya setiap band berhak punya ruang untuk <br className="d-none d-lg-block" />
									<span className="text-white">berlatih, merekam, berkolaborasi</span> dan<br className="d-none d-lg-block" />
									<span className="text-white">terhubung</span> lewat karya musik yang jujur.
								</p>
							</div>
							<div className="col-lg-2 col-md-3 col-5 ms-auto align-self-end mb-lg-7 d-none d-md-block">
								<div className="position-relative z-0">
									<div className="swiper-button-prev bg-primary ms-lg-7">
										<i className="bi bi-arrow-left-short text-dark" />
									</div>
									<div className="swiper-button-next bg-black-1">
										<i className="bi bi-arrow-right-short" />
									</div>
								</div>
							</div>
						</div>
						<Swiper {...slider4} className="swiper slider-4 mt-7 position-relative">
							<div className="swiper-wrapper position-relative z-1">
								{teamMembers.map((member, idx) => (
									<SwiperSlide key={idx}>
										<div className="card bg-transparent position-relative">
											<img className="card-img" src={member.img} alt={member.name} />
											<div className="position-absolute top-50 start-50 translate-middle mt-10 social-group">
												<div className="d-flex gap-2">
													<a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white icon-shape icon-md">
														<i className="bi bi-instagram" />
													</a>
													<a href="https://x.com" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white icon-shape icon-md">
														<i className="bi bi-twitter-x" />
													</a>
													<a href="https://spotify.com" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white icon-shape icon-md">
														<i className="bi bi-spotify" />
													</a>
													<a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white icon-shape icon-md">
														<i className="bi bi-youtube" />
													</a>
												</div>
											</div>
											<div className="card-body px-0 text-center">
												<Link href="/contact">
													<h6 className="ds-xs-6">{member.name}</h6>
												</Link>
												<Link href="/contact" className="my-2">
													<p className="text-primary fs-7 text-uppercase">{member.role}</p>
												</Link>
											</div>
										</div>
									</SwiperSlide>
								))}
							</div>
						</Swiper>
					</div>
				</section>
				{/* Counter 2 */}
				<section className="section-counter-2 pb-120 pt-120 bg-black-2">
					<div className="container">
						<div className="row">
							<div className="col-lg-4 d-flex flex-column align-items-center align-items-lg-start border-end-lg border-secondary">
								<div className="text-start mb-lg-0 mb-5 wow img-custom-anim-top">
									<img src="/assets/imgs/counter/counter-2/icon-1.svg" alt="ruang studio" />
									<h6 className="ds-xs-6 my-4">
										4 Ruang Studio <br className="d-none d-lg-block" />
										&amp; 12 Kru Audio
									</h6>
									<p className="fw-regular">
										Mulai dari rehearsal VIP, control room<br className="d-none d-lg-block" />
										multitrack, vocal booth, sampai panggung<br className="d-none d-lg-block" />
										live session 4K.
									</p>
								</div>
							</div>
							<div className="col-lg-4 d-flex flex-column align-items-center border-top border-top-lg-0 border-end-lg border-secondary">
								<div className="text-start my-lg-0 my-5 wow img-custom-anim-top">
									<img src="/assets/imgs/counter/counter-2/icon-2.svg" alt="unit eselon" />
									<h6 className="ds-xs-6 my-4">
										10 Unit Eselon I <br className="d-none d-lg-block" />
										KKP Terhubung
									</h6>
									<p className="fw-regular">
										Melayani pegawai ASN dari seluruh<br className="d-none d-lg-block" />
										direktorat jenderal, sekretariat,<br className="d-none d-lg-block" />
										inspektorat, dan badan di KKP.
									</p>
								</div>
							</div>
							<div className="col-lg-4 d-flex flex-column align-items-center border-top border-top-lg-0 border-secondary">
								<div className="text-start mt-lg-0 mt-5 wow img-custom-anim-top">
									<img src="/assets/imgs/counter/counter-2/icon-3.svg" alt="kegiatan musik" />
									<h6 className="ds-xs-6 my-4">
										320+ Sesi <br className="d-none d-lg-block" />
										Latihan &amp; Rekaman
									</h6>
									<p className="fw-regular">
										Dari latihan rutin selepas jam kerja<br className="d-none d-lg-block" />
										hingga rekaman jingle dan penampilan<br className="d-none d-lg-block" />
										acara resmi Kementerian.
									</p>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* Video 2 */}
				<section className="section-video-2 position-relative bg-black-1 pt-200 overflow-hidden">
					<div className="scroll-move-right position-relative d-none d-md-block">
						<div className="d-flex align-items-center gap-5 wow img-custom-anim-top position-absolute top-50 start-50 translate-middle">
							<h3 className="stroke fs-300 opacity-25">MantaWave KKP RI</h3>
						</div>
					</div>
					<div className="container">
						<div className="position-relative z-1">
							<img className="rounded-4 wow img-custom-anim-top" src="/assets/imgs/video/video-2/img-bg.png" alt="tur studio mantawave" />
							<div className="position-absolute top-50 start-50 translate-middle z-2">
								<a onClick={() => setOpen(true)} className="d-inline-flex fs-7 fw-semibold align-items-center bg-primary rounded-circle popup-video hover-up icon-shape icon-xxxl text-dark"> Putar </a>
							</div>
							<h2 className="fs-80 text-nowrap text-uppercase position-absolute top-0 start-50 translate-middle wow img-custom-anim-top">Tur Studio KKP</h2>
						</div>
						<div className="d-md-flex justify-content-center mt-8 text-center">
							<Link href="/services-2" className="btn btn-primary">Lihat Fasilitas</Link>
							<Link href="/contact" className="btn text-white ms-lg-3 ">humas.kkp@kkp.go.id</Link>
						</div>
					</div>
				</section>
				{/* Booking ASN KKP */}
				<BookingFormKkp />
				{/* FAQs-1 */}
				<FAQs1 />
				{/* News-3 */}
				<News3 />
				{/* Insta 1 */}
				<div className="section-insta-1 position-relative">
					<div className="position-relative z-0">
						<Swiper {...slider5} className="swiper slider-5">
							<div className="swiper-wrapper z-1">
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-2.png" alt="mantawave instagram 1" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-3.png" alt="mantawave instagram 2" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-4.png" alt="mantawave instagram 3" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-2.png" alt="mantawave instagram 4" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-3.png" alt="mantawave instagram 5" /></SwiperSlide>
								<SwiperSlide><img src="/assets/imgs/insta/insta-1/img-4.png" alt="mantawave instagram 6" /></SwiperSlide>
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

				<ModalVideo channel='youtube' isOpen={isOpen} videoId="2GOTlI8pYeo" onClose={() => setOpen(false)} />

			</Layout >
		</>
	)
}
