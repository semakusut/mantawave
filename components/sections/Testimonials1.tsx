'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link"
import { slider1Thumb } from '@/utils/swiperOptions'

export default function Testimonials1() {
	return (
		<>

			<section className="section-testimonials-1 pt-120 @@classList bg-black-2">
				<div className="container">
					<div className="text-center tg-heading-subheading animation-style3">
						<div className="d-flex align-items-center justify-content-center mb-2">
							<span className="line-gradient" />
							<span className="text-uppercase fw-bold text-primary mx-3">testimoni asn kkp</span>
							<span className="line-gradient-reverse" />
						</div>
						<h2 className="tg-element-title">
							Kata pegawai KKP yang <br />
							berlatih di sini
						</h2>
					</div>
				</div>
				<div className="container position-relative pt-8 pb-120">
					<div className="row wow img-custom-anim-left position-relative z-1">
						<div className="col-lg-2 position-relative">
							<Swiper {...slider1Thumb} className="slider-1-thumb swiper">
								<div className="swiper-wrapper">
									<SwiperSlide>
										<div className="avatar avatar-80 position-relative overflow-hidden">
											<img src="/assets/imgs/testimonials/testimonials-1/avatar-1.png" alt="testimoni musisi 1" />
										</div>
									</SwiperSlide>
									<SwiperSlide>
										<div className="avatar avatar-80 position-relative overflow-hidden">
											<img src="/assets/imgs/testimonials/testimonials-1/avatar-2.png" alt="testimoni musisi 2" />
										</div>
									</SwiperSlide>
									<SwiperSlide>
										<div className="avatar avatar-80 position-relative overflow-hidden">
											<img src="/assets/imgs/testimonials/testimonials-1/avatar-3.png" alt="testimoni musisi 3" />
										</div>
									</SwiperSlide>
									<SwiperSlide>
										<div className="avatar avatar-80 position-relative overflow-hidden">
											<img src="/assets/imgs/testimonials/testimonials-1/avatar-4.png" alt="testimoni musisi 4" />
										</div>
									</SwiperSlide>
								</div>
							</Swiper>
						</div>
						<div className="col-lg-10 mt-lg-0 mt-10 wow img-custom-anim-left">
							{/* Swiper */}
							<div className="swiper slider ms-5 position-relative">
								<div className="swiper-wrapper position-relative z-1">
									<div className="swiper-slide position-relative">
										<div className="review_comment">
											<div className="group_star">
												<div className="d-flex gap-2 align-items-center d-inline-flex">
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
												</div>
											</div>
											<h4 className="fs-2 mb-6 mt-4 lh-base">“ Akustik Room A di Gedung Mina Bahari beneran rapi—suara drum dan gitar tidak saling tabrakan. Enak buat latihan bareng selepas jam kantor. “</h4>
											<Link href="/contact" className="d-inline-block">
												<h6>Bagas Mahendra</h6>
												<p className="text-primary fw-normal fs-7 text-uppercase mb-0">ASN — Sekretariat Jenderal KKP</p>
											</Link>
										</div>
									</div>
									<div className="swiper-slide position-relative">
										<div className="review_comment position-relative z-1">
											<div className="group_star">
												<div className="d-flex gap-2 align-items-center d-inline-flex">
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
												</div>
											</div>
											<h4 className="fs-2 mb-6 mt-4 lh-base">“ Persiapan tampil HUT KKP jadi jauh lebih matang karena bisa latihan dan rekaman demo di Room B didampingi operator studio. “</h4>
											<Link href="/contact" className="d-inline-block">
												<h6>Alya Prameswari</h6>
												<p className="text-primary fw-normal fs-7 text-uppercase mb-0">ASN — Ditjen Penataan Ruang Laut</p>
											</Link>
										</div>
									</div>
									<div className="swiper-slide position-relative">
										<div className="review_comment position-relative z-1">
											<div className="group_star">
												<div className="d-flex gap-2 align-items-center d-inline-flex">
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
												</div>
											</div>
											<h4 className="fs-2 mb-6 mt-4 lh-base">“ Booking gampang cukup pakai NIP dan pilih direktorat. Backline terawat, cymbal lengkap, tinggal datang dan langsung jamming. “</h4>
											<Link href="/contact" className="d-inline-block">
												<h6>Reza Kurniawan</h6>
												<p className="text-primary fw-normal fs-7 text-uppercase mb-0">ASN — Ditjen PSDKP KKP</p>
											</Link>
										</div>
									</div>
									<div className="swiper-slide position-relative">
										<div className="review_comment position-relative z-1">
											<div className="group_star">
												<div className="d-flex gap-2 align-items-center d-inline-flex">
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
												</div>
											</div>
											<h4 className="fs-2 mb-6 mt-4 lh-base">“ Kolaborasi band lintas direktorat makin seru di Deep Stage. Video 4K dan multitrack audio langsung siap untuk dokumentasi Hari Nusantara. “</h4>
											<Link href="/contact" className="d-inline-block">
												<h6>Kevin Wijaya</h6>
												<p className="text-primary fw-normal fs-7 text-uppercase mb-0">ASN — BPPSDM KP</p>
											</Link>
										</div>
									</div>
								</div>
							</div>
							{/* Swiper JS */}
						</div>
					</div>
					<img className="pe-4 position-absolute bottom-0 end-0 z-0" src="/assets/imgs/testimonials/testimonials-1/icon-1.svg" alt="kutipan" />
				</div>
			</section>
		</>
	)
}
