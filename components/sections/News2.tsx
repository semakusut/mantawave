'use client'
import Link from "next/link"
import { useState } from "react"

export default function News2() {
	const [isTab, setIsTab] = useState(1)
	const handleTab = (i: number) => {
		setIsTab(i)
	}
	return (
		<>

			<section className="section-news-2 pt-120 pb-120 bg-black-2">
				<div className="container tg-heading-subheading animation-style3">
					<div className="d-flex align-items-center mb-3">
						<span className="text-uppercase fw-bold text-primary fs-7 text-nowrap">jurnal studio</span>
						<span className="line ms-4" />
					</div>
					<h2 className="text-end pb-80 Company updates">Kabar MantaWave</h2>
				</div>
				<div className="container">
					<div className="row gy-40">
						<div className="col-lg-7">
							<ul className="news2-tab-wrap list-unstyled pe-lg-10" id="tabs-nav">
								<li className="news2-tab" onMouseEnter={() => handleTab(1)}>
									<div className="news2-tab-item border-white border-bottom border-opacity-10 pb-5" data-bs-toggle="tab" data-bs-target="#tab1">
										<div className="d-flex align-items-center">
											<strong>Recording</strong>
											<div className="line-soft mx-4" />
											<i className="bi bi-calendar-minus-fill text-white" />
											<p className="mb-0 text-uppercase ms-2 fs-7 fw-regular">18 November 2026</p>
										</div>
										<Link href="/blog-details">
											<h2 className="fs-2 mt-3">Checklist Pra-Produksi Band Sebelum Masuk Ruang Rekaman</h2>
										</Link>
									</div>
								</li>
								<li className="news2-tab" onMouseEnter={() => handleTab(2)}>
									<div className="news2-tab-item border-white border-bottom border-opacity-10 pb-5" data-bs-toggle="tab" data-bs-target="#tab2">
										<div className="d-flex align-items-center">
											<strong>Mixing</strong>
											<div className="line-soft mx-4" />
											<i className="bi bi-calendar-minus-fill text-white" />
											<p className="mb-0 text-uppercase ms-2 fs-7 fw-regular">09 November 2026</p>
										</div>
										<Link href="/blog-details">
											<h2 className="fs-2 mt-3">Di Balik Meja Konsol: Alur Mixing dari Raw Track ke Master Siap Rilis</h2>
										</Link>
									</div>
								</li>
								<li className="news2-tab" onMouseEnter={() => handleTab(3)}>
									<div className="news2-tab-item border-white border-bottom border-opacity-10 pb-5" data-bs-toggle="tab" data-bs-target="#tab3">
										<div className="d-flex align-items-center">
											<strong>Latihan</strong>
											<div className="line-soft mx-4" />
											<i className="bi bi-calendar-minus-fill text-white" />
											<p className="mb-0 text-uppercase ms-2 fs-7 fw-regular">28 Oktober 2026</p>
										</div>
										<Link href="/blog-details">
											<h2 className="fs-2 mt-3">Tips Soundcheck Cepat 15 Menit dari Head Engineer MantaWave</h2>
										</Link>
									</div>
								</li>
							</ul>
						</div>
						<div className="col-lg-5 wow img-custom-anim-left">
							<div id="tabs-content">
								<div id="tab1" className="news2-tab-content" style={{ display: `${isTab === 1 ? "block" : "none"}` }}>
									<div className="service-thumb rounded-4overflow-hidden">
										<img className="w-100" src="/assets/imgs/news/news-2/img-1.png" alt="recording session" />
									</div>
								</div>
								<div id="tab2" className="news2-tab-content" style={{ display: `${isTab === 2 ? "block" : "none"}` }}>
									<div className="service-thumb rounded-4overflow-hidden">
										<img className="w-100" src="/assets/imgs/news/news-1/img-2.png" alt="mixing console" />
									</div>
								</div>
								<div id="tab3" className="news2-tab-content" style={{ display: `${isTab === 3 ? "block" : "none"}` }}>
									<div className="service-thumb rounded-4overflow-hidden">
										<img className="w-100" src="/assets/imgs/news/news-1/img-3.png" alt="band rehearsal" />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
