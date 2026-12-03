
import Link from "next/link"

export default function Hero3() {
	return (
		<>

			<section className="section-hero-3 position-relative">
				<div className="bg" data-background="assets/imgs/hero/hero-3/img-bg.png" />
				<div className="container position-absolute top-50 start-50 translate-middle z-1">
					<div className="row position-relative z-2">
						<div className="col-lg-6">
							<span className="fw-semibold text-primary fs-7"><span className="opacity-25 me-2">+</span> Studio Band ASN KKP</span>
							<h2 className="fs-96 text-white wow img-custom-anim-left">MantaWave</h2>
							<div className="d-flex align-items-center">
								<div className="rounded-4 overflow-hidden zoom-img">
									<img className="wow img-custom-anim-left" src="/assets/imgs/hero/hero-3/img-1.png" alt="mantawave studio" />
								</div>
								<h2 className="fs-96 mb-0 ms-4 stroke wow img-custom-anim-left">KKP RI</h2>
							</div>
							<div className="d-flex mt-8">
								<Link href="/contact" className="btn btn-primary">Booking ASN</Link>
								<Link href="/contact" className="btn text-white ms-lg-3">humas.kkp@kkp.go.id</Link>
							</div>
						</div>
					</div>
					<div className="figure-group position-absolute">
						<div className="position-relative">
							<img className="position-relative z-1" src="/assets/imgs/hero/hero-3/figure.png" alt="mantawave audio" />
							<div className="ball-background position-absolute top-50 start-50 translate-middle ms-10 z-0" />
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
