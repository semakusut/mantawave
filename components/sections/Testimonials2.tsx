'use client'
import { slider1 } from '@/utils/swiperOptions'
import Link from "next/link"
import { Swiper, SwiperSlide } from "swiper/react"
import CircleText from '../elements/CircleText'

export default function Testimonials2() {
	return (
		<>

			<section className="section-testimonials-2 pt-120 pb-120">
				<div className="container">
					<div className="row justify-content-center">
						<div className="position-relative border border-primary border-opacity-25 icon_160 icon-shape rounded-circle shadow">
							<img className="position-relative" src="/assets/imgs/testimonials/testimonials-2/badge-icon.svg" alt="mantawave" />
							<div className="position-absolute top-50 start-50 translate-middle w-100">
								<CircleText text="MantaWave - Studio Band -" />
							</div>
						</div>
					</div>
				</div>
				<div className="container">
					<div className="row">
						<div className="col lg-10 mx-lg-auto">
							{/* Swiper */}
							<Swiper {...slider1} className="swiper slider-1 mt-10 position-relative">
								<div className="swiper-wrapper position-relative z-1">
									<SwiperSlide className="swiper-slide mb-8">
										<div className="review_comment text-center">
											<div className="group_star">
												<div className="d-flex gap-2 align-items-center d-inline-flex">
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
												</div>
											</div>
											<h4 className="fs-2 mt-3 lh-base">
												“ Akustik Room A di Gedung Mina Bahari rapi banget—suara drum <br className="d-none d-lg-block" />
												dan gitar tidak saling tabrakan. Enak buat latihan rutin <br className="d-none d-lg-block" />pegawai lintas direktorat selepas jam kantor. “
											</h4>
											<Link href="/contact" className="d-inline-block mt-5">
												<h6>Bagas Mahendra</h6>
												<p className="text-primary fw-normal fs-7 text-uppercase mb-0">ASN — Sekretariat Jenderal KKP</p>
											</Link>
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide mb-8">
										<div className="review_comment text-center">
											<div className="group_star">
												<div className="d-flex gap-2 align-items-center d-inline-flex">
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
												</div>
											</div>
											<h4 className="fs-2 mt-3 lh-base">
												“ Persiapan tampil HUT KKP jadi jauh lebih matang karena bisa <br className="d-none d-lg-block" />
												latihan dan rekaman demo di Room B bersama operator audio <br className="d-none d-lg-block" />MantaWave tanpa biaya sewa. “
											</h4>
											<Link href="/contact" className="d-inline-block mt-5">
												<h6>Alya Prameswari</h6>
												<p className="text-primary fw-normal fs-7 text-uppercase mb-0">ASN — Ditjen Penataan Ruang Laut</p>
											</Link>
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide mb-8">
										<div className="review_comment text-center">
											<div className="group_star">
												<div className="d-flex gap-2 align-items-center d-inline-flex">
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
												</div>
											</div>
											<h4 className="fs-2 mt-3 lh-base">
												“ Booking mudah cukup memasukkan NIP dan unit Eselon I. <br className="d-none d-lg-block" />
												Backline selalu prima, snare dan cymbal lengkap, tinggal <br className="d-none d-lg-block" />datang dan langsung latihan. “
											</h4>
											<Link href="/contact" className="d-inline-block mt-5">
												<h6>Reza Kurniawan</h6>
												<p className="text-primary fw-normal fs-7 text-uppercase mb-0">ASN — Ditjen PSDKP KKP</p>
											</Link>
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide mb-8">
										<div className="review_comment text-center">
											<div className="group_star">
												<div className="d-flex gap-2 align-items-center d-inline-flex">
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
													<i className="bi bi-star-fill text-primary" />
												</div>
											</div>
											<h4 className="fs-2 mt-3 lh-base">
												“ Kolaborasi band lintas direktorat makin seru di Deep Stage <br className="d-none d-lg-block" />
												dengan video 4K dan audio multitrack yang rapi untuk <br className="d-none d-lg-block" />dokumentasi peringatan Hari Nusantara. “
											</h4>
											<Link href="/contact" className="d-inline-block mt-5">
												<h6>Kevin Wijaya</h6>
												<p className="text-primary fw-normal fs-7 text-uppercase mb-0">ASN — BPPSDM KP</p>
											</Link>
										</div>
									</SwiperSlide>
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
