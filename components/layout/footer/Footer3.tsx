import Link from 'next/link'

export default function Footer3() {
	return (
		<>

			<footer>
				<div className="section-footer position-relative">
					<div className="container-fluid bg-primary">
						<div className="container position-relative pt-120 pb-120 z-2">
							<div className="row align-items-stretch">
								<div className="col-lg-6 border-end-lg border-dark">
									<div className="d-flex flex-column align-items-start">
										<Link href="/" className="mb-auto">
											<img src="/assets/imgs/template/logo-dark.svg" alt="logo mantawave kkp" />
											<span className="text-dark fw-bold mb-0 ds-xs-6 ms-2">MantaWave</span>
										</Link>
										<h2 className="text-dark mt-8 wow img-custom-anim-left">
											Ruang musik internal <br />
											<span className="stroke text-primary bg-black-1">khusus ASN KKP RI</span>
										</h2>
										<Link href="/contact" className="btn btn-dark mt-5">Ajukan Booking ASN</Link>
									</div>
								</div>
								<div className="col-lg-6 justify-content-end">
									<div className="row mt-lg-0 mt-5 ms-lg-10">
										<div className="col-md-4 col-6 py-3">
											<span className="text-uppercase fw-bold text-dark fs-7">fasilitas</span>
											<div className="d-flex flex-column align-items-start pt-5">
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/services-details">studio latihan</Link>
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/services-details">rekaman internal</Link>
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/services-details">mixing &amp; audio</Link>
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/services-details">live session</Link>
											</div>
										</div>
										<div className="col-md-4 col-6 py-3">
											<span className="text-uppercase fw-bold text-dark fs-7">menu utama</span>
											<div className="d-flex flex-column align-items-start pt-5">
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/about-us">tentang studio</Link>
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/services-1">fasilitas</Link>
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/our-game">ruang &amp; karya</Link>
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/jadwal">jadwal studio</Link>
												<Link className="text-dark text-capitalize mb-4 fw-semibold fs-7 opacity-75" href="/contact">booking ASN</Link>
											</div>
										</div>
										<div className="col-md-4 col-6 py-3">
											<span className="text-uppercase fw-bold text-dark fs-7">kkp ri</span>
											<div className="d-flex flex-column align-items-start pt-5">
												<a className="text-dark mb-4 fw-semibold fs-7 opacity-75" href="https://kkp.go.id/" target="_blank" rel="noreferrer">Portal kkp.go.id</a>
												<a className="text-dark mb-4 fw-semibold fs-7 opacity-75" href="tel:+62213519070">(021) 3519070</a>
												<a className="text-dark mb-4 fw-semibold fs-7 opacity-75" href="mailto:humas.kkp@kkp.go.id">humas.kkp@kkp.go.id</a>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="position-absolute bottom-0 end-0 pe-8 pb-8">
						<img src="/assets/imgs/template/logo-large.svg" alt="mantawave kkp" />
					</div>
				</div>
			</footer>

		</>
	)
}
