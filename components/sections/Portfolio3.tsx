
import Link from "next/link"
import CircleText from '../elements/CircleText'

export default function Portfolio3() {
	return (
		<>

			<section className="section-portfolio-3 pt-120 pb-120">
				<div className="container">
					<div className="row justify-content-center">
						<div className="position-relative border border-primary border-opacity-25 icon_160 icon-shape rounded-circle shadow">
							<img className="position-relative" src="/assets/imgs/template/logo.svg" alt="mantawave" />
							<div className="position-absolute top-50 start-50 translate-middle w-100">
								<CircleText text="MantaWave - Studio Band -" />
							</div>
						</div>
					</div>
					<div className="row mt-110 justify-content-between">
						<div className="col-12">
							<div className="single-portfolio-card-3 tg-img-reveal-item w-100 mb-8" data-fx={1} data-img="assets/imgs/portfolio/portfolio-3/img-1.png">
								<div className="portfolio-card-details position-relative">
									<h4 className="portfolio-card-title">
										<Link href="/game-details"> Gema Bahari Session </Link>
									</h4>
									<p className="portfolio-card-text fs-7 text-primary fw-regular pt-3 text-uppercase border-top border-white border-opacity-10 bg-black-1 position-absolute start-0 top-50 mt-lg-4 mt-md-3 mt-2 w-100">
										Band Internal Setjen KKP
										<span className="ms-3 text-white opacity-50">2026</span>
									</p>
								</div>
							</div>
						</div>
						<div className="col-12">
							<div className="single-portfolio-card-3 tg-img-reveal-item w-100 mb-8" data-fx={1} data-img="assets/imgs/portfolio/portfolio-2/img-1.png">
								<div className="portfolio-card-details position-relative">
									<h4 className="portfolio-card-title">
										<Link href="/game-details"> Gelombang Selatan </Link>
									</h4>
									<p className="portfolio-card-text fs-7 text-primary fw-regular pt-3 text-uppercase border-top border-white border-opacity-10 bg-black-1 position-absolute start-0 top-50 mt-lg-4 mt-md-3 mt-2 w-100">
										Indie Pop Album
										<span className="ms-3 text-white opacity-50">2025</span>
									</p>
								</div>
							</div>
						</div>
						<div className="col-12">
							<div className="single-portfolio-card-3 tg-img-reveal-item w-100 mb-8" data-fx={1} data-img="assets/imgs/portfolio/portfolio-2/img-2.png">
								<div className="portfolio-card-details position-relative">
									<h4 className="portfolio-card-title">
										<Link href="/game-details"> Arus Balik (Live) </Link>
									</h4>
									<p className="portfolio-card-text fs-7 text-primary fw-regular pt-3 text-uppercase border-top border-white border-opacity-10 bg-black-1 position-absolute start-0 top-50 mt-lg-4 mt-md-3 mt-2 w-100">
										Live Session 4K
										<span className="ms-3 text-white opacity-50">2025</span>
									</p>
								</div>
							</div>
						</div>
						<div className="col-12">
							<div className="single-portfolio-card-3 tg-img-reveal-item w-100 mb-8" data-fx={1} data-img="assets/imgs/portfolio/portfolio-2/img-3.png">
								<div className="portfolio-card-details position-relative">
									<h4 className="portfolio-card-title">
										<Link href="/game-details"> Distorsi Pagi </Link>
									</h4>
									<p className="portfolio-card-text fs-7 text-primary fw-regular pt-3 text-uppercase border-top border-white border-opacity-10 bg-black-1 position-absolute start-0 top-50 mt-lg-4 mt-md-3 mt-2 w-100">
										Full Band Tracking
										<span className="ms-3 text-white opacity-50">2026</span>
									</p>
								</div>
							</div>
						</div>
						<div className="col-12">
							<div className="single-portfolio-card-3 tg-img-reveal-item w-100 mb-8" data-fx={1} data-img="assets/imgs/portfolio/portfolio-2/img-4.png">
								<div className="portfolio-card-details position-relative">
									<h4 className="portfolio-card-title">
										<Link href="/game-details"> Harmoni Malam </Link>
									</h4>
									<p className="portfolio-card-text fs-7 text-primary fw-regular pt-3 text-uppercase border-top border-white border-opacity-10 bg-black-1 position-absolute start-0 top-50 mt-lg-4 mt-md-3 mt-2 w-100">
										Jazz &amp; Fusion
										<span className="ms-3 text-white opacity-50">2025</span>
									</p>
								</div>
							</div>
						</div>
					</div>
					<div className="text-center mt-8">
						<Link href="/our-game" className="btn btn-outline-primary">Karya Lainnya</Link>
					</div>
				</div>
			</section>
		</>
	)
}
