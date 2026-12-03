
import Link from "next/link"

export default function Services2() {
	return (
		<>

			<section className="section-services-2 pt-120 pb-120 bg-black-2">
				<div className="container tg-heading-subheading animation-style3">
					<div className="d-flex align-items-center mb-3">
						<span className="text-uppercase fw-bold text-primary fs-7  text-nowrap">Layanan Kami</span>
						<span className="line ms-4" />
					</div>
					<h2 className="text-end pb-80 tg-element-title">Apa yang kami kerjakan</h2>
				</div>
				<div className="container">
					<div className="row g-5">
						<div className="col-lg-6 col-md-6 col-12">
							<div className="card-service-2 d-flex flex-md-column flex-lg-row flex-column p-5 wow img-custom-anim-left">
								<div className="icon flex-shrink-0">
									<img src="/assets/imgs/services/services-2/icon-1.svg" alt="studio latihan" />
								</div>
								<div className="content flex-grow-1 ms-0 ms-md-0 ms-lg-5 mt-4 mt-md-4 mt-lg-0 mt-0">
									<h5 className="ds-xs-6"><Link href="/services-details">Studio Latihan Band</Link> </h5>
									<p className="fw-regular">Tiga pilihan ruang rehearsal kedap suara dengan AC dingin, ampli Marshall &amp; Fender, bass Ampeg, dan drum kit full cymbal.</p>
									<Link href="/services-details" className="fs-7 fw-bold"> Selengkapnya </Link>
								</div>
							</div>
						</div>
						<div className="col-lg-6 col-md-6 col-12">
							<div className="card-service-2 d-flex flex-md-column flex-lg-row flex-column p-5 wow img-custom-anim-left">
								<div className="icon flex-shrink-0">
									<img src="/assets/imgs/services/services-2/icon-2.svg" alt="rekaman multitrack" />
								</div>
								<div className="content flex-grow-1 ms-0 ms-md-0 ms-lg-5 mt-4 mt-md-4 mt-lg-0 mt-0">
									<h5 className="ds-xs-6"><Link href="/services-details">Rekaman Multitrack</Link> </h5>
									<p className="fw-regular">Tracking instrumen terpisah atau live full band dengan kontrol ruang terisolasi dan operator audio yang mendampingi penuh.</p>
									<Link href="/services-details" className="fs-7 fw-bold"> Selengkapnya </Link>
								</div>
							</div>
						</div>
						<div className="col-lg-6 col-md-6 col-12">
							<div className="card-service-2 d-flex flex-md-column flex-lg-row flex-column p-5 wow img-custom-anim-left">
								<div className="icon flex-shrink-0">
									<img src="/assets/imgs/services/services-2/icon-3.svg" alt="mixing mastering" />
								</div>
								<div className="content flex-grow-1 ms-0 ms-md-0 ms-lg-5 mt-4 mt-md-4 mt-lg-0 mt-0">
									<h5 className="ds-xs-6"><Link href="/services-details">Mixing &amp; Mastering</Link> </h5>
									<p className="fw-regular">Keseimbangan frekuensi, dinamika punchy, dan standar loudness untuk Spotify, Apple Music, dan rilisan fisik.</p>
									<Link href="/services-details" className="fs-7 fw-bold"> Selengkapnya </Link>
								</div>
							</div>
						</div>
						<div className="col-lg-6 col-md-6 col-12">
							<div className="card-service-2 d-flex flex-md-column flex-lg-row flex-column p-5 wow img-custom-anim-left">
								<div className="icon flex-shrink-0">
									<img src="/assets/imgs/services/services-2/icon-4.svg" alt="live session" />
								</div>
								<div className="content flex-grow-1 ms-0 ms-md-0 ms-lg-5 mt-4 mt-md-4 mt-lg-0 mt-0">
									<h5 className="ds-xs-6"><Link href="/services-details">Live Session &amp; Acara KKP</Link> </h5>
									<p className="fw-regular">Produksi video live performance 4K multi-kamera serta dukungan instrumen untuk kegiatan resmi dan HUT KKP.</p>
									<Link href="/services-details" className="fs-7 fw-bold"> Selengkapnya </Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
