
import Link from "next/link"

export default function Hero2() {
	return (
		<>

			<section className="section-hero-2 position-relative pt-160 overflow-hidden">
				<div className="scroll-move-right position-relative pb-160 pt-lg-150">
					<div className="d-flex align-items-center gap-5 wow img-custom-anim-top position-absolute top-50 start-50 translate-middle">
						<h3 className="stroke fs-300">MantaWave Band Studio</h3>
					</div>
				</div>
				<div className="d-flex flex-column flex-lg-row align-items-lg-end align-items-center justify-content-center gap-5 pt-160 pb-160">
					<div className="card-hero-2 zoom-img px-2 px-md-0">
						<div className="brand opacity-25 d-none d-lg-block">
							<Link href="/contact" className="btn btn-outline-primary"> Booking Sesi </Link>
							<p className="mb-2 mt-1">
								Ruang latihan akustik dengan backline lengkap untuk <br />
								band indie hingga panggung besar. Siap langsung <br />
								colok instrumen dan jamming.
							</p>
						</div>
						<div className="rounded-3 overflow-hidden">
							<img className="w-100 wow img-custom-anim-left" src="/assets/imgs/hero/hero-2/img-1.png" alt="mantawave rehearsal" />
						</div>
					</div>
					<div className="card-hero-2 zoom-img px-2 px-md-0 position-relative">
						<div className="rounded-3 overflow-hidden">
							<img className="w-100 wow img-custom-anim-left" src="/assets/imgs/hero/hero-2/img-2.png" alt="mantawave recording" />
						</div>
						<div className="background-brand position-absolute bottom-0 start-0 z-0 w-100" />
						<div className="brand opacity-0 position-absolute bottom-0 start-0 p-5 w-100">
							<p className="mb-2 mt-1 d-none d-md-block">
								Rekaman multitrack 32-channel, mixing, dan mastering <br />
								oleh sound engineer berpengalaman agar single dan <br />
								album bandmu siap rilis di semua platform.
							</p>
							<Link href="/contact" className="btn btn-outline-primary"> Booking Sesi </Link>
						</div>
					</div>
					<div className="card-hero-2 px-2 zoom-img w-md-50 w-lg-auto px-md-0">
						<div className="rounded-3 overflow-hidden">
							<img className="w-lg-100 wow img-custom-anim-left" src="/assets/imgs/hero/hero-2/img-3.png" alt="mantawave live session" />
						</div>
						<div className="brand opacity-25">
							<p className="mb-2 mt-1">
								Produksi live session multi-kamera lengkap dengan <br />
								lighting panggung dan audio jernih untuk konten <br />
								YouTube, Spotify, dan promo tur.
							</p>
							<Link href="/contact" className="btn btn-outline-primary"> Booking Sesi </Link>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
