'use client'
import Link from "next/link"
import { useEffect } from "react"

export default function Portfolio2() {
	useEffect(() => {
		const accordionItems = document.querySelectorAll<HTMLElement>(".accordion-item")
		const accordionContainer = document.querySelector<HTMLElement>(".accordion")

		if (accordionContainer) {
			setTimeout(() => {
				accordionContainer.style.opacity = "1"
			}, 2000)
		}

		accordionItems.forEach((item) => {
			item.classList.add("default")

			item.addEventListener("click", () => {
				const expandedItem = document.querySelector<HTMLElement>(".accordion-item.expand")

				if (expandedItem && expandedItem !== item) {
					expandedItem.classList.remove("expand")
				}

				item.classList.toggle("expand")
			})
		})

		return () => {
			accordionItems.forEach((item) => {
				item.replaceWith(item.cloneNode(true))
			})
		}
	}, [])

	return (
		<div>
			<div className="overflow-hidden tg-heading-subheading animation-style3">
				<h3 className="fs-300 text-center fw-bold pt-120 pb-80 text-secondary-2 tg-element-title">
					Ruangan
				</h3>
			</div>
			<section className="accordion section-portfolio-2 d-flex flex-column flex-lg-row align-items-center">
				<div className="accordion-item wow img-custom-anim-top">
					<div
						className="accordion-img w-100 h-100"
						style={{ backgroundImage: "url(/assets/imgs/portfolio/portfolio-2/img-1.png)" }}
					></div>
					<div className="accordion-link mt-md-7 mt-4">
						<Link href="/game-details" className="text-primary fs-7 text-uppercase fw-bold d-inline-block my-2">
							vip, latihan
						</Link>
						<br />
						<Link href="/game-details" className="d-inline-block">
							<h2>Manta Hall</h2>
						</Link>
					</div>
				</div>
				<div className="accordion-item wow img-custom-anim-top expand">
					<div
						className="accordion-img w-100 h-100"
						style={{ backgroundImage: "url(/assets/imgs/portfolio/portfolio-2/img-2.png)" }}
					></div>
					<div className="accordion-link mt-md-7 mt-4">
						<Link href="/game-details" className="text-primary fs-7 text-uppercase fw-bold d-inline-block my-2">
							recording, mixing
						</Link>
						<br />
						<Link href="/game-details" className="d-inline-block">
							<h2>Wave Control</h2>
						</Link>
					</div>
				</div>
				<div className="accordion-item wow img-custom-anim-top">
					<div
						className="accordion-img w-100 h-100"
						style={{ backgroundImage: "url(/assets/imgs/portfolio/portfolio-2/img-3.png)" }}
					></div>
					<div className="accordion-link mt-md-7 mt-4">
						<Link href="/game-details" className="text-primary fs-7 text-uppercase fw-bold d-inline-block my-2">
							live session, 4k
						</Link>
						<br />
						<Link href="/game-details" className="d-inline-block">
							<h2>Deep Stage</h2>
						</Link>
					</div>
				</div>
				<div className="accordion-item wow img-custom-anim-top">
					<div
						className="accordion-img w-100 h-100"
						style={{ backgroundImage: "url(/assets/imgs/portfolio/portfolio-2/img-4.png)" }}
					></div>
					<div className="accordion-link mt-md-7 mt-4">
						<Link href="/game-details" className="text-primary fs-7 text-uppercase fw-bold d-inline-block my-2">
							vokal, overdub
						</Link>
						<br />
						<Link href="/game-details" className="d-inline-block">
							<h2>Reef Booth</h2>
						</Link>
					</div>
				</div>
			</section>
			<div className="container border-bottom border-primary pt-120" />
		</div>
	)
}
