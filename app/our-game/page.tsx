'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import dynamic from 'next/dynamic'
const PortfolioFilter = dynamic(() => import('@/components/elements/PortfolioFilter'), {
	ssr: false,
})

import Layout from "@/components/layout/Layout"
import BookingFormKkp from "@/components/sections/BookingFormKkp"
import Link from "next/link"
import { slider5 } from '@/utils/swiperOptions'
import { useState } from 'react'

const faqItems = [
	{
		id: 1,
		question: "Bagaimana cara booking jadwal studio untuk ASN KKP?",
		answer: "Isi formulir booking internal di bawah dengan mencantumkan NIP/NIK pegawai, nama lengkap, Unit Eselon I, dan direktorat/biro asal. Fasilitas studio gratis khusus internal ASN KKP.",
	},
	{
		id: 2,
		question: "Apakah peralatan band sudah tersedia lengkap di setiap ruangan?",
		answer: "Ya. Semua ruangan dilengkapi drum kit full cymbal, ampli gitar tabung, ampli bass, keyboard stand, 3 mikrofon vokal, dan kabel instrumen cadangan.",
	},
	{
		id: 3,
		question: "Apakah hasil rekaman latihan bisa langsung diambil?",
		answer: "Ya. File rekaman stereo latihan maupun raw stems multitrack untuk persiapan acara KKP dapat disalin langsung ke flashdisk atau tautan internal setelah sesi selesai.",
	},
	{
		id: 4,
		question: "Apakah pegawai lintas direktorat boleh bergabung dalam satu sesi?",
		answer: "Tentu saja. Cukup satu penanggung jawab ASN KKP yang mendaftarkan NIP/NIK saat booking dan menuliskan daftar personel dari unit kerja masing-masing di kolom catatan.",
	},
]

export default function OurGame() {
	const [isAccordion, setIsAccordion] = useState<number | null>(1)

	const handleAccordion = (key: number) => {
		setIsAccordion(prevState => prevState === key ? null : key)
	}
	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* page header */}
				<section className="page-header position-relative overflow-hidden">
					<div className="container pt-160 pb-160 position-relative z-1">
						<h1 className="mb-3 text-uppercase">Ruang &amp; Karya Studio</h1>
						<div className="d-flex align-items-center flex-wrap">
							<Link href="/" className="text-secondary">Beranda</Link>
							<div className="align-items-center d-none">
								<span className="mx-2 line-soft bg-secondary" />
								<Link href="/services-1" className="text-secondary">Layanan Studio</Link>
							</div>
							<span className="mx-2 line-soft bg-primary" />
							<Link href="#" className="text-primary">Studio Kami</Link>
						</div>
					</div>
					<div className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0" data-background="assets/imgs/page-header/img-bg-3.png" />
				</section>
				{/* works 2 */}
				<section className="section-works-1 pt-120">
					<div className="container">
						<PortfolioFilter />
					</div>
				</section>
				<div className="container">
					<div className="row text-start pb-120 pt-6">
						<div className="d-flex justify-content-start align-items-center">
							<nav aria-label="Navigasi halaman katalog">
								<ul className="pagination gap-2">
									<li className="page-item">
										<Link className="icon-lg fs-5 page-link pagination_item border-0 rounded-2 icon-shape fw-regular" href="#" aria-label="Sebelumnya">
											<i className="bi bi-caret-left-fill" />
										</Link>
									</li>
									<li className="page-item">
										<Link className="icon-lg fs-5 page-link pagination_item border-0 active rounded-2 icon-shape fw-regular" href="#">1</Link>
									</li>
									<li className="page-item">
										<Link className="icon-lg fs-5 page-link pagination_item border-0 rounded-2 icon-shape fw-regular" href="#">2</Link>
									</li>
									<li className="page-item">
										<Link className="icon-lg fs-5 page-link pagination_item border-0 rounded-2 icon-shape fw-regular" href="#">3</Link>
									</li>
									<li className="page-item">
										<Link className="icon-lg fs-5 page-link pagination_item border-0 rounded-2 icon-shape fw-regular" href="#" aria-label="Berikutnya">
											<i className="bi bi-caret-right-fill" />
										</Link>
									</li>
								</ul>
							</nav>
						</div>
					</div>
				</div>
				{/* FAQs-2 */}
				<section className="section-faqs-2 position-relative section-padding">
					<div className="image-bg position-absolute top-0 start-0 w-100 h-100 z-0" data-background="assets/imgs/faqs/faqs-2/img-bg.png" />
					<div className="position-absolute bottom-0 start-0  d-none d-lg-block">
						<img src="/assets/imgs/faqs/faqs-2/figure-1.png" alt="mantawave faq 1" />
						<div className="ellipses position-absolute">
							<div className="ellipse flickering" />
						</div>
					</div>
					<div className="position-absolute bottom-0 end-0 d-none d-lg-block">
						<img src="/assets/imgs/faqs/faqs-2/figure-2.png" alt="mantawave faq 2" />
					</div>
					<div className="container position-relative z-1">
						<div className="row align-items-center">
							<div className="col-lg-6 mx-auto">
								<div className="mb-8">
									<span className="fw-semibold text-primary fs-7 tg-heading-subheading animation-style3"><span className="opacity-25 me-2">+</span> FAQ <span className="opacity-25 ms-2">+</span></span>
									<h2 className=" tg-element-title">Semua <span className="stroke text-transparent">jawaban</span></h2>
								</div>
								<div className="accordion">
									{faqItems.map((item) => (
										<div key={item.id} className={`px-0 card rounded-3 mb-3 collapse-custom ${isAccordion === item.id ? 'active' : ''}`}>
											<div className="p-0 card-header border-0 rounded-3" onClick={() => handleAccordion(item.id)}>
												<a className={`text-900v p-3 text-white fw-bold d-flex align-items-center ${isAccordion === item.id ? '' : 'collapsed'}`}>
													<span className="m-0 fs-6 fw-bold">{item.question}</span>
													<span className="ms-auto arrow icon-shape icon-sm rounded-circle" />
												</a>
											</div>
											<div id={`collapse${item.id}`} className={`${isAccordion === item.id ? 'collapse show' : 'collapse'}`} data-bs-parent=".accordion">
												<p className="px-3 fs-6">{item.answer}</p>
											</div>
										</div>
									))}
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
