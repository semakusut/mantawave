
import Link from "next/link"

export default function Sponsors1() {
	return (
		<>

			<section className="section-sponsors-1 bg-black-2 position-relative overflow-hidden">
				<div className="container position-relative z-1">
					<div className="bg-primary rounded-4">
						<div className="row border-bottom border-dark mx-8 py-6 align-items-center">
							<div className="col-lg col-md-6 justify-content-center d-flex mb-lg-0 mb-5 align-items-center">
								<img src="/assets/imgs/sponsors/sponsors-1/icon-1.svg" alt="Marshall" />
								<h3 className="fs-3 text-dark mb-0 ms-2">Marshall</h3>
							</div>
							<div className="col-lg col-md-6 justify-content-center d-flex mb-lg-0 mb-5 align-items-center">
								<img src="/assets/imgs/sponsors/sponsors-1/icon-2.svg" alt="Fender" />
								<h3 className="fs-3 text-dark mb-0 ms-2">Fender</h3>
							</div>
							<div className="col-lg col-md-6 justify-content-center d-flex mb-lg-0 mb-5 align-items-center">
								<img src="/assets/imgs/sponsors/sponsors-1/icon-3.svg" alt="Ampeg" />
								<h3 className="fs-3 text-dark mb-0 ms-2">Ampeg</h3>
							</div>
							<div className="col-lg col-md-6 justify-content-center d-flex mb-lg-0 mb-5 align-items-center">
								<img src="/assets/imgs/sponsors/sponsors-1/icon-4.svg" alt="Tama" />
								<h3 className="fs-3 text-dark mb-0 ms-2">Tama</h3>
							</div>
							<div className="col-lg col-md-6 justify-content-center d-flex mb-lg-0 mb-5 align-items-center">
								<img src="/assets/imgs/sponsors/sponsors-1/icon-5.svg" alt="Shure" />
								<h3 className="fs-3 text-dark mb-0 ms-2">Shure</h3>
							</div>
							<div className="col-lg col-md-6 justify-content-center d-flex mb-lg-0 mb-5 align-items-center d-block d-lg-none">
								<img src="/assets/imgs/sponsors/sponsors-1/icon-3.svg" alt="Roland" />
								<h3 className="fs-3 text-dark mb-0 ms-2">Roland</h3>
							</div>
						</div>
						<div className="d-flex flex-column flex-lg-row justify-content-center gap-4 align-items-center py-4">
							<div className="d-flex">
								<img className="avatar avatar-40 rounded-circle border border-primary" src="/assets/imgs/sponsors/sponsors-1/avatar-1.png" alt="band partner 1" />
								<img className="avatar avatar-40 rounded-circle border border-primary" src="/assets/imgs/sponsors/sponsors-1/avatar-2.png" alt="band partner 2" />
								<img className="avatar avatar-40 rounded-circle border border-primary" src="/assets/imgs/sponsors/sponsors-1/avatar-3.png" alt="band partner 3" />
								<img className="avatar avatar-40 rounded-circle border border-primary" src="/assets/imgs/sponsors/sponsors-1/avatar-4.png" alt="band partner 4" />
							</div>
							<p className="text-dark fw-semibold fs-7 mb-0 text-uppercase text-center wow img-custom-anim-left">
								150+ band lokal &amp; musisi sesi percaya pada MantaWave. <br className="d-lg-none d-block" />
								Giliran bandmu berikutnya. <Link href="/contact" className="text-decoration-underline text-dark">Booking sekarang</Link>
							</p>
						</div>
					</div>
				</div>
				<div className="bg-black-1 position-absolute bottom-0 start-0 w-100 h-50 z-0" />
			</section>
		</>
	)
}
