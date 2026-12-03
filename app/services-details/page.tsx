'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import Marquee from "react-fast-marquee";
import Layout from "@/components/layout/Layout"
import Testimonials1 from "@/components/sections/Testimonials1"
import Link from "next/link"
import CountUp from 'react-countup'
import { slider4, slider5 } from '@/utils/swiperOptions'

const gearList = [
	{ icon: "icon-1.svg", name: "Marshall" },
	{ icon: "icon-2.svg", name: "Fender" },
	{ icon: "icon-3.svg", name: "Ampeg" },
	{ icon: "icon-4.svg", name: "Tama" },
	{ icon: "icon-5.svg", name: "Neumann" },
	{ icon: "icon-1.svg", name: "Shure" },
	{ icon: "icon-2.svg", name: "Roland" },
	{ icon: "icon-3.svg", name: "Zildjian" },
	{ icon: "icon-4.svg", name: "Universal Audio" },
	{ icon: "icon-5.svg", name: "SSL" },
]

const teamMembers = [
	{ img: "/assets/imgs/team/team-2/img-1.png", name: "Raka Pratama", role: "Head Audio Engineer" },
	{ img: "/assets/imgs/team/team-2/img-2.png", name: "Dimas Nugroho", role: "Mixing & Mastering" },
	{ img: "/assets/imgs/team/team-2/img-3.png", name: "Nadia Kusuma", role: "Manajer Studio" },
	{ img: "/assets/imgs/team/team-2/img-4.png", name: "Bima Aditya", role: "Produser & Session" },
	{ img: "/assets/imgs/team/team-2/img-1.png", name: "Sinta Wulandari", role: "Live Video Director" },
	{ img: "/assets/imgs/team/team-2/img-2.png", name: "Fajar Hidayat", role: "Teknisi Alat & Akustik" },
]

