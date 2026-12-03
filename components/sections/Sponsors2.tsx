import Marquee from "react-fast-marquee";
import Link from "next/link"

const gearBrands = [
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-1.svg", name: "Marshall" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-2.svg", name: "Fender" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-3.svg", name: "Ampeg" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-4.svg", name: "Tama" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-5.svg", name: "Neumann" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-1.svg", name: "Shure" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-2.svg", name: "Roland" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-3.svg", name: "Zildjian" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-4.svg", name: "Universal Audio" },
	{ icon: "/assets/imgs/sponsors/sponsors-2/icon-5.svg", name: "SSL" },
]

export default function Sponsors2() {
	return (
		<>
			
			<div className="section-sponsors-2">
				<div className="container pb-160">
					<Marquee className="carouselTicker carouselTicker-right">
						<ul className="carouselTicker__list pb-4">
							{gearBrands.map((brand, idx) => (
								<li key={idx} className="carouselTicker__item">
									<Link href="/our-game" className="brand d-flex align-items-center opacity-50">
										<img src={brand.icon} alt={brand.name} />
										<span className="fs-3 fw-bold ms-2 text-white">{brand.name}</span>
									</Link>
								</li>
							))}
						</ul>
					</Marquee>
				</div>
			</div>
		</>
	)
}
