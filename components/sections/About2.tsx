
import Link from "next/link"

export default function About2() {
	return (
		<>

			<section className="section-about-2 pt-120 pb-250 overflow-hidden bg-black-2">
				<div className="container">
					<div className="row">
						<div className="col-lg-6 position-relative pe-lg-10">
							<h1 className="fs-150 large-letter d-none d-lg-block position-absolute">Studio</h1>
							<span className="text-uppercase fw-bold text-primary fs-7">khusus internal asn kkp</span>
							<div className="tg-heading-subheading animation-style3">
								<h2 className="position-relative tg-element-title">
									Fasilitas studio band <br className="d-none d-lg-block" />
									Gedung Mina Bahari KKP.
								</h2>
							</div>
							<p className="mt-4">Dari latihan rutin selepas jam kerja, rekaman jingle internal, hingga persiapan penampilan HUT KKP dan Hari Nusantara, MantaWave terbuka bagi pegawai seluruh Eselon I.
							</p>
							<div className="row mt-5">
								<div className="col-md-6 text-start">
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										Akustik kedap presisi
									</Link>
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										Backline siap pakai
									</Link>
								</div>
								<div className="col-md-6 text-start">
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										Gratis untuk ASN KKP
									</Link>
									<Link className="hover-effect-2 text-white mb-4 fw-bold fs-7 d-flex align-items-center" href="/services-1">
										<span className="line me-3" />
										Booking via NIP/NIK
									</Link>
								</div>
							</div>
							<div className="border-bottom border-white opacity-25 my-6" />
							<div className="d-flex">
								<Link href="/contact" className="btn btn-outline-primary">Booking ASN</Link>
								<a href="tel:+62213519070" className="btn text-white ms-lg-3 ">(021) 3519070</a>
							</div>
						</div>
						<div className="col-lg-6 mt-lg-0 mt-5">
							<div className="position-relative d-inline-flex">
								<img className="rounded-4" src="/assets/imgs/about/about-2/img-1.png" alt="mantawave studio" />
								<img className="rounded-4 position-absolute top-100 start-100 translate-middle d-block w-100 d-none d-md-block" src="/assets/imgs/about/about-2/img-2.png" alt="mantawave gear" />
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
