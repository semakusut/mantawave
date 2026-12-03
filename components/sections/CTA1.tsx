
import Link from "next/link"

export default function CTA1() {
	return (
		<>

			<section className="section-cta-1 pb-120 d-none d-md-block">
				<div className="container">
					<div className="position-relative">
						<div className="balloon rounded-circle d-flex flex-column align-items-center justify-content-center bg-primary position-relative z-1 mx-auto">
							<h1 className="fs-100 stroke text-primary mb-5 bg-black-1">
								Ayo jamming
								<br />
								<span className="text-dark"> bareng </span>
							</h1>
							<p className="text-dark pb-5 text-center">
								Fasilitas studio band internal ASN Kementerian Kelautan dan Perikanan <br className="d-none d-lg-block" />
								di Kompleks Gedung Mina Bahari, Jl. Medan Merdeka Timur No. 16, Jakarta Pusat.
							</p>
							<div className="d-flex">
								<Link href="/contact" className="btn btn-dark">Booking ASN KKP</Link>
								<a href="mailto:humas.kkp@kkp.go.id" className="btn text-dark ms-lg-3 px-3">humas.kkp@kkp.go.id</a>
							</div>
						</div>
						<img className="rounded-4 opacity-25 position-absolute top-50 start-50 translate-middle z-0" src="/assets/imgs/cta/cta-1/img-bg.png" alt="mantawave cta" />
					</div>
				</div>
			</section>
		</>
	)
}
