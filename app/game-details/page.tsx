'use client'
import { useState } from 'react'
import ModalVideo from 'react-modal-video'
import { Swiper, SwiperSlide } from "swiper/react"

import Layout from "@/components/layout/Layout"
import BookingFormKkp from "@/components/sections/BookingFormKkp"
import { slider5 } from '@/utils/swiperOptions'
import Link from "next/link"
import CountUp from 'react-countup'
export default function GameDetails() {
	const [isOpen, setOpen] = useState(false)
	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* page header */}
				<section className="page-header position-relative overflow-hidden">
					<div className="container pt-160 pb-160 position-relative z-1">
						<h1 className="mb-3 text-uppercase">Gema Bahari Session</h1>
						<div className="d-flex align-items-center flex-wrap">
							<Link href="/" className="text-secondary">Beranda</Link>
							<div className="align-items-center d-flex">
								<span className="mx-2 line-soft bg-secondary" />
								<Link href="/our-game" className="text-secondary">Studio</Link>
							</div>
							<span className="mx-2 line-soft bg-primary" />
							<Link href="#" className="text-primary">Gema Bahari Session</Link>
						</div>
					</div>
					<div className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0" data-background="assets/imgs/page-header/img-bg-4.png" />
				</section>
				{/* Our Story 2 */}
				<div className="position-relative">
					<div className="container pt-150 pb-150">
						<div className="row flex-nowrap">
							<div className="col-lg-6 pe-lg-10">
								<h2 className="mb-3 wow img-custom-anim-left">Ringkasan Sesi</h2>
								<p className="text-primary wow img-custom-anim-left">&ldquo;Gema Bahari Session&rdquo; <span className="text-secondary">adalah proyek kolaborasi musik pegawai ASN lintas direktorat KKP yang direkam secara live tracking di Room B Wave Control, Gedung Mina Bahari.</span> Target utamanya jelas<span className="text-secondary">: menampilkan kekompakan dan semangat bahari pegawai KKP menyambut perayaan Hari Nusantara dan HUT KKP.</span></p>
								<p className="text-secondary wow img-custom-anim-left">Selama <span className="text-white">4 sesi latihan dan rekaman</span> selepas jam kerja, kru audio MantaWave memadukan drum akustik ruang besar dengan <span className="text-primary">ampli tabung Marshall &amp; Fender</span> agar hasil audio setara panggung profesional.</p>
							</div>
						</div>
					</div>
					<div className="h-100 position-lg-absolute position-relative start-lg-50 bottom-lg-0">
						<img className="w-100 h-100" src="/assets/imgs/our-story/our-story-2/img-1.png" alt="sesi rekaman gema bahari kkp" />
						<div className="card-review d-flex justify-content-between m-4 px-4 py-3 gap-10 position-absolute bottom-0 start-0">
							<div className="star">
								<div className="d-flex">
									<i className="bi bi-star-fill text-primary me-2" />
									<h6 className="mb-0">4.9</h6>
								</div>
								<p className="fs-8 mb-0">Penilaian ASN</p>
							</div>
							<div className="download">
								<div className="d-flex">
									<svg className="me-2 text-primary" xmlns="http://www.w3.org/2000/svg" width={14} height={15} viewBox="0 0 14 15" fill="none">
										<path d="M13.7644 9.88987C13.6075 9.73286 13.4167 9.6543 13.1924 9.6543H9.28843L8.14422 10.7985C7.81888 11.1125 7.43749 11.2696 7 11.2696C6.56259 11.2696 6.18109 11.1127 5.85578 10.7985L4.71997 9.6543H0.807682C0.583365 9.6543 0.392672 9.73295 0.235574 9.88987C0.078505 10.0469 0 10.2376 0 10.4621V13.1543C0 13.3787 0.078505 13.5694 0.235574 13.7264C0.392643 13.8834 0.583336 13.9619 0.807682 13.9619H13.1924C13.4167 13.9619 13.6075 13.8834 13.7644 13.7264C13.9216 13.5694 14 13.3787 14 13.1543V10.4621C14 10.2376 13.9216 10.0469 13.7644 9.88987ZM10.6095 12.7252C10.5028 12.8318 10.3766 12.885 10.2307 12.885C10.0849 12.885 9.95882 12.8318 9.85214 12.7252C9.74564 12.6186 9.69239 12.4924 9.69239 12.3467C9.69239 12.2009 9.74564 12.0745 9.85214 11.9681C9.95882 11.8614 10.0849 11.8081 10.2307 11.8081C10.3766 11.8081 10.5028 11.8614 10.6095 11.9681C10.716 12.0745 10.7693 12.2009 10.7693 12.3467C10.7693 12.4924 10.716 12.6186 10.6095 12.7252ZM12.7632 12.7252C12.6567 12.8318 12.5305 12.885 12.3846 12.885C12.2388 12.885 12.1126 12.8318 12.006 12.7252C11.8995 12.6186 11.8463 12.4924 11.8463 12.3467C11.8463 12.2009 11.8995 12.0745 12.006 11.9681C12.1126 11.8614 12.2388 11.8081 12.3846 11.8081C12.5304 11.8081 12.6567 11.8614 12.7632 11.9681C12.8698 12.0745 12.9232 12.2009 12.9232 12.3467C12.9232 12.4924 12.8699 12.6186 12.7632 12.7252Z" fill="#005BAC" />
										<path d="M6.62137 10.0328C6.72239 10.1392 6.84857 10.1925 6.99996 10.1925C7.15146 10.1925 7.27749 10.1392 7.37854 10.0328L11.1478 6.26344C11.3217 6.1008 11.361 5.90445 11.2656 5.67448C11.1704 5.45579 11.0049 5.34643 10.7692 5.34631H8.61532V1.57706C8.61532 1.43125 8.56195 1.30503 8.45557 1.19847C8.34889 1.09188 8.22274 1.03857 8.07698 1.03857H5.92293C5.77718 1.03857 5.65096 1.09188 5.54434 1.19847C5.43781 1.30503 5.3845 1.43122 5.3845 1.57706V5.34634H3.23065C2.99496 5.34634 2.82958 5.45582 2.73422 5.6745C2.63892 5.90439 2.67814 6.10083 2.85207 6.26347L6.62137 10.0328Z" fill="#005BAC" />
									</svg>
									<h6 className="mb-0">10 Unit</h6>
								</div>
								<p className="fs-8 mb-0">Eselon I</p>
							</div>
						</div>
					</div>
				</div>
				<div className="position-relative d-flex flex-column">
					<div className="h-100 position-lg-absolute position-relative end-lg-50 bottom-lg-0 order-2">
						<img className="w-100 h-100" src="/assets/imgs/our-story/our-story-2/img-2.png" alt="proses tracking band" />
					</div>
					<div className="container pt-150 pb-150 order-1">
						<div className="row mt-lg-0 mt-8">
							<div className="col-lg-5 col-12 ms-lg-auto">
								<h2 className="mb-3 wow img-custom-anim-left">Proses Tracking</h2>
								<p className="text-primary wow img-custom-anim-left">Sesi pertama <span className="text-secondary">difokuskan pada penyelarasan aransemen dan perekaman ritme drum serta bass secara live di</span> Room B Wave Control<span className="text-secondary">. Dengan 14 mikrofon drum dan room mic stereo, karakter natural ruangan langsung terasa hidup.</span></p>
								<p className="text-secondary wow img-custom-anim-left">Di sesi berikutnya, overdub gitar, keyboard, dan vokal paduan pegawai dilakukan di <span className="text-primary">Room D Reef Booth</span> memakai Neumann U87 untuk menjaga kejernihan artikulasi.</p>
							</div>
						</div>
					</div>
				</div>
				<div className="position-relative">
					<div className="container pt-150 pb-150">
						<div className="row flex-nowrap">
							<div className="col-lg-6 pe-lg-10">
								<h2 className="mb-3 wow img-custom-anim-left">Mixing &amp; Publikasi Internal</h2>
								<p className="text-secondary wow img-custom-anim-left">Tahap mixing dikerjakan operator internal agar transisi aransemen terdengar rapi dengan <span className="text-primary">dinamika utuh</span> untuk diputar pada acara resmi dan kanal komunikasi KKP.</p>
								<p className="text-primary wow img-custom-anim-left">&ldquo;Gema Bahari Session&rdquo; <span className="text-secondary">ditayangkan pada peringatan Hari Nusantara serta kanal media internal Kementerian Kelautan dan Perikanan bersama dokumentasi live dari Room C Deep Stage.</span></p>
							</div>
						</div>
					</div>
					<div className="h-100 position-lg-absolute position-relative start-lg-50 bottom-lg-0">
						<img className="w-100 h-100" src="/assets/imgs/our-story/our-story-2/img-3.png" alt="mixing mastering mantawave" />
					</div>
				</div>
				{/* Video 4 */}
				<section className="section-video-4 position-relative bg-black-2">
					<div className="container pt-120 pb-120">
						<div className="row">
							<div className="col-lg-8 mx-auto">
								<div className="text-center">
									<div className="d-flex align-items-center justify-content-center mb-4">
										<span className="line-gradient" />
										<span className="text-uppercase fw-bold text-primary mx-3">Di Balik Sesi ASN KKP</span>
										<span className="line-gradient-reverse" />
									</div>
									<h4 className="wow img-custom-anim-top">&ldquo;Gema Bahari Session&rdquo; membuktikan sinergi lintas direktorat KKP bisa melahirkan karya musik berkualitas langsung dari Gedung Mina Bahari.</h4>
								</div>
							</div>
						</div>
					</div>
					<div className="position-relative">
						<div className="container">
							<div className="position-relative z-1">
								<img className="position-relative z-1  wow img-custom-anim-top" src="/assets/imgs/video/video-4/img-bg.png" alt="video sesi rekaman" />
								<div className="position-absolute top-50 start-50 translate-middle z-2">
									<a onClick={() => setOpen(true)} className="d-inline-flex fs-7 fw-semibold align-items-center bg-primary rounded-circle popup-video hover-up icon-shape icon-xxxl lh-1 text-dark"> Putar </a>
								</div>
							</div>
						</div>
						<div className="bg-black-1 position-absolute bottom-0 start-0 w-100 h-50 z-0" />
					</div>
				</section>
				{/* Gear Used */}
				<section className="section-technologies-1 pt-120 pb-120 bg-black-1">
					<div className="container">
						<div className="text-center tg-heading-subheading animation-style3">
							<h2 className="text-white tg-element-title">Perangkat <span className="text-secondary">yang dipakai di</span> sesi ini</h2>
						</div>
					</div>
					<div className="container mt-10">
						<div className="row g-4 justify-content-center">
							<div className="col-lg-4 col-md-6 col-12">
								<div className="card-technologies-1 d-flex align-items-center bg-black-2 flex-column h-100 rounded-3 p-5 gap-4 wow img-custom-anim-top">
									<img src="/assets/imgs/technologies/technologies-1/icon-1.svg" alt="Pro Tools" />
									<h3>Pro Tools Ultimate</h3>
									<p className="fw-regular text-center">Perekaman 32-channel simultan 24-bit/48kHz dengan routing headphone monitor personal untuk tiap personel.</p>
								</div>
							</div>
							<div className="col-lg-4 col-md-6 col-12">
								<div className="card-technologies-1 d-flex align-items-center bg-black-2 flex-column h-100 rounded-3 p-5 gap-4 wow img-custom-anim-top">
									<img src="/assets/imgs/technologies/technologies-1/icon-2.svg" alt="Neve Preamp" />
									<h3>Neve 1073 &amp; API</h3>
									<p className="fw-regular text-center">Preamp analog untuk snare, kick, bass DI, dan vokal utama agar sinyal memiliki karakter hangat alami.</p>
								</div>
							</div>
							<div className="col-lg-4 col-md-6 col-12">
								<div className="card-technologies-1 d-flex align-items-center bg-black-2 flex-column h-100 rounded-3 p-5 gap-4 wow img-custom-anim-top">
									<img src="/assets/imgs/technologies/technologies-1/icon-3.svg" alt="Neumann U87" />
									<h3>Neumann U87 Ai</h3>
									<p className="fw-regular text-center">Mikrofon kondensor legendaris di Reef Booth untuk menangkap dinamika vokal dari bisikan hingga teriakan chorus.</p>
								</div>
							</div>
							<div className="col-lg-4 col-md-6 col-12">
								<div className="card-technologies-1 d-flex align-items-center bg-black-2 flex-column h-100 rounded-3 p-5 gap-4 wow img-custom-anim-top">
									<img src="/assets/imgs/technologies/technologies-1/icon-4.svg" alt="Marshall JCM800" />
									<h3>Marshall JCM800</h3>
									<p className="fw-regular text-center">Head-cabinet gitar tabung 4x12 yang dipadukan Shure SM57 dan Royer R-121 untuk karakter rock padat.</p>
								</div>
							</div>
							<div className="col-lg-4 col-md-6 col-12">
								<div className="card-technologies-1 d-flex align-items-center bg-black-2 flex-column h-100 rounded-3 p-5 gap-4 wow img-custom-anim-top">
									<img src="/assets/imgs/technologies/technologies-1/icon-5.svg" alt="Tama Starclassic" />
									<h3>Tama Starclassic</h3>
									<p className="fw-regular text-center">Drum kit maple dengan cymbal Zildjian K-Custom yang disetel khusus sesuai kunci nada setiap lagu.</p>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* Counter 3 */}
				<div className="section-counter-3 pb-120 pt-120 bg-black-2">
					<div className="container mt-8">
						<div className="inner">
							<div className="row justify-content-center">
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="fw-bold lh-sm text-primary ds-1"><CountUp className="odometer" enableScrollSpy={true} end={320} /></span>
											<p>Sesi Latihan ASN</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="lh-sm text-primary ds-1 fw-bold mb-0"><CountUp className="odometer" enableScrollSpy={true} end={10} /></span>
											<p>Unit Eselon I</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="lh-sm text-primary ds-1 fw-bold"><CountUp className="odometer" enableScrollSpy={true} end={4} /></span>
											<p>Ruang Studio</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="count lh-sm text-primary ds-1 fw-bold"><CountUp className="odometer" enableScrollSpy={true} end={100} />%</span>
											<p>Gratis Internal ASN</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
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

				<ModalVideo channel='youtube' isOpen={isOpen} videoId="2GOTlI8pYeo" onClose={() => setOpen(false)} />

			</Layout >
		</>
	)
}
