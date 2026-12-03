
import Link from "next/link"

export default function News1() {
	return (
		<>

			<section className="section-news-1 section-padding bg-black-1">
				<div className="container">
					<div className="row mb-8">
						<div className="col-lg-12">
							<div className="d-flex align-items-center mb-2">
								<span className="line-gradient" />
								<span className="text-uppercase fw-bold text-primary ms-3 fs-7">jurnal studio</span>
							</div>
							<div className="d-lg-flex justify-content-between align-items-lg-center tg-heading-subheading animation-style3">
								<h2 className=" position-relative tg-element-title">Catatan &amp; tips band</h2>
								<Link href="/blog-list" className="btn btn-outline-primary mt-lg-0 mt-3"> Artikel Lainnya </Link>
							</div>
						</div>
					</div>
				</div>
				<div className="pb-5">
					<div className="container">
						<div className="card-scroll">
							<div className="cards">
								<div className="card-custom">
									<div className="card__inner">
										<div className="p-lg-8 p-5 row d-flex border border-primary bg-black-2 rounded-4">
											<div className="col-lg-6 d-flex align-items-start flex-column">
												<div className="tg-heading-subheading animation-style3">
													<div className="d-flex align-items-center">
														<strong>Recording</strong>
														<div className="line-soft mx-4" />
														<i className="bi bi-calendar-minus-fill text-white" />
														<p className="mb-0 ms-2 fs-7 fw-regular">18 November 2026</p>
													</div>
													<h2 className="fs-2 mt-3"><Link href="/blog-details">Checklist pra-produksi band sebelum masuk ruang rekaman agar hemat shift...</Link> </h2>
												</div>
												<Link href="/blog-details" className="btn btn-outline-primary mt-lg-auto mt-3"> Baca selengkapnya </Link>
											</div>
											<div className="col-lg-6 text-end d-block mt-lg-0 mt-5">
												<img className="rounded-4 w-100 w-lg-auto wow img-custom-anim-right" src="/assets/imgs/news/news-1/img-1.png" alt="checklist rekaman band" />
											</div>
										</div>
									</div>
								</div>
								<div className="card-custom">
									<div className="card__inner">
										<div className="p-lg-8 p-5 row d-flex border border-primary bg-black-2 rounded-4">
											<div className="col-lg-6 d-flex align-items-start flex-column">
												<div className="tg-heading-subheading animation-style3">
													<div className="d-flex align-items-center">
														<strong>Mixing</strong>
														<div className="line-soft mx-4" />
														<i className="bi bi-calendar-minus-fill text-white" />
														<p className="mb-0 ms-2 fs-7 fw-regular">09 November 2026</p>
													</div>
													<h2 className="fs-2 mt-3"><Link href="/blog-details">Cara menjaga kick drum dan bass tetap padat saat rilis di Spotify dan Apple Music...</Link> </h2>
												</div>
												<Link href="/blog-details" className="btn btn-outline-primary mt-lg-auto mt-3"> Baca selengkapnya </Link>
											</div>
											<div className="col-lg-6 text-end d-block mt-lg-0 mt-5">
												<img className="rounded-4 w-100 w-lg-auto wow img-custom-anim-right" src="/assets/imgs/news/news-1/img-2.png" alt="mixing drum dan bass" />
											</div>
										</div>
									</div>
								</div>
								<div className="card-custom">
									<div className="card__inner">
										<div className="p-lg-8 p-5 row d-flex border border-primary bg-black-2 rounded-4">
											<div className="col-lg-6 d-flex align-items-start flex-column">
												<div className="tg-heading-subheading animation-style3">
													<div className="d-flex align-items-center">
														<strong>Latihan</strong>
														<div className="line-soft mx-4" />
														<i className="bi bi-calendar-minus-fill text-white" />
														<p className="mb-0 ms-2 fs-7 fw-regular">28 Oktober 2026</p>
													</div>
													<h2 className="fs-2 mt-3"><Link href="/blog-details">Tips mengatur volume ampli dan posisi panggung saat latihan supaya telinga tidak cepat lelah...</Link> </h2>
												</div>
												<Link href="/blog-details" className="btn btn-outline-primary mt-lg-auto mt-3"> Baca selengkapnya </Link>
											</div>
											<div className="col-lg-6 text-end d-block mt-lg-0 mt-5">
												<img className="rounded-4 w-100 w-lg-auto wow img-custom-anim-right" src="/assets/imgs/news/news-1/img-3.png" alt="tips latihan band" />
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
