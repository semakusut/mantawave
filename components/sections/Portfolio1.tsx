
import Link from "next/link"

export default function Portfolio1() {
	return (
		<>

			<section className="section-portfolio-1 section-padding">
				<div className="container">
					<div className="portfolio-project wow img-custom-anim-top">
						<div className="project d-flex flex-column flex-lg-row align-items-lg-center">
							<div className="d-flex align-items-center gap-4">
								<strong>01</strong>
								<h2 className="mb-0">Room A — Manta Hall</h2>
							</div>
							<div className="d-flex flex-column flex-md-row ms-lg-auto gap-5 gap-lg-0">
								<div className="d-flex align-items-center gap-5 mt-5 mt-lg-0">
									<img className="rounded-4" src="/assets/imgs/portfolio/portfolio-1/img-1.png" alt="Room A Manta Hall" />
									<p className="mb-0">
										VIP Rehearsal <br />
										Marshall &amp; Ampeg <br />
										Drum Tama Starclassic
									</p>
								</div>
								<Link href="/game-details" className="ms-lg-10 ms-auto ps-lg-8 ps-md-6 py-md-5 text-nowrap mt-md-5 mt-lg-0 opacity-25 fw-semibold text-white"> Detail Ruang </Link>
							</div>
						</div>
						<div className="line-bottom border-bottom border-white border-opacity-10 pt-6" />
					</div>
					<div className="portfolio-project wow img-custom-anim-top pt-5">
						<div className="project d-flex flex-column flex-lg-row align-items-lg-center">
							<div className="d-flex align-items-center gap-4">
								<strong>02</strong>
								<h2 className="mb-0">Room B — Wave Control</h2>
							</div>
							<div className="d-flex flex-column flex-md-row ms-lg-auto gap-5 gap-lg-0">
								<div className="d-flex align-items-center gap-5 mt-5 mt-lg-0">
									<img className="rounded-4" src="/assets/imgs/portfolio/portfolio-1/img-2.png" alt="Room B Wave Control" />
									<p className="mb-0">
										Recording 32-Ch <br />
										Neve &amp; API Preamp <br />
										Mixing &amp; Mastering
									</p>
								</div>
								<Link href="/game-details" className="ms-lg-10 ms-auto ps-lg-8 ps-md-6 py-md-5 text-nowrap mt-md-5 mt-lg-0 opacity-25 fw-semibold text-white"> Detail Ruang </Link>
							</div>
						</div>
						<div className="line-bottom border-bottom border-white border-opacity-10 pt-6" />
					</div>
					<div className="portfolio-project wow img-custom-anim-top pt-5">
						<div className="project d-flex flex-column flex-lg-row align-items-lg-center">
							<div className="d-flex align-items-center gap-4">
								<strong>03</strong>
								<h2 className="mb-0">Room C — Deep Stage</h2>
							</div>
							<div className="d-flex flex-column flex-md-row ms-lg-auto gap-5 gap-lg-0">
								<div className="d-flex align-items-center gap-5 mt-5 mt-lg-0">
									<img className="rounded-4" src="/assets/imgs/portfolio/portfolio-1/img-3.png" alt="Room C Deep Stage" />
									<p className="mb-0">
										Live Session 4K <br />
										Lighting Panggung <br />
										Audio Multitrack
									</p>
								</div>
								<Link href="/game-details" className="ms-lg-10 ms-auto ps-lg-8 ps-md-6 py-md-5 text-nowrap mt-md-5 mt-lg-0 opacity-25 fw-semibold text-white"> Detail Ruang </Link>
							</div>
						</div>
						<div className="line-bottom border-bottom border-white border-opacity-10 pt-6" />
					</div>
					<div className="portfolio-project wow img-custom-anim-top pt-5">
						<div className="project d-flex flex-column flex-lg-row align-items-lg-center">
							<div className="d-flex align-items-center gap-4">
								<strong>04</strong>
								<h2 className="mb-0">Room D — Reef Booth</h2>
							</div>
							<div className="d-flex flex-column flex-md-row ms-lg-auto gap-5 gap-lg-0">
								<div className="d-flex align-items-center gap-5 mt-5 mt-lg-0">
									<img className="rounded-4" src="/assets/imgs/portfolio/portfolio-1/img-4.png" alt="Room D Reef Booth" />
									<p className="mb-0">
										Vocal &amp; Overdub <br />
										Mic Neumann U87 <br />
										Akustik Dead Room
									</p>
								</div>
								<Link href="/game-details" className="ms-lg-10 ms-auto ps-lg-8 ps-md-6 py-md-5 text-nowrap mt-md-5 mt-lg-0 opacity-25 fw-semibold text-white"> Detail Ruang </Link>
							</div>
						</div>
						<div className="line-bottom border-bottom border-white border-opacity-10 pt-6" />
					</div>
					<div className="d-flex justify-content-center mt-8 wow img-custom-anim-top">
						<Link href="/our-game" className="hover-up rounded-circle border border-primary text-primary d-block bg-black-1 icon-shape icon_160">Lihat Semua</Link>
					</div>
				</div>
			</section>
		</>
	)
}
