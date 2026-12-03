import Link from 'next/link'

export default function Footer2() {
	return (
		<>

			<footer>
				<div className="section-footer position-relative">
					<div className="container-fluid bg-black-2">
						<div className="container">
							<div className="row">
								<div className="col-lg-3 d-flex flex-column align-items-center justify-content-center border-end border-start border-opacity-10 border-white pt-10 pt-lg-0">
									<div className="text-center">
										<span className="text-uppercase fw-bold text-primary fs-7">fasilitas</span>
										<div className="d-flex flex-column align-items-center pt-5">
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/services-details">studio latihan</Link>
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/services-details">rekaman internal</Link>
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/services-details">mixing &amp; audio</Link>
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/services-details">live session</Link>
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/services-details">perangkat band</Link>
										</div>
									</div>
								</div>
								<div className="col-lg-6 d-flex flex-column align-items-center justify-content-center py-90 border-end border-start border-start-lg-0 border-opacity-10 border-white">
									<Link href="/"><img src="/assets/imgs/template/logo.svg" alt="logo mantawave kkp" />
										<span className="text-white fw-bold mb-0 ds-xs-6 ms-2">MantaWave</span>
									</Link>
									<p className="fw-regular mt-5 mb-6 text-center px-md-10 px-0">
										Studio band internal khusus pegawai ASN <br />
										Kementerian Kelautan dan Perikanan RI — <br />
										Gedung Mina Bahari, Jl. Medan Merdeka <br />
										Timur No. 16, Jakarta Pusat 10110.
									</p>
									<div className="d-flex gap-2">
										<a href="https://kkp.go.id/" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white border border-end-0 border-light border-opacity-10 icon-shape icon-md"><i className="bi bi-globe" /></a>
										<a href="https://instagram.com/kkpgoid" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white border border-end-0 border-light border-opacity-10 icon-shape icon-md"><i className="bi bi-instagram" /></a>
										<a href="https://x.com/kkpgoid" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white border border-light border-opacity-10 icon-shape icon-md"><i className="bi bi-twitter-x" /></a>
										<a href="https://youtube.com/@KKPGoid" target="_blank" rel="noreferrer" className="social-icons rounded-circle text-white border border-start-0 border-light border-opacity-10 icon-shape icon-md"><i className="bi bi-youtube" /></a>
									</div>
								</div>
								<div className=" col-lg-3 d-flex flex-column align-items-center justify-content-center border-end border-start border-start-lg-0 border-opacity-10 border-white pb-10 pb-lg-0">
									<div className="text-center">
										<span className="text-uppercase fw-bold text-primary fs-7">menu utama</span>
										<div className="d-flex flex-column align-items-center pt-5">
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/about-us">tentang studio</Link>
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/services-1">fasilitas</Link>
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/our-game">ruang &amp; karya</Link>
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/jadwal">jadwal studio</Link>
											<Link className="hover-effect text-capitalize mb-4 fw-semibold fs-7 opacity-50 text-nowrap" href="/contact">booking ASN</Link>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="border-top border-white border-opacity-10" />
					<div className="container-fluid bg-black-2">
						<div className="container">
							<div className="row">
								<div className="d-flex flex-column flex-md-row align-items-center justify-content-md-between justify-content-center py-4 px-md-0">
									<p className="fw-regular mb-md-0 mb-3">&copy; {new Date().getFullYear()} <Link href="/" className="text-white fw-semibold">MantaWave Studio</Link> — Internal ASN KKP RI</p>
									<div className="d-flex">
										<a href="https://kkp.go.id/" target="_blank" rel="noreferrer" className="link-hover-primary-light text-white me-3 fw-semibold"> kkp.go.id </a>
										<Link href="/contact" className="link-hover-primary-light text-white fw-semibold"> Booking ASN </Link>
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
