'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link"
import { slider3 } from '@/utils/swiperOptions'

const articles = [
	{ img: "/assets/imgs/news/news-3/img-1.png", cat: "Recording", date: "18 November 2026", title: "Checklist pra-produksi band sebelum masuk ruang rekaman..." },
	{ img: "/assets/imgs/news/news-3/img-2.png", cat: "Mixing", date: "09 November 2026", title: "Cara menjaga kick drum dan bass tetap padat untuk Spotify..." },
	{ img: "/assets/imgs/news/news-3/img-3.png", cat: "Latihan", date: "28 Oktober 2026", title: "Tips mengatur volume ampli agar latihan band makin rapat..." },
	{ img: "/assets/imgs/news/news-3/img-1.png", cat: "Live Session", date: "15 Oktober 2026", title: "Persiapan live session multi-kamera dalam satu shift studio..." },
	{ img: "/assets/imgs/news/news-3/img-2.png", cat: "Gear", date: "03 Oktober 2026", title: "Memilih mikrofon drum & vokal sesuai karakter genre band..." },
	{ img: "/assets/imgs/news/news-3/img-3.png", cat: "Rilisan", date: "21 September 2026", title: "Panduan loudness mastering untuk distribusi digital 2026..." },
]

export default function News3() {
	return (
		<>

			<section className="section-news-3 section-padding" data-background="assets/imgs/news/news-3/img-bg.png">
				<div className="container">
					<div className="text-center">
						<span className="fw-semibold text-primary fs-7"><span className="opacity-25 me-2">+</span> Jurnal <span className="opacity-25 ms-2">+</span></span>
						<h2>Catatan <span className="stroke text-transparent">studio</span></h2>
					</div>
				</div>
				<div className="container">
					<div className="row">
						<div className="col lg-10 mx-lg-auto">
							{/* Swiper */}
							<Swiper {...slider3} className="swiper slider-3 mt-10">
								<div className="swiper-wrapper z-1">
									{articles.map((item, idx) => (
										<SwiperSlide key={idx}>
											<div className="card bg-transparent">
												<Link href="/blog-details"><img className="rounded-4" src={item.img} alt={item.title} /></Link>
												<div className="card-body px-0">
													<div className="d-flex align-items-center my-3">
														<Link href="/blog-list"><strong>{item.cat}</strong></Link>
														<div className="line-soft mx-4" />
														<i className="bi bi-calendar-minus-fill text-white" />
														<p className="mb-0 text-uppercase ms-2 fs-7 fw-regular">{item.date}</p>
													</div>
													<h2 className="fs-4 mt-3">
														<Link href="/blog-details">{item.title}</Link>
													</h2>
												</div>
											</div>
										</SwiperSlide>
									))}
								</div>
							</Swiper>
							{/* Swiper JS */}
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