export default function ServicesDetails() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* page header */}
				<section className="page-header position-relative overflow-hidden">
					<div className="container pt-160 pb-160 position-relative z-1">
						<h1 className="mb-3 text-uppercase">Detail Layanan Studio</h1>
						<div className="d-flex align-items-center flex-wrap">
							<Link href="/" className="text-secondary">Beranda</Link>
							<div className="align-items-center d-flex">
								<span className="mx-2 line-soft bg-secondary" />
								<Link href="/services-1" className="text-secondary">Layanan Studio</Link>
							</div>
							<span className="mx-2 line-soft bg-primary" />
							<Link href="#" className="text-primary">Rekaman &amp; Produksi Band</Link>
						</div>
					</div>
					<div className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0" data-background="assets/imgs/page-header/img-bg-3.png" />
				</section>
				{/* platforms 2 */}
				<section className="section-platforms-1 position-relative section-padding overflow-hidden">
					<div className="container">
						<div className="row">
							<div className="col-lg-6 col-md-12">
								<div className="pe-lg-10">
									<h1 className="wow img-custom-anim-top">
										Audio matang <br />
										<span className="text-secondary"> siap tayang di <br /> </span> semua platform
									</h1>
									<p className="pb-8 mb-8 border-bottom border-secondary wow img-custom-anim-top">Setiap materi yang direkam di MantaWave diproses agar konsisten dan bertenaga di layanan streaming digital, panggung live, maupun format fisik.</p>
									<h6 className="text-secondary">Perangkat Standar Industri</h6>
									<Marquee className="carouselTicker carouselTicker-right" direction='right'>
										<ul className="carouselTicker__list pb-4">
											{gearList.map((brand, idx) => (
												<li key={idx} className="carouselTicker__item">
													<Link href="/our-game" className="brand d-flex align-items-center opacity-50">
														<img src={`/assets/imgs/sponsors/sponsors-2/${brand.icon}`} alt={brand.name} />
														<span className="fs-3 fw-bold ms-2 text-white">{brand.name}</span>
													</Link>
												</li>
											))}
										</ul>
									</Marquee>
									<Marquee className="carouselTicker carouselTicker-left">
										<ul className="carouselTicker__list pb-4">
											{gearList.map((brand, idx) => (
												<li key={idx} className="carouselTicker__item">
													<Link href="/our-game" className="brand d-flex align-items-center opacity-50">
														<img src={`/assets/imgs/sponsors/sponsors-2/${brand.icon}`} alt={brand.name} />
														<span className="fs-3 fw-bold ms-2 text-white">{brand.name}</span>
													</Link>
												</li>
											))}
										</ul>
									</Marquee>
								</div>
							</div>
							<div className="col-lg-6 col-md-12">
								<div className="d-flex flex-md-row flex-column gap-4 justify-content-center align-items-center mt-lg-0 mt-8">
									<div className="d-flex flex-column gap-4">
										<div className="border-bottom border-primary border-4 card-patform wow img-custom-anim-top">
											<img src="/assets/imgs/platforms/platforms-1/icon-1.svg" alt="rehearsal" />
											<h5>REHEARSAL</h5>
											<p className="mb-0">Ruang latihan band dengan akustik seimbang, full backline, dan monitor vokal bebas feedback.</p>
										</div>
										<div className="border-bottom border-primary border-4 card-patform wow img-custom-anim-top">
											<img src="/assets/imgs/platforms/platforms-1/icon-3.svg" alt="recording" />
											<h5>RECORDING</h5>
											<p className="mb-0">Tracking multitrack 32-channel 24-bit/48kHz dengan live room luas dan vocal booth terisolasi.</p>
										</div>
									</div>
									<div className="d-flex flex-column gap-4 pt-md-10">
										<div className="border-bottom border-primary border-4 card-patform wow img-custom-anim-top">
											<img src="/assets/imgs/platforms/platforms-1/icon-2.svg" alt="mixing mastering" />
											<h5>MIX &amp; MASTER</h5>
											<p className="mb-0">Pengolahan analog-hybrid sesuai standar loudness Spotify, Apple Music, YouTube, dan CD/Vinyl.</p>
										</div>
										<div className="border-bottom border-primary border-4 card-patform wow img-custom-anim-top">
											<img src="/assets/imgs/platforms/platforms-1/icon-4.svg" alt="live session" />
											<h5>LIVE SESSION</h5>
											<p className="mb-0">Produksi panggung mini multi-kamera 4K dengan tata cahaya sinematik dan audio multitrack.</p>
										</div>
									</div>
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
											<span className="fw-bold lh-sm text-primary ds-1">
												<CountUp className="odometer" enableScrollSpy={true} end={320} />
											</span>
											<p>Lagu Direkam</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="lh-sm text-primary ds-1 fw-bold mb-0">
												<CountUp className="odometer" enableScrollSpy={true} end={5} />M+
											</span>
											<p>Total Streams</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="lh-sm text-primary ds-1 fw-bold"><CountUp className="odometer" enableScrollSpy={true} end={150} />+</span>
											<p>Band Partner</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="count lh-sm text-primary ds-1 fw-bold"><CountUp className="odometer" enableScrollSpy={true} end={99} />%</span>
											<p>Kepuasan Musisi</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* info 1 */}
				<section className="section-info-1 pt-150 pb-150 position-relative" data-background="assets/imgs/info/info-1/img.png">
					<div className="container position-relative z-1">
						<div className="row">
							<div className="col-lg-6 tg-heading-subheading animation-style3">
								<div className="d-flex align-items-center mb-2">
									<span className="line-gradient" />
									<span className="text-uppercase fw-bold text-primary ms-3 fs-7">Alur Rekaman</span>
								</div>
								<h1 className=" tg-element-title">Dari Demo Mentah Sampai Master Siap Rilis</h1>
								<ul className="list-unstyled">
									<li className="mb-4 wow img-custom-anim-top">
										<p className="text-primary fw-bold">
											Pra-Produksi &amp; Aransemen:
											<span className="text-white fw-regular"> Kami membantu mengunci tempo, nada dasar, dan detail part setiap instrumen sebelum mulai tracking. </span>
										</p>
									</li>
									<li className="mb-4 wow img-custom-anim-top">
										<p className="text-primary fw-bold">
											Tracking &amp; Pemilihan Tone:
											<span className="text-white fw-regular"> Eksplorasi kombinasi ampli, snare, dan penempatan mikrofon hingga karakter sound bandmu langsung terasa sejak raw track. </span>
										</p>
									</li>
									<li className="mb-4 wow img-custom-anim-top">
										<p className="text-primary fw-bold">
											Mixing, Mastering &amp; Distribusi:
											<span className="text-white fw-regular"> Pengolahan detail dengan outboard analog dan monitoring akurat agar lagumu terdengar solid di ponsel, mobil, maupun panggung besar. </span>
										</p>
									</li>
								</ul>
							</div>
						</div>
					</div>
					<div className="bg-overlay position-absolute top-0 start-0 w-65 h-100 z-0" />
				</section>
				{/* technologies */}
				<section className="section-technologies-1 pt-120 pb-120 bg-black-2">
					<div className="container">
						<div className="text-center tg-heading-subheading animation-style3">
							<div className=" d-flex align-items-center justify-content-center mb-3">
								<span className="line-gradient" />
								<span className="text-uppercase fw-bold text-primary mx-3">Perangkat &amp; DAW</span>
								<span className="line-gradient-reverse" />
							</div>
							<h1 className="mb-3 tg-element-title">
								Peralatan &amp; Sistem Audio <br />
								Andalan Studio Kami
							</h1>
							<p>Kombinasi hardware analog klasik dan workflow DAW modern di ruang kontrol MantaWave</p>
						</div>
					</div>
					<div className="container mt-10">
						<div className="row g-4 justify-content-center">
							<div className="col-lg-4 col-md-6 col-12 wow img-custom-anim-top">
								<div className="card-technologies-1 d-flex align-items-center bg-black-1 flex-column h-100 rounded-3 p-5 gap-4">
									<img src="/assets/imgs/technologies/technologies-1/icon-1.svg" alt="Pro Tools" />
									<h3>Pro Tools Ultimate</h3>
									<p className="fw-regular text-center">DAW utama untuk tracking multitrack 32-channel dengan latensi ultra-rendah dan kompatibilitas penuh antar studio profesional.</p>
								</div>
							</div>
							<div className="col-lg-4 col-md-6 col-12 wow img-custom-anim-top">
								<div className="card-technologies-1 d-flex align-items-center bg-black-1 flex-column h-100 rounded-3 p-5 gap-4">
									<img src="/assets/imgs/technologies/technologies-1/icon-2.svg" alt="SSL & Neve" />
									<h3>Neve &amp; SSL Preamp</h3>
									<p className="fw-regular text-center">Preamp analog berkarakter hangat untuk drum, vokal, dan gitar agar sinyal masuk sudah tebal sejak tahap rekaman.</p>
								</div>
							</div>
							<div className="col-lg-4 col-md-6 col-12 wow img-custom-anim-top">
								<div className="card-technologies-1 d-flex align-items-center bg-black-1 flex-column h-100 rounded-3 p-5 gap-4">
									<img src="/assets/imgs/technologies/technologies-1/icon-3.svg" alt="Neumann & Shure" />
									<h3>Neumann &amp; Shure</h3>
									<p className="fw-regular text-center">Koleksi mikrofon kondensor, dinamik, dan ribbon untuk menangkap detail vokal, akustik, hingga hentakan kick &amp; snare.</p>
								</div>
							</div>
							<div className="col-lg-4 col-md-6 col-12 wow img-custom-anim-top">
								<div className="card-technologies-1 d-flex align-items-center bg-black-1 flex-column h-100 rounded-3 p-5 gap-4">
									<img src="/assets/imgs/technologies/technologies-1/icon-4.svg" alt="Marshall & Ampeg" />
									<h3>Marshall &amp; Ampeg</h3>
									<p className="fw-regular text-center">Ampli gitar tabung dan rig bass legendaris yang selalu dirawat untuk kebutuhan tone rock, pop, punk, maupun metal.</p>
								</div>
							</div>
							<div className="col-lg-4 col-md-6 col-12 wow img-custom-anim-top">
								<div className="card-technologies-1 d-flex align-items-center bg-black-1 flex-column h-100 rounded-3 p-5 gap-4">
									<img src="/assets/imgs/technologies/technologies-1/icon-5.svg" alt="Ableton Live" />
									<h3>Ableton &amp; Sequencer</h3>
									<p className="fw-regular text-center">Integrasi synth, click track, dan live stems untuk band modern yang memadukan instrumen organik dan elektronik.</p>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* our-features-1 */}
				<section className="section-our-features-1 pt-120 pb-120">
					<div className="container">
						<div className="text-center tg-heading-subheading animation-style3">
							<div className=" d-flex align-items-center justify-content-center mb-3">
								<span className="line-gradient" />
								<span className="text-uppercase fw-bold text-primary mx-3">Keunggulan Kami</span>
								<span className="line-gradient-reverse" />
							</div>
							<h1 className="mb-3 tg-element-title">Apa yang Membedakan MantaWave</h1>
							<p className=" wow img-custom-anim-top">
								Kami memadukan akustik terukur, peralatan prima, dan kru audio <br />
								yang benar-benar peduli dengan hasil akhir karyamu.
							</p>
						</div>
						<div className="row mt-10">
							<div className="col-lg-7">
								<img className=" wow img-custom-anim-left" src="/assets/imgs/our-features/our-features-1/img-1.png" alt="fasilitas mantawave 1" />
							</div>
							<div className="col-lg-5 d-flex flex-column flex-md-row gap-5 mt-lg-0 mt-6">
								<div className="card-our-features-1 px-lg-8 wow fadeInUp">
									<span className="fs-3 fw-bold rounded-circle icon-shape icon-lg border border-primary">1</span>
									<h4 className="my-3">Produksi Penuh Satu Atap</h4>
									<p>Dari latihan pra-produksi, tracking, mixing, mastering, sampai video live session bisa selesai di satu lokasi.</p>
								</div>
								<div className="card-our-features-1 px-lg-8 wow fadeInUp mt-lg-auto">
									<span className="fs-3 fw-bold rounded-circle icon-shape icon-lg border border-primary">2</span>
									<h4 className="my-3">Akustik Terkalibrasi</h4>
									<p className="mb-0">Monitoring akurat di control room dan ruang latihan yang tidak memantulkan bising berlebih.</p>
								</div>
							</div>
						</div>
						<div className="row mt-10">
							<div className="col-lg-5 order-2 order-lg-1 d-flex flex-column flex-md-row gap-5 mt-lg-0 mt-6">
								<div className="card-our-features-1 pe-lg-10 wow fadeInUp">
									<span className="fs-3 fw-bold rounded-circle icon-shape icon-lg border border-primary">3</span>
									<h4 className="my-3">Backline Terawat Mingguan</h4>
									<p>Drumhead rutin diganti, tabung ampli dicek, dan kabel instrumen diuji sebelum jadwal sesimu dimulai.</p>
								</div>
								<div className="card-our-features-1 pe-lg-10 wow fadeInUp mt-lg-auto">
									<span className="fs-3 fw-bold rounded-circle icon-shape icon-lg border border-primary">4</span>
									<h4 className="my-3">Operator &amp; Engineer Standby</h4>
									<p className="mb-0">Tak perlu pusing setting mixer—kru kami selalu siap bantu dari awal soundcheck hingga selesai.</p>
								</div>
							</div>
							<div className="col-lg-7 order-1 order-lg-2 pe-lg-8">
								<img className=" wow img-custom-anim-right" src="/assets/imgs/our-features/our-features-1/img-2.png" alt="fasilitas mantawave 2" />
							</div>
						</div>
						<div className="row mt-10">
							<div className="col-lg-7">
								<img className=" wow img-custom-anim-left" src="/assets/imgs/our-features/our-features-1/img-3.png" alt="fasilitas mantawave 3" />
							</div>
							<div className="col-lg-5 d-flex flex-column flex-md-row gap-5 mt-lg-0 mt-6">
								<div className="card-our-features-1 px-lg-8 wow fadeInUp">
									<span className="fs-3 fw-bold rounded-circle icon-shape icon-lg border border-primary">5</span>
									<h4 className="my-3">Lokasi di Gedung Mina Bahari</h4>
									<p>Berada di Kompleks Gedung Mina Bahari, Jl. Medan Merdeka Timur No. 16, Jakarta Pusat — mudah dijangkau pegawai selepas jam kerja.</p>
								</div>
								<div className="card-our-features-1 px-lg-8 wow fadeInUp mt-lg-auto">
									<span className="fs-3 fw-bold rounded-circle icon-shape icon-lg border border-primary">6</span>
									<h4 className="my-3">Gratis Khusus Internal ASN KKP</h4>
									<p className="mb-0">Tanpa biaya sewa maupun uang muka. Cukup ajukan jadwal menggunakan NIP/NIK pegawai dan identitas unit kerja.</p>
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
											<span className="fw-bold lh-sm text-primary ds-1">
												<CountUp className="odometer" enableScrollSpy={true} end={320} />
											</span>
											<p>Lagu Direkam</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="lh-sm text-primary ds-1 fw-bold mb-0">
												<CountUp className="odometer" enableScrollSpy={true} end={5} />M+
											</span>
											<p>Total Streams</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="lh-sm text-primary ds-1 fw-bold"><CountUp className="odometer" enableScrollSpy={true} end={150} />+</span>
											<p>Band Partner</p>
										</div>
									</div>
								</div>
								<div className="col-xl-3 col-lg-4 col-sm-6">
									<div className="counter-item-cover counter-item">
										<div className="content text-center mx-auto">
											<span className="count lh-sm text-primary ds-1 fw-bold"><CountUp className="odometer" enableScrollSpy={true} end={99} />%</span>
											<p>Kepuasan Musisi</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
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
									Didukung oleh sound engineer, produser, dan teknisi <br className="d-none d-lg-block" />
									yang siap membantu <span className="text-white">latihan, rekaman, dan live session</span><br className="d-none d-lg-block" />
									<span className="text-white">bandmu</span> berjalan mulus.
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
				{/* Testimonials 1 */}
				<Testimonials1 />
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
