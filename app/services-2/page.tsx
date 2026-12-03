'use client'
import Layout from "@/components/layout/Layout"
import BookingFormKkp from "@/components/sections/BookingFormKkp"
import FAQs1 from "@/components/sections/FAQs1"
import { slider5 } from '@/utils/swiperOptions'
import Link from "next/link"
import { useState } from 'react'
import CountUp from 'react-countup'
import ModalVideo from 'react-modal-video'
import { Swiper, SwiperSlide } from "swiper/react"

const recentWorks = [
	{ img: "img-1.png", tag: "Setjen", title: "Gema Bahari", rating: "4.9", reviews: "Band ASN", plays: "Room B", year: "2026" },
	{ img: "img-2.png", tag: "DJPRL", title: "Nusantara Biru", rating: "4.9", reviews: "Band ASN", plays: "Room A", year: "2026" },
	{ img: "img-3.png", tag: "DJPT", title: "Arus Samudra (Live)", rating: "5.0", reviews: "Live 4K", plays: "Room C", year: "2025" },
	{ img: "img-4.png", tag: "PSDKP", title: "Jaga Laut Kita", rating: "4.9", reviews: "Band ASN", plays: "Room B", year: "2026" },
	{ img: "img-5.png", tag: "DJPB", title: "Harmoni Pesisir", rating: "4.9", reviews: "Akustik", plays: "Room D", year: "2025" },
	{ img: "img-6.png", tag: "PDSPKP", title: "Senandung Bahari", rating: "4.9", reviews: "Band ASN", plays: "Room A", year: "2026" },
	{ img: "img-7.png", tag: "Itjen", title: "Jazz Mina Bahari", rating: "4.8", reviews: "Jazz ASN", plays: "Room C", year: "2025" },
	{ img: "img-8.png", tag: "BPPSDM", title: "Sinyal Terakhir", rating: "4.9", reviews: "Kolaborasi", plays: "Room B", year: "2026" },
]

