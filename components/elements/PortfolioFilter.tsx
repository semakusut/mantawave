'use client'

import Isotope from "isotope-layout"
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from "react"

const studioSessions = [
	{ img: "/assets/imgs/works/works-2/img-1.png", filter: "Rock", tag: "Setjen", title: "Gema Bahari", platforms: ["KKP RI", "ASN", "Mina Bahari"], rating: "4.9", reviews: "Band ASN", plays: "Room B", year: "2026" },
	{ img: "/assets/imgs/works/works-2/img-2.png", filter: "Indie", tag: "DJPRL", title: "Nusantara Biru", platforms: ["KKP RI", "ASN", "Mina Bahari"], rating: "4.9", reviews: "Band ASN", plays: "Room A", year: "2026" },
	{ img: "/assets/imgs/works/works-2/img-3.png", filter: "Live", tag: "Live Session", title: "Arus Samudra (Live)", platforms: ["KKP RI", "Live 4K", "Room C"], rating: "5.0", reviews: "HUT KKP", plays: "Room C", year: "2025" },
	{ img: "/assets/imgs/works/works-2/img-4.png", filter: "Akustik", tag: "DJPB", title: "Harmoni Pesisir", platforms: ["KKP RI", "Akustik", "ASN"], rating: "4.8", reviews: "Band ASN", plays: "Room D", year: "2025" },
	{ img: "/assets/imgs/works/works-2/img-5.png", filter: "Rock", tag: "PSDKP", title: "Jaga Laut Kita", platforms: ["KKP RI", "ASN", "Mina Bahari"], rating: "4.9", reviews: "Band ASN", plays: "Room B", year: "2026" },
	{ img: "/assets/imgs/works/works-2/img-6.png", filter: "Metal", tag: "DJPT", title: "Ombak Timur", platforms: ["KKP RI", "ASN", "Mina Bahari"], rating: "4.9", reviews: "Band ASN", plays: "Room A", year: "2025" },
	{ img: "/assets/imgs/works/works-2/img-7.png", filter: "Jazz", tag: "Itjen", title: "Jazz Mina Bahari", platforms: ["KKP RI", "Jazz", "ASN"], rating: "4.8", reviews: "Band ASN", plays: "Room C", year: "2025" },
	{ img: "/assets/imgs/works/works-2/img-8.png", filter: "Indie", tag: "PDSPKP", title: "Senandung Bahari", platforms: ["KKP RI", "ASN", "Mina Bahari"], rating: "4.9", reviews: "Band ASN", plays: "Room A", year: "2026" },
	{ img: "/assets/imgs/works/works-2/img-9.png", filter: "Live", tag: "Live Session", title: "Manta KKP Vol. 4", platforms: ["KKP RI", "Live 4K", "Room C"], rating: "5.0", reviews: "Hari Nusantara", plays: "Room C", year: "2026" },
	{ img: "/assets/imgs/works/works-2/img-10.png", filter: "Rock", tag: "DJPK", title: "Cakrawala Laut", platforms: ["KKP RI", "ASN", "Mina Bahari"], rating: "4.8", reviews: "Band ASN", plays: "Room B", year: "2025" },
	{ img: "/assets/imgs/works/works-2/img-11.png", filter: "Pop", tag: "BPPSDM", title: "Sinyal Bahari", platforms: ["KKP RI", "ASN", "Mina Bahari"], rating: "4.9", reviews: "Band ASN", plays: "Room A", year: "2026" },
	{ img: "/assets/imgs/works/works-2/img-12.png", filter: "Jazz", tag: "BPPMHKP", title: "Groove Merdeka Timur", platforms: ["KKP RI", "Jazz", "ASN"], rating: "4.9", reviews: "Band ASN", plays: "Room D", year: "2025" },
]

