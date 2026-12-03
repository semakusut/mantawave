
import Link from "next/link"

export default function Hero1() {
	return (
		<>

			<section className="position-relative overflow-hidden pt-180">
				<div className="container">
					<div className="d-flex align-items-center justify-content-center img-custom-anim-left">
						<h1 className="fs-300 mb-0">Stu</h1>
						<div className="d-block text-center">
							<img className="rounded-4" src="/assets/imgs/hero/hero-1/img-1.png" alt="mantawave studio kkp" />
							<span className="fs-1 text-primary d-block fw-bold">Studio Band KKP</span>
						</div>
						<h1 className="fs-300 mb-0">dio</h1>
					</div>
				</div>
				<div className="container-fluid pb-80 pt-5">
					<div className="text-center position-relative ">
						<img className="rounded-4 z-0 position-relative z-0 img-custom-anim-top" src="/assets/imgs/hero/hero-1/img-2.png" alt="mantawave studio" />
						<div className="position-absolute top-100 start-50 translate-middle">
							<Link href="/our-game" className="hover-up rounded-circle border border-primary text-primary d-block bg-black-1 icon_160 z-2">Studio Kami</Link>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
