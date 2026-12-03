
import Link from "next/link"

export default function About1() {
	return (
		<>

			<section className="section-about-1 pt-120 pb-250 overflow-hidden">
				<div className="container-fluid">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-2 position-relative align-self-stretch d-none d-lg-block">
								<div className="img-1 position-lg-absolute mb-lg-0 mb-10">
									<img className="rounded-4 img-custom-anim-left" src="/assets/imgs/about/about-1/img-1.png" alt="mantawave studio" />
								</div>
							</div>
							<div className="col-lg-7 position-relative tg-heading-subheading animation-style3">
								<h1 className="fs-150 large-letter position-absolute d-none d-md-block">Studio</h1>
								<h3 className="ds-xs-3 mb-8 tg-element-title">
									Studio band internal ASN <br className="d-none d-lg-block" />
									<strong>Kementerian Kelautan &amp; Perikanan.</strong>
								</h3>
								<span className="ds-xs-6 fw-bold wow img-custom-anim-left">Fasilitas Gedung Mina Bahari</span>
								<div className="row pt-3 wow img-custom-anim-left">
									<div className="col-md-6 pe-lg-3">
										<p>MantaWave hadir di Jl. Medan Merdeka Timur No. 16, Jakarta Pusat sebagai ruang berkarya, latihan band, dan rekaman khusus internal ASN KKP.</p>
									</div>
									<div className="col-md-6">
										<p>Didukung akustik terukur dan backline terawat untuk mempererat sinergi pegawai lintas Eselon I dan direktorat secara gratis.</p>
									</div>
								</div>
								<Link href="/contact" className="btn btn-outline-primary mt-5"> Booking ASN KKP </Link>
							</div>
							<div className="col-lg-3 text-center">
								<div className="position-relative mt-lg-0 mt-5">
									<img className="rounded-4 img-2 opacity-25" src="/assets/imgs/about/about-1/img-2.png" alt="mantawave studio" />
									<img className="rounded-4 position-absolute img-3" src="/assets/imgs/about/about-1/img-3.png" alt="mantawave studio" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
