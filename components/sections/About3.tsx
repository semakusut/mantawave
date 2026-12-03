
import Link from "next/link"

export default function About3() {
	return (
		<>

			<section className="section-about-3 section-padding">
				<div className="container">
					<div className="row align-items-center">
						<div className="col-lg-5">
							<div className="rounded-4 overflow-hidden zoom-img d-inline-block mb-lg-0 mb-8">
								<img src="/assets/imgs/about/about-3/img-1.png" alt="mantawave studio" />
							</div>
						</div>
						<div className="col-lg-6 offset-lg-1 tg-heading-subheading animation-style3">
							<span className="fw-semibold text-primary fs-7"><span className="opacity-25 me-2">+</span> Fasilitas
								Internal KKP</span>
							<h3 className="ds-xs-3 mb-8 tg-element-title">
								Studio band internal ASN <br className="d-none d-lg-block" />
								di <strong>Gedung Mina Bahari KKP.</strong>
							</h3>
							<span className="ds-xs-6 fw-bold wow img-custom-anim-left">Visi &amp; tujuan</span>
							<div className="row pt-3">
								<div className="col-md-6 pe-lg-3 wow img-custom-anim-left">
									<p>Menyediakan ruang latihan nyaman dengan instrumen terawat sehingga pegawai lintas direktorat KKP dapat berkolaborasi dalam musik.
									</p>
								</div>
								<div className="col-md-6 wow img-custom-anim-left">
									<p>Mendukung rekaman dan live session internal untuk acara resmi, Hari Nusantara, dan kegiatan kebersamaan Kementerian.</p>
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