export default function Services2() {
	const [isOpen, setOpen] = useState(false)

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
							<Link href="#" className="text-primary">Layanan v.2</Link>
						</div>
					</div>
					<div className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0" data-background="assets/imgs/page-header/img-bg-2.png" />
				</section>
				{/* services-5 */}
				<section className="section-services-5 section-padding">
					<div className="container">
						<div className="row">
							<div className="col-lg-5 pe-lg-10 tg-heading-subheading animation-style3">
								<div className="d-flex align-items-center mb-3">
									<span className="line-gradient" />
									<span className="text-uppercase fw-bold text-primary ms-3 fs-7">Yang Kami Tawarkan</span>
								</div>
								<h1 className="mb-0 tg-element-title">Ruang &amp; Sound yang Membuat Band Betah Berkarya</h1>
								<p className="mb-0 mt-4 wow img-custom-anim-top">Setiap band punya dinamika dan karakter suara sendiri. Kami menyiapkan fasilitas latihan, rekaman, mixing, dan live session agar visi musikmu terdengar penuh di telinga pendengar.</p>
								<div className="position-relative">
									<img src="/assets/imgs/services/services-5/img.png" alt="mantawave studio" />
								</div>
							</div>
							<div className="col-lg-7">
								<div className="card-services-5 px-3 py-4 d-flex border-top border-bottom border-secondary mb-3 wow img-custom-anim-top">
									<div>
										<img className="mb-3" src="/assets/imgs/services/services-5/icon-1.svg" alt="studio latihan" />
										<h3 className="mb-3"><Link href="/services-details">Studio Latihan Band</Link> </h3>
										<p>Tiga ruang rehearsal kedap suara dengan full backline Marshall, Fender, Ampeg, dan drum kit lengkap siap pakai untuk latihan rutin maupun persiapan konser.</p>
									</div>
									<div className="icon">
										<Link href="/services-details" className="rounded-circle border border-secondary icon-shape icon-lg">
											<svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 28 28" fill="none">
												<path d="M18.6714 10.9832L8.63038 21.0243L6.98047 19.3744L17.0215 9.33333H8.17142V7H21.0047V19.8333H18.6714V10.9832Z" fill="#005BAC" />
											</svg>
										</Link>
									</div>
								</div>
								<div className="card-services-5 px-3 py-4 d-flex border-top border-bottom border-secondary mb-3 wow img-custom-anim-top">
									<div>
										<img className="mb-3" src="/assets/imgs/services/services-5/icon-2.svg" alt="rekaman multitrack" />
										<h3 className="mb-3"><Link href="/services-details">Rekaman Multitrack</Link> </h3>
										<p>Tracking live full band atau overdub instrumen satu per satu dengan 32-channel interface, preamp analog, dan isolasi booth vokal yang rapat.</p>
									</div>
									<div className="icon">
										<Link href="/services-details" className="rounded-circle border border-secondary icon-shape icon-lg">
											<svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 28 28" fill="none">
												<path d="M18.6714 10.9832L8.63038 21.0243L6.98047 19.3744L17.0215 9.33333H8.17142V7H21.0047V19.8333H18.6714V10.9832Z" fill="#005BAC" />
											</svg>
										</Link>
									</div>
								</div>
								<div className="card-services-5 px-3 py-4 d-flex border-top border-bottom border-secondary mb-3 wow img-custom-anim-top">
									<div>
										<img className="mb-3" src="/assets/imgs/services/services-5/icon-3.svg" alt="mixing mastering" />
										<h3 className="mb-3"><Link href="/services-details">Mixing &amp; Mastering</Link> </h3>
										<p>Pengolahan audio presisi di ruang kontrol terkalibrasi agar single dan albummu terdengar luas, jernih, dan punchy di semua speaker maupun earphone.</p>
									</div>
									<div className="icon">
										<Link href="/services-details" className="rounded-circle border border-secondary icon-shape icon-lg">
											<svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 28 28" fill="none">
												<path d="M18.6714 10.9832L8.63038 21.0243L6.98047 19.3744L17.0215 9.33333H8.17142V7H21.0047V19.8333H18.6714V10.9832Z" fill="#005BAC" />
											</svg>
										</Link>
									</div>
								</div>
								<div className="card-services-5 px-3 py-4 d-flex border-top border-bottom border-secondary mb-3 wow img-custom-anim-top">
									<div>
										<img className="mb-3" src="/assets/imgs/services/services-5/icon-4.svg" alt="live session" />
										<h3 className="mb-3"><Link href="/services-details">Live Session &amp; Acara KKP</Link> </h3>
										<p>Fasilitas panggung mini multi-kamera 4K dengan tata cahaya untuk dokumentasi band ASN, acara peringatan HUT KKP, dan Hari Nusantara.</p>
									</div>
									<div className="icon">
										<Link href="/services-details" className="rounded-circle border border-secondary icon-shape icon-lg">
											<svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 28 28" fill="none">
												<path d="M18.6714 10.9832L8.63038 21.0243L6.98047 19.3744L17.0215 9.33333H8.17142V7H21.0047V19.8333H18.6714V10.9832Z" fill="#005BAC" />
											</svg>
										</Link>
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
				{/* Video 3 */}
				<section className="section-video-3 position-relative bg-black-2">
					<div className="container">
						<div className="position-relative z-1">
							<img className="position-relative z-1 wow img-custom-anim-top" src="/assets/imgs/video/video-3/img.png" alt="sesi rekaman mantawave" />
							<div className="position-absolute top-50 start-50 translate-middle z-2">
								<a onClick={() => setOpen(true)} className="d-inline-flex fs-7 fw-semibold align-items-center bg-primary rounded-circle popup-video hover-up icon-shape icon-xxxl lh-1 text-dark">
									Lihat <br />
									Sesi Kami
								</a>
							</div>
							<div className="scroll-move-right d-none d-md-block">
								<h2 className="fs-128 text-nowrap text-secondary text-uppercase position-absolute top-100 start-50 translate-middle z-0">MantaWave KKP RI <span className="text-primary">&nbsp; / &nbsp;</span> Studio Band Internal ASN</h2>
							</div>
						</div>
						<div className="d-flex justify-content-center mt-8">
							<Link href="/services-details" className="btn btn-primary">Detail Fasilitas</Link>
							<Link href="/contact" className="btn text-white ms-lg-3 ">humas.kkp@kkp.go.id</Link>
						</div>
					</div>
					<div className="bg-black-1 position-absolute bottom-0 start-0 w-100 h-50 z-0" />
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
										<p className="fw-regular">Bedah referensi sound, tempo, struktur lagu, dan kebutuhan instrumen band sebelum jadwal shift dimulai.</p>
										<Link href="/contact" className="fs-7 fw-bold mt-auto"> Konsultasi </Link>
									</div>
								</div>
							</div>
							<div className="col-lg-6 col-md-6 col-12">
								<div className="card-service-2 wow img-custom-anim-top d-flex bg-black-2 flex-column flex-lg-row h-100 flex-row p-5">
									<div className="icon flex-shrink-0">
										<img src="/assets/imgs/steps/steps-1/icon-2.svg" alt="tracking" />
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
										<img src="/assets/imgs/steps/steps-1/icon-3.svg" alt="mixing" />
									</div>
									<div className="content d-flex flex-column flex-grow-1 ms-md-0 ms-lg-5 mt-md-4 mt-lg-0 mt-4">
										<h5><span className="text-primary">03.</span> Editing &amp; Mixing</h5>
										<p className="fw-regular">Comping take terbaik, penyeimbangan frekuensi, dinamika, dan efek ruang bersama seluruh personel band.</p>
										<Link href="/services-details" className="fs-7 fw-bold mt-auto"> Detail Teknis </Link>
									</div>
								</div>
							</div>
							<div className="col-lg-6 col-md-6 col-12">
								<div className="card-service-2 wow img-custom-anim-top d-flex bg-black-2 flex-column flex-lg-row h-100 flex-row p-5">
									<div className="icon flex-shrink-0">
										<img src="/assets/imgs/steps/steps-1/icon-4.svg" alt="mastering" />
									</div>
									<div className="content d-flex flex-column flex-grow-1 ms-md-0 ms-lg-5 mt-md-4 mt-lg-0 mt-4">
										<h5><span className="text-primary">04.</span> Mastering &amp; Serah Terima</h5>
										<p className="fw-regular">Finalisasi audio master siap pakai untuk kegiatan resmi KKP, dokumentasi direktorat, dan arsip digital band ASN.</p>
										<Link href="/contact" className="fs-7 fw-bold mt-auto"> Booking Jadwal </Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* works 1 */}
				<section className="section-works-1 pt-120 pb-150 bg-black-2">
					<div className="container">
						<div className="text-center tg-heading-subheading animation-style3">
							<div className="d-flex align-items-center justify-content-center mb-2">
								<span className="line-gradient" />
								<span className="text-uppercase fw-bold text-primary mx-3">Karya Terbaru</span>
								<span className="line-gradient-reverse" />
							</div>
							<h1 className="mb-4 tg-element-title">Baru Saja Dirilis</h1>
							<p className="mb-0">
								Kumpulan single, EP, dan live session yang baru selesai direkam, <br />
								di-mixing, dan di-mastering di ruang kontrol MantaWave.
							</p>
						</div>
						<div className="row mt-8 position-relative">
							{recentWorks.map((item, idx) => (
								<div key={idx} className="col-lg-3 col-md-6 col-sm-12 position-relative z-1">
									<div className="card-work border-bottom border-primary border-4 mb-8">
										<div className="position-relative">
											<img className="w-100" src={`/assets/imgs/works/works-1/${item.img}`} alt={item.title} />
											<div className="position-absolute top-100 start-0 translate-middle-y ms-4">
												<Link href="/game-details" className="tag-work text-uppercase bg-primary text-dark fw-bold fs-8">{item.tag}</Link>
											</div>
										</div>
										<div className="card-work-content">
											<h5>{item.title}</h5>
											<div className="d-flex gap-3">
												<Link href="/game-details" className="text-secondary border-end border-secondary pe-2 fs-7">KKP RI</Link>
												<Link href="/game-details" className="text-secondary border-end border-secondary pe-2 fs-7">ASN</Link>
												<Link href="/game-details" className="text-secondary fs-7">Mina Bahari</Link>
											</div>
											<div className="card-review d-flex justify-content-between my-4 px-4 py-3 gap-4">
												<div className="start">
													<div className="d-flex">
														<i className="bi bi-star-fill text-primary me-2" />
														<h6>{item.rating}</h6>
													</div>
													<p className="fs-8 mb-0">{item.reviews}</p>
												</div>
												<div className="download">
													<div className="d-flex">
														<svg className="me-2 text-primary" xmlns="http://www.w3.org/2000/svg" width={14} height={15} viewBox="0 0 14 15" fill="none">
															<path d="M13.7644 9.88987C13.6075 9.73286 13.4167 9.6543 13.1924 9.6543H9.28843L8.14422 10.7985C7.81888 11.1125 7.43749 11.2696 7 11.2696C6.56259 11.2696 6.18109 11.1127 5.85578 10.7985L4.71997 9.6543H0.807682C0.583365 9.6543 0.392672 9.73295 0.235574 9.88987C0.078505 10.0469 0 10.2376 0 10.4621V13.1543C0 13.3787 0.078505 13.5694 0.235574 13.7264C0.392643 13.8834 0.583336 13.9619 0.807682 13.9619H13.1924C13.4167 13.9619 13.6075 13.8834 13.7644 13.7264C13.9216 13.5694 14 13.3787 14 13.1543V10.4621C14 10.2376 13.9216 10.0469 13.7644 9.88987ZM10.6095 12.7252C10.5028 12.8318 10.3766 12.885 10.2307 12.885C10.0849 12.885 9.95882 12.8318 9.85214 12.7252C9.74564 12.6186 9.69239 12.4924 9.69239 12.3467C9.69239 12.2009 9.74564 12.0745 9.85214 11.9681C9.95882 11.8614 10.0849 11.8081 10.2307 11.8081C10.3766 11.8081 10.5028 11.8614 10.6095 11.9681C10.716 12.0745 10.7693 12.2009 10.7693 12.3467C10.7693 12.4924 10.716 12.6186 10.6095 12.7252ZM12.7632 12.7252C12.6567 12.8318 12.5305 12.885 12.3846 12.885C12.2388 12.885 12.1126 12.8318 12.006 12.7252C11.8995 12.6186 11.8463 12.4924 11.8463 12.3467C11.8463 12.2009 11.8995 12.0745 12.006 11.9681C12.1126 11.8614 12.2388 11.8081 12.3846 11.8081C12.5304 11.8081 12.6567 11.8614 12.7632 11.9681C12.8698 12.0745 12.9232 12.2009 12.9232 12.3467C12.9232 12.4924 12.8699 12.6186 12.7632 12.7252Z" fill="#005BAC" />
															<path d="M6.62137 10.0328C6.72239 10.1392 6.84857 10.1925 6.99996 10.1925C7.15146 10.1925 7.27749 10.1392 7.37854 10.0328L11.1478 6.26344C11.3217 6.1008 11.361 5.90445 11.2656 5.67448C11.1704 5.45579 11.0049 5.34643 10.7692 5.34631H8.61532V1.57706C8.61532 1.43125 8.56195 1.30503 8.45557 1.19847C8.34889 1.09188 8.22274 1.03857 8.07698 1.03857H5.92293C5.77718 1.03857 5.65096 1.09188 5.54434 1.19847C5.43781 1.30503 5.3845 1.43122 5.3845 1.57706V5.34634H3.23065C2.99496 5.34634 2.82958 5.45582 2.73422 5.6745C2.63892 5.90439 2.67814 6.10083 2.85207 6.26347L6.62137 10.0328Z" fill="#005BAC" />
														</svg>
														<h6>{item.plays}</h6>
													</div>
													<p className="fs-8 mb-0">Lokasi</p>
												</div>
											</div>
											<Link href="/game-details" className="learn-more d-flex align-items-center justify-content-between">
												<span className="fs-8 text-secondary">tahun: {item.year}</span>
												<svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 28 28" fill="none">
													<path d="M18.6714 10.9832L8.63038 21.0243L6.98047 19.3744L17.0215 9.33333H8.17142V7H21.0047V19.8333H18.6714V10.9832Z" fill="#005BAC" />
												</svg>
											</Link>
										</div>
									</div>
								</div>
							))}
							<div className="scroll-move-right position-relative">
								<div className="d-flex align-items-center gap-5 wow img-custom-anim-top position-absolute top-50 start-50 translate-middle z-0">
									<h3 className="stroke fs-300 opacity-25">MantaWave Band Studio</h3>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* FAQs-1 */}
				<FAQs1 />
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
