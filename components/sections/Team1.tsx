'use client'
import Link from "next/link"
import { useEffect, useState } from "react"

type TeamMember = {
	img: string
	role: string
	name: string
}

export default function Team1() {
	const [activeIndex, setActiveIndex] = useState<number | null>(1)

	useEffect(() => {
		const timeout = setTimeout(() => {
			const accordion = document.querySelector(".accordion")
			if (accordion) {
				accordion.classList.add("fade-in")
			}
		}, 2000)

		return () => clearTimeout(timeout)
	}, [])

	const toggleAccordion = (index: number) => {
		setActiveIndex((prevIndex) => (prevIndex === index ? null : index))
	}

	const teamMembers: TeamMember[] = [
		{
			img: "/assets/imgs/team/team-1/img-1.png",
			role: "Head Audio Engineer",
			name: "Raka Pratama",
		},
		{
			img: "/assets/imgs/team/team-1/img-2.png",
			role: "Mixing & Mastering",
			name: "Dimas Nugroho",
		},
		{
			img: "/assets/imgs/team/team-1/img-3.png",
			role: "Studio Manager",
			name: "Nadia Kusuma",
		},
		{
			img: "/assets/imgs/team/team-1/img-4.png",
			role: "Live Session Director",
			name: "Bima Aditya",
		},
	]

	return (
		<>
			<div>
				<div className="accordion section-team-1 d-flex flex-column flex-lg-row align-items-md-center align-items-start overflow-hidden">
					{teamMembers.map((member, index) => (
						<div
							key={index}
							className={`accordion-item position-relative ${activeIndex === index ? "expand" : "default"}`}
							onClick={() => toggleAccordion(index)}
						>
							<div className="overlay position-absolute w-100 h-100 top-0 left-0 right-0 bottom-0" />
							<div
								className="accordion-img w-100 h-100"
								style={{ backgroundImage: `url(${member.img})` }}
							/>
							<div className="accordion-link p-5 d-flex flex-column justify-content-between position-absolute top-0 start-0 w-100 h-100">
								<div className="d-flex gap-2">
									<a
										href="https://instagram.com"
										target="_blank"
										rel="noreferrer"
										className="social-icons rounded-circle text-white icon-shape icon-md"
									>
										<i className="bi bi-instagram" />
									</a>
									<a
										href="https://x.com"
										target="_blank"
										rel="noreferrer"
										className="social-icons rounded-circle text-white icon-shape icon-md"
									>
										<i className="bi bi-twitter-x" />
									</a>
									<a
										href="https://spotify.com"
										target="_blank"
										rel="noreferrer"
										className="social-icons rounded-circle text-white icon-shape icon-md"
									>
										<i className="bi bi-spotify" />
									</a>
									<a
										href="https://youtube.com"
										target="_blank"
										rel="noreferrer"
										className="social-icons rounded-circle text-white icon-shape icon-md"
									>
										<i className="bi bi-youtube" />
									</a>
								</div>
								<div className="affiliation d-flex flex-column">
									<Link
										href="/about-us"
										className="text-primary fs-7 text-uppercase fw-bold d-inline-block my-2"
									>
										{member.role}
									</Link>
									<Link href="/about-us" className="d-inline-block">
										<h2>{member.name}</h2>
									</Link>
								</div>
							</div>
						</div>
					))}
				</div>
				<div className="container">
					<div className="d-flex flex-column flex-lg-row align-items-lg-center align-items-start pt-80 pb-120 tg-heading-subheading animation-style3">
						<h2 className="tg-element-title">Siap menjadwalkan latihan band unit kerjamu di KKP?</h2>
						<Link href="/contact" className="btn btn-outline-primary ms-lg-auto mt-4 mt-lg-0">
							Booking ASN KKP
						</Link>
					</div>
				</div>
			</div>
		</>
	)
}
