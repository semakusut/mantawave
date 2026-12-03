'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link"
import { slider2 } from '@/utils/swiperOptions'

const testimonials = [
	{
		quote: "“ Akustik Room A di Gedung Mina Bahari rapi banget—suara drum dan gitar tidak saling tabrakan. Enak buat latihan bareng teman-teman selepas jam kantor. “",
		name: "Bagas Mahendra",
		role: "ASN — Sekretariat Jenderal KKP",
	},
	{
		quote: "“ Persiapan tampil HUT KKP jadi jauh lebih matang karena bisa langsung latihan dan rekaman demo di Room B dengan pendampingan operator. “",
		name: "Alya Prameswari",
		role: "ASN — Ditjen Penataan Ruang Laut",
	},
	{
		quote: "“ Booking-nya simpel cukup pakai NIP dan pilih unit Eselon I. Peralatan backline terawat, cymbal lengkap, tinggal datang dan langsung main. “",
		name: "Reza Kurniawan",
		role: "ASN — Ditjen PSDKP KKP",
	},
	{
		quote: "“ Kolaborasi band lintas direktorat makin seru di Deep Stage. Video live session dan audionya langsung rapi untuk dokumentasi Hari Nusantara. “",
		name: "Kevin Wijaya",
		role: "ASN — BPPSDM KP",
	},
]

export default function Testimonials3() {
	return (
		<>

			<section className="section-testimonials-3 section-padding bg-black-1">
				<div className="container">
					<div className="text-center border-top pt-120 border-white border-opacity-10 tg-heading-subheading animation-style3">
						<span className="fw-semibold text-primary fs-7"><span className="opacity-25 me-2">+</span> Testimoni ASN
							<span className="opacity-25 ms-2">+</span></span>
						<h2 className="tg-element-title">Kata <span className="stroke text-transparent">pegawai KKP</span></h2>
					</div>
				</div>
				<div className="container">
					<div className="row">
						<div className="col lg-10 mx-lg-auto">
							{/* Swiper */}
							<Swiper {...slider2} className="swiper slider-2 mt-10 position-relative">
								<div className="swiper-wrapper position-relative z-1">
									{testimonials.map((item, idx) => (
										<SwiperSlide key={idx} className="swiper-slide mb-8">
											<div className="review_comment bg-black-2 p-6 border-primary border-opacity-10 border rounded-4 position-relative">
												<div className="group_star">
													<div className="d-flex gap-2 align-items-center d-inline-flex">
														<i className="bi bi-star-fill text-primary" />
														<i className="bi bi-star-fill text-primary" />
														<i className="bi bi-star-fill text-primary" />
														<i className="bi bi-star-fill text-primary" />
														<i className="bi bi-star-fill text-primary" />
													</div>
												</div>
												<h6 className="ds-xs-6 mt-3 lh-base position-relative z-1">{item.quote}</h6>
												<Link href="/contact" className="d-flex align-items-center mt-5 position-relative z-1">
													<svg xmlns="http://www.w3.org/2000/svg" width={49} height={40} viewBox="0 0 49 40" fill="none">
														<path d="M13.6309 23.9619C4.49216 15.2795 22.9167 8.82938 22.9167 8.82938V0C3.53183 0 0 13.4325 0 19.8414V40H22.9167V23.9619H13.6309Z" fill="#005BAC" />
														<path d="M38.9753 23.4938C31.8164 13.3642 48.2612 8.82938 48.2612 8.82938V0C28.8761 0 25.3442 13.4325 25.3442 19.8414V40H48.2612V23.4938H38.9753Z" fill="#005BAC" />
													</svg>
													<div className="ms-3">
														<h6>{item.name}</h6>
														<p className="text-white opacity-50 fw-normal fs-7 text-uppercase mb-0">{item.role}</p>
													</div>
												</Link>
												<div className="position-absolute end-0 bottom-0 me-5 z-0">
													<svg xmlns="http://www.w3.org/2000/svg" width={249} height={206} viewBox="0 0 249 206" fill="none">
														<path d="M70.1994 123.404C23.1346 78.6892 118.021 45.4713 118.021 45.4713V0C18.1889 0 0 69.1775 0 102.183V206H118.021V123.404H70.1994Z" fill="#DCEBF9" />
														<path d="M200.723 120.993C163.855 68.8256 248.545 45.4713 248.545 45.4713V0C148.712 0 130.523 69.1775 130.523 102.183V206H248.545V120.993H200.723Z" fill="#DCEBF9" />
													</svg>
												</div>
											</div>
										</SwiperSlide>
									))}
								</div>
								<div className="swiper-pagination bottom-0" />
							</Swiper>
							{/* Swiper JS */}
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