export default function PortfolioFilter() {
	const isotope = useRef<Isotope | null>(null)
	const [filterKey, setFilterKey] = useState<string>("*")

	useEffect(() => {
		const timer = setTimeout(() => {
			isotope.current = new Isotope(".masonary-active", {
				itemSelector: ".filter-item",
				percentPosition: true,
				masonry: {
					columnWidth: ".filter-item",
				},
			})
		}, 1000)

		return () => {
			clearTimeout(timer)
			isotope.current?.destroy()
		}
	}, [])

	useEffect(() => {
		if (isotope.current) {
			isotope.current.arrange({
				filter: filterKey === "*" ? "*" : `.${filterKey}`,
			})
		}
	}, [filterKey])

	const handleFilterKeyChange = useCallback(
		(key: string) => () => {
			setFilterKey(key)
		},
		[]
	)

	const activeBtn = (value: string): string => (value === filterKey ? "btn filter-btn mb-2 me-2 text-uppercase active" : "btn filter-btn mb-2 me-2 text-uppercase")

	return (
		<>
			<div className="row">
				<div className="col-lg-8">
					<h3 className="text-secondary">
						Jelajahi <span className="text-white">katalog karya</span> yang direkam di <span className="text-white">MantaWave Studio</span> dari berbagai <span className="text-white">band dan genre musik lintas panggung</span>
					</h3>
				</div>
				<div className="col-12">
					<div className="text-start mt-8">
						<div className="button-group filter-button-group filter-menu-active">
							<button className={activeBtn("*")} onClick={handleFilterKeyChange("*")}>Semua Karya</button>
							<button className={activeBtn("Rock")} onClick={handleFilterKeyChange("Rock")}>Rock</button>
							<button className={activeBtn("Indie")} onClick={handleFilterKeyChange("Indie")}>Indie</button>
							<button className={activeBtn("Pop")} onClick={handleFilterKeyChange("Pop")}>Pop</button>
							<button className={activeBtn("Live")} onClick={handleFilterKeyChange("Live")}>Live Session</button>
							<button className={activeBtn("Akustik")} onClick={handleFilterKeyChange("Akustik")}>Akustik</button>
							<button className={activeBtn("Jazz")} onClick={handleFilterKeyChange("Jazz")}>Jazz &amp; Funk</button>
							<button className={activeBtn("Metal")} onClick={handleFilterKeyChange("Metal")}>Metal</button>
						</div>
					</div>
				</div>
			</div>
			<div className="row masonary-active mt-8">
				<div className="grid-sizer" />
				{studioSessions.map((item, idx) => (
					<div key={idx} className={`filter-item col-lg-4 col-md-6 col-sm-12 ${item.filter}`}>
						<div className="card-work border-bottom border-primary border-4 mb-4">
							<div className="position-relative">
								<img className="w-100" src={item.img} alt={item.title} />
								<div className="position-absolute top-100 start-0 translate-middle-y ms-4">
									<Link href="/game-details" className="tag-work text-uppercase bg-primary text-dark fw-bold fs-8">{item.tag}</Link>
								</div>
							</div>
							<div className="card-work-content">
								<h5 className="text-nowrap">{item.title}</h5>
								<div className="d-flex gap-3">
									{item.platforms.map((platform, pIdx) => (
										<Link
											key={pIdx}
											href="/game-details"
											className={`text-secondary fs-7 ${pIdx < item.platforms.length - 1 ? "border-end border-secondary pe-2" : ""}`}
										>
											{platform}
										</Link>
									))}
								</div>
								<div className="card-review d-flex justify-content-between my-4 px-4 py-3 gap-4">
									<div className="star">
										<div className="d-flex">
											<i className="bi bi-star-fill text-primary me-2" />
											<h6 className="mb-0">{item.rating}</h6>
										</div>
										<p className="fs-8 mb-0">{item.reviews}</p>
									</div>
									<div className="download">
										<div className="d-flex">
											<svg className="me-2 text-primary" xmlns="http://www.w3.org/2000/svg" width={14} height={15} viewBox="0 0 14 15" fill="none">
												<path d="M13.7644 9.88987C13.6075 9.73286 13.4167 9.6543 13.1924 9.6543H9.28843L8.14422 10.7985C7.81888 11.1125 7.43749 11.2696 7 11.2696C6.56259 11.2696 6.18109 11.1127 5.85578 10.7985L4.71997 9.6543H0.807682C0.583365 9.6543 0.392672 9.73295 0.235574 9.88987C0.078505 10.0469 0 10.2376 0 10.4621V13.1543C0 13.3787 0.078505 13.5694 0.235574 13.7264C0.392643 13.8834 0.583336 13.9619 0.807682 13.9619H13.1924C13.4167 13.9619 13.6075 13.8834 13.7644 13.7264C13.9216 13.5694 14 13.3787 14 13.1543V10.4621C14 10.2376 13.9216 10.0469 13.7644 9.88987ZM10.6095 12.7252C10.5028 12.8318 10.3766 12.885 10.2307 12.885C10.0849 12.885 9.95882 12.8318 9.85214 12.7252C9.74564 12.6186 9.69239 12.4924 9.69239 12.3467C9.69239 12.2009 9.74564 12.0745 9.85214 11.9681C9.95882 11.8614 10.0849 11.8081 10.2307 11.8081C10.3766 11.8081 10.5028 11.8614 10.6095 11.9681C10.716 12.0745 10.7693 12.2009 10.7693 12.3467C10.7693 12.4924 10.716 12.6186 10.6095 12.7252ZM12.7632 12.7252C12.6567 12.8318 12.5305 12.885 12.3846 12.885C12.2388 12.885 12.1126 12.8318 12.006 12.7252C11.8995 12.6186 11.8463 12.4924 11.8463 12.3467C11.8463 12.2009 11.8995 12.0745 12.006 11.9681C12.1126 11.8614 12.2388 11.8081 12.3846 11.8081C12.5304 11.8081 12.6567 11.8614 12.7632 11.9681C12.8698 12.0745 12.9232 12.2009 12.9232 12.3467C12.9232 12.4924 12.8699 12.6186 12.7632 12.7252Z" fill="#005BAC" />
												<path d="M6.62137 10.0328C6.72239 10.1392 6.84857 10.1925 6.99996 10.1925C7.15146 10.1925 7.27749 10.1392 7.37854 10.0328L11.1478 6.26344C11.3217 6.1008 11.361 5.90445 11.2656 5.67448C11.1704 5.45579 11.0049 5.34643 10.7692 5.34631H8.61532V1.57706C8.61532 1.43125 8.56195 1.30503 8.45557 1.19847C8.34889 1.09188 8.22274 1.03857 8.07698 1.03857H5.92293C5.77718 1.03857 5.65096 1.09188 5.54434 1.19847C5.43781 1.30503 5.3845 1.43122 5.3845 1.57706V5.34634H3.23065C2.99496 5.34634 2.82958 5.45582 2.73422 5.6745C2.63892 5.90439 2.67814 6.10083 2.85207 6.26347L6.62137 10.0328Z" fill="#005BAC" />
											</svg>
											<h6 className="mb-0">{item.plays}</h6>
										</div>
										<p className="fs-8 mb-0">Lokasi</p>
									</div>
								</div>
								<Link href="/game-details" className="learn-more d-flex align-items-center justify-content-between">
									<span className="fs-8 text-secondary">tahun: {item.year}</span>
									<svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 28 28" fill="none">
										<path d="M18.6714 10.9832L8.63038 21.0243L6.98047 19.3744L17.0215 9.33333H8.17142V7H21.0047V19.8333H18.6714V10.9832Z" fill="#005BAC" />
									</svg>
								</Link>
							</div>
						</div>
					</div>
				))}
			</div>
		</>
	)
}
