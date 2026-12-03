
import Link from "next/link"

export default function WhyChooseUs1() {
	return (
		<>

			<section className="section-why-choose-us-1 position-relative d-flex flex-column">
				<div className="h-100 position-lg-absolute position-relative end-lg-50 bottom-lg-0 order-2">
					<img className="w-100 h-100 wow img-custom-anim-right" src="/assets/imgs/why-choose-us/why-choose-us-1/img-1.png" alt="mantawave studio" />
				</div>
				<div className="container pt-120 pb-120 order-1">
					<div className="row mt-lg-0 mt-8">
						<div className="col-lg-5 col-12 ms-lg-auto tg-heading-subheading animation-style3">
							<div className="d-flex align-items-center mb-2">
								<span className="line-gradient" />
								<span className="text-uppercase fw-bold text-primary ms-3 fs-7">fasilitas internal kkp</span>
							</div>
							<h2 className="position-relative tg-element-title">
								Ruang musik lengkap <br className="d-none d-lg-block" />
								untuk ASN KKP.
							</h2>
							<p className="mt-4">Berlokasi di Kompleks Gedung Mina Bahari, Jl. Medan Merdeka Timur No. 16 — menyediakan akustik terukur, alat musik terawat, dan operator audio gratis khusus internal pegawai KKP.</p>
							<div className="row mt-5">
								<div className="col-md-6 text-start">
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										Akustik kedap suara
									</Link>
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										Backline selalu terawat
									</Link>
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										10 Unit Eselon I KKP
									</Link>
								</div>
								<div className="col-md-6 text-start">
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										Rekaman multitrack
									</Link>
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										Gratis khusus ASN
									</Link>
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/contact">
										<span className="line me-3" />
										Booking via NIP/NIK
									</Link>
								</div>
							</div>
							<Link href="/contact" className="btn btn-outline-primary mt-5"> Booking ASN KKP </Link>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
