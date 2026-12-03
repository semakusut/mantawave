'use client'
import { Swiper, SwiperSlide } from "swiper/react"
import Layout from "@/components/layout/Layout"
import BookingFormKkp from "@/components/sections/BookingFormKkp"
import Link from "next/link"
import { slider5 } from '@/utils/swiperOptions'
export default function Contact() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* page header */}
				<section className="page-header position-relative overflow-hidden">
					<div className="container pt-160 pb-160 position-relative z-1">
						<h1 className="mb-3 text-uppercase">Booking Studio ASN KKP</h1>
						<div className="d-flex align-items-center flex-wrap">
							<Link href="/" className="text-secondary">Beranda</Link>
							<div className="align-items-center d-none">
								<span className="mx-2 line-soft bg-secondary" />
								<Link href="#" className="text-secondary" />
							</div>
							<span className="mx-2 line-soft bg-primary" />
							<Link href="#" className="text-primary">Booking ASN</Link>
						</div>
					</div>
					<div className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0" data-background="assets/imgs/page-header/img-bg-3.png" />
				</section>
				{/* Booking ASN KKP */}
				<BookingFormKkp />
				<div className="contact-map w-100">
					<iframe src="https://www.google.com/maps?q=Kementerian+Kelautan+dan+Perikanan+Gedung+Mina+Bahari+Jakarta+Pusat&output=embed" height={570} style={{ border: 0, width: "100%" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
				</div>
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
