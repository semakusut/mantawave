
import Link from "next/link"

export default function Services1() {
	return (
		<>

			<section className="section-services-1 pt-120 pb-120 bg-black-2">
				<div className="container-fluid">
					<div className="container">
						<div className="row mb-8">
							<div className="col-lg-12">
								<div className="d-flex align-items-center mb-2">
									<span className="line-gradient" />
									<span className="text-uppercase fw-bold text-primary ms-3 fs-7">Layanan Kami</span>
								</div>
								<div className="d-lg-flex justify-content-between align-items-lg-center tg-heading-subheading animation-style3">
									<h2 className="tg-element-title position-relative">Layanan audio lengkap <br />untuk setiap band.</h2>
									<Link href="/contact" className="btn btn-outline-primary mt-lg-0 mt-3"> Booking Sesi </Link>
								</div>
							</div>
						</div>
						<div className="row mb-5">
							<div className="col-lg-5 col-md-8">
								<div className="wow img-custom-anim-top">
									<div className="border-top border-primary opacity-25 mb-4" />
									<div className="d-lg-flex align-items-start">
										<div className="d-flex align-items-center mb-3 mb-lg-0">
											<img src="/assets/imgs/services/services-1/icon-1.svg" alt="studio latihan" />
											<h6 className="mb-0 ms-4"><Link href="/services-details">Studio Latihan</Link> </h6>
										</div>
										<p className="ms-auto">
											Ruang kedap akustik, ampli tabung, <br />
											drum kit pro, dan monitor vokal <br />
											yang selalu siap pakai.
										</p>
									</div>
								</div>
							</div>
						</div>
						<div className="row mb-5">
							<div className="col-lg-5 col-md-8 mx-auto">
								<div className="wow img-custom-anim-top">
									<div className="border-top border-primary opacity-25 mb-4" />
									<div className="d-lg-flex align-items-start">
										<div className="d-flex align-items-center mb-3 mb-lg-0">
											<img src="/assets/imgs/services/services-1/icon-2.svg" alt="rekaman multitrack" />
											<h6 className="mb-0 ms-4"><Link href="/services-details">Rekaman &amp; Mixing</Link> </h6>
										</div>
										<p className="ms-auto">
											Live tracking maupun overdub 32-ch <br />
											dengan preamp analog, mic kondensor, <br />
											dan mastering siap rilis.
										</p>
									</div>
								</div>
							</div>
						</div>
						<div className="row">
							<div className="col-lg-5 col-md-8 ms-auto">
								<div className="wow img-custom-anim-top">
									<div className="border-top border-primary opacity-25 mb-4" />
									<div className="d-lg-flex align-items-start">
										<div className="d-flex align-items-center mb-3 mb-lg-0">
											<img src="/assets/imgs/services/services-1/icon-3.svg" alt="live session" />
											<h6 className="mb-0 ms-4"><Link href="/services-details">Live Session Video</Link> </h6>
										</div>
										<p className="ms-auto">
											Rekaman audio-video multi-kamera <br />
											dan tata cahaya panggung untuk <br />
											showcase dan rilisan YouTube.
										</p>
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
