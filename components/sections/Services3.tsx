
import Link from "next/link"

export default function Services3() {
	return (
		<>
			
			<section className="section-services-3 section-padding bg-black-2">
				<div className="container">
					<div className="text-center">
						<span className="fw-semibold text-primary fs-7"><span className="opacity-25 me-2">+</span> Layanan <span className="opacity-25 ms-2">+</span></span>
						<h2>Keahlian <span className="stroke text-transparent">studio kami</span></h2>
					</div>
					<div className="row mt-8">
						<div className="col-lg-4">
							<div className="card bg-black-1 rounded-4 overflow-hidden mb-lg-0 mb-5">
								<div className="card-body pt-6 px-8">
									<div className="card-title mb-4 pb-4 d-flex align-items-center justify-content-between border-bottom border-white border-opacity-10">
										<h4 className="ds-xs-6">
											<Link href="/services-details">
												Studio <br />
												Latihan Band
											</Link> 
										</h4>
										<img src="/assets/imgs/services/services-3/icon-1.svg" alt="studio latihan" />
									</div>
									<p className="card-text fs-7 mb-5">Ruang akustik nyaman dengan backline terawat dan setting cepat untuk setiap genre.</p>
								</div>
								<img className="ms-6 rounded-top-4 rounded-end-0" src="/assets/imgs/services/services-3/img-1.png" alt="mantawave rehearsal" />
								<Link href="/services-details" className="icon-shape icon_50 bg-primary rounded-4 position-absolute bottom-0 start-0 ms-8 mb-3 opacity-0">
									<img src="/assets/imgs/services/services-3/arrow.svg" alt="detail" />
								</Link> 
							</div>
						</div>
						<div className="col-lg-4">
							<div className="card bg-black-1 rounded-4 overflow-hidden mb-lg-0 mb-5">
								<div className="card-body pt-6 px-8">
									<div className="card-title mb-4 pb-4 d-flex align-items-center justify-content-between border-bottom border-white border-opacity-10">
										<h4 className="ds-xs-6">
											<Link href="/services-details">
												Recording &amp; <br />
												Mixing Pro
											</Link> 
										</h4>
										<img src="/assets/imgs/services/services-3/icon-2.svg" alt="recording mixing" />
									</div>
									<p className="card-text fs-7 mb-5">Rekaman multitrack dan mastering jernih untuk single, EP, maupun album penuh.</p>
								</div>
								<img className="ms-6 rounded-top-4 rounded-end-0" src="/assets/imgs/services/services-3/img-2.png" alt="mantawave recording" />
								<Link href="/services-details" className="icon-shape icon_50 bg-primary rounded-4 position-absolute bottom-0 start-0 ms-8 mb-3 opacity-0">
									<img src="/assets/imgs/services/services-3/arrow.svg" alt="detail" />
								</Link> 
							</div>
						</div>
						<div className="col-lg-4">
							<div className="card bg-black-1 rounded-4 overflow-hidden mb-lg-0 mb-5">
								<div className="card-body pt-6 px-8">
									<div className="card-title mb-4 pb-4 d-flex align-items-center justify-content-between border-bottom border-white border-opacity-10">
										<h4 className="ds-xs-6">
											<Link href="/services-details">
												Live Session <br />
												&amp; Produksi
											</Link> 
										</h4>
										<img src="/assets/imgs/services/services-3/icon-3.svg" alt="live session" />
									</div>
									<p className="card-text fs-7 mb-5">Paket audio-visual panggung mini untuk showcase, promo rilisan, dan konten band.</p>
								</div>
								<img className="ms-6 rounded-top-4 rounded-end-0" src="/assets/imgs/services/services-3/img-3.png" alt="mantawave live session" />
								<Link href="/services-details" className="icon-shape icon_50 bg-primary rounded-4 position-absolute bottom-0 start-0 ms-8 mb-3 opacity-0">
									<img src="/assets/imgs/services/services-3/arrow.svg" alt="detail" />
								</Link> 
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
