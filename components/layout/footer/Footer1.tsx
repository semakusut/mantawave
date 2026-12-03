import Link from 'next/link'

export default function Footer1() {
	return (
		<>

			<footer>
				<div className="section-footer position-relative">
					<div className="container-fluid bg-black-2">
						<div className=" container position-relative z-2">
							<div className="row py-90">
								<div className="col-lg-3 pe-5">
									<Link href="/"><img src="/assets/imgs/template/logo.svg" alt="logo mantawave kkp" />
										<span className="text-white fw-bold mb-0 ds-xs-6 ms-2">MantaWave</span>
									</Link>
									<p className="fw-regular mt-5 mb-6">Studio band &amp; ruang kreativitas musik internal khusus ASN Kementerian Kelautan dan Perikanan RI di Kompleks Gedung Mina Bahari, Jakarta Pusat.</p>
									<div className="d-flex gap-2">
										<a href="https://kkp.go.id/" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white border border-end-0 border-light border-opacity-10 icon-shape icon-md">
											<i className="bi bi-globe" />
										</a>
										<a href="https://instagram.com/kkpgoid" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white border border-end-0 border-light border-opacity-10 icon-shape icon-md">
											<i className="bi bi-instagram" />
										</a>
										<a href="https://x.com/kkpgoid" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white border border-light border-opacity-10 icon-shape icon-md">
											<i className="bi bi-twitter-x" />
										</a>
										<a href="https://youtube.com/@KKPGoid" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white border border-start-0 border-light border-opacity-10 icon-shape icon-md">
											<i className="bi bi-youtube" />
										</a>
									</div>
								</div>
								<div className="col-lg-6">
									<div className="row mt-lg-0 mt-8">
										<div className="col-md-4 col-6">
											<div className="d-flex align-items-center mb-5">
												<span className="line-gradient" />
												<span className="text-uppercase fw-bold text-primary ms-3 text-nowrap fs-7">fasilitas</span>
											</div>
											<div className="d-flex flex-column align-items-start">
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/services-details">studio latihan</Link>
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/services-details">rekaman internal</Link>
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/services-details">mixing &amp; audio</Link>
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/services-details">live session</Link>
												<Link className="hover-effect text-capitalize fw-semibold fs-7 opacity-50" href="/services-details">perangkat band</Link>
											</div>
										</div>
										<div className="col-md-4 col-6">
											<div className="d-flex align-items-center mb-5">
												<span className="line-gradient" />
												<span className="text-uppercase fw-bold text-primary ms-3 fs-7">menu utama</span>
											</div>
											<div className="d-flex flex-column align-items-start">
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/">beranda</Link>
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/about-us">tentang studio</Link>
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/services-1">fasilitas</Link>
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/our-game">ruang &amp; karya</Link>
												<Link className="hover-effect text-capitalize mb-4 fw-medium fs-7 opacity-50" href="/jadwal">jadwal studio</Link>
												<Link className="hover-effect text-capitalize fw-semibold fs-7 opacity-50" href="/contact">booking ASN</Link>
											</div>
										</div>
										<div className="col-md-4 col-6">
											<div className="d-flex align-items-center mb-5">
												<span className="line-gradient" />
												<span className="text-uppercase fw-bold text-primary ms-3 fs-7">kontak kkp</span>
											</div>
											<div className="d-flex flex-column align-items-start">
												<p className="fs-7 opacity-50 mb-3">Jl. Medan Merdeka Timur No. 16, Jakarta Pusat 10110</p>
												<a className="hover-effect mb-3 fw-medium fs-7 opacity-50" href="tel:+62213519070">(021) 3519070 Ext. 7433</a>
												<a className="hover-effect mb-3 fw-medium fs-7 opacity-50" href="mailto:humas.kkp@kkp.go.id">humas.kkp@kkp.go.id</a>
												<a className="hover-effect fw-semibold fs-7 opacity-50" href="https://kkp.go.id/" target="_blank" rel="noreferrer">Portal kkp.go.id</a>
											</div>
										</div>
									</div>
								</div>
								<div className="col-lg-3 text-lg-end text-start mt-lg-0 mt-8">
									<div className="d-flex align-items-center justify-content-lg-center mb-5">
										<span className="line-gradient" />
										<Link href="/contact"><span className="text-uppercase fw-bold text-primary ms-3 fs-7">Booking ASN</span></Link>
									</div>
									<Link href="/contact">
										<img src="/assets/imgs/footer-1/img-1.png" alt="mantawave kkp" />
									</Link>
								</div>
							</div>
							<div className="container">
								<div className="row">
									<div className="d-flex flex-column flex-md-row align-items-center justify-content-md-between justify-content-center py-4 px-0">
										<p className="fs-7 fw-medium mb-md-0 mb-3">&copy; {new Date().getFullYear()} <Link href="/" className="fw-semibold">MantaWave Studio</Link> — Fasilitas Internal ASN Kementerian Kelautan dan Perikanan RI</p>
										<div className="d-flex">
											<a href="https://kkp.go.id/" target="_blank" rel="noreferrer" className="link-hover-primary fs-7 text-white fw-medium me-3"> kkp.go.id </a>
											<Link href="/contact" className="link-hover-primary fs-7 text-white fw-medium"> Booking ASN </Link>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</footer>

		</>
	)
}
