'use client'
import Link from 'next/link'
import { useState } from 'react';
export default function MobileMenu() {
	const [isAccordion, setIsAccordion] = useState<number | null>(1)

	const handleAccordion = (key: number) => {
		setIsAccordion(prevState => prevState === key ? null : key)
	}
	return (
		<>
			<nav>
				<ul className="mobile-menu font-heading ps-0">
					<li className={isAccordion === 1 ? "has-children active" : "has-children"}>
						<span className="menu-expand" onClick={() => handleAccordion(1)}><i className="arrow-small-down" /></span>
						<Link className="active" href="/">Beranda</Link>
						<ul className="sub-menu" style={{ display: `${isAccordion === 1 ? "block" : "none"}` }}>
							<li><Link className="dropdown-item" href="/">Beranda 1</Link></li>
							<li><Link className="dropdown-item" href="/index-2">Beranda 2</Link></li>
							<li><Link className="dropdown-item" href="/index-3">Beranda 3</Link></li>
						</ul>
					</li>
					<li>
						<Link href="/about-us">Tentang Studio</Link>
					</li>
					<li className={isAccordion === 3 ? "has-children active" : "has-children"}>
						<span className="menu-expand" onClick={() => handleAccordion(3)}><i className="arrow-small-down" /></span>
						<Link href="/services-1">Fasilitas</Link>
						<ul className="sub-menu" style={{ display: `${isAccordion === 3 ? "block" : "none"}` }}>
							<li><Link href="/services-1">Fasilitas 1</Link></li>
							<li><Link href="/services-2">Fasilitas 2</Link></li>
							<li><Link href="/services-details">Detail Perangkat</Link></li>
						</ul>
					</li>
					<li className={isAccordion === 4 ? "has-children active" : "has-children"}>
						<span className="menu-expand" onClick={() => handleAccordion(4)}><i className="arrow-small-down" /></span>
						<Link href="/our-game">Studio</Link>
						<ul className="sub-menu" style={{ display: `${isAccordion === 4 ? "block" : "none"}` }}>
							<li><Link href="/our-game">Ruang &amp; Karya</Link></li>
							<li><Link href="/game-details">Detail Sesi</Link></li>
						</ul>
					</li>
					<li className={isAccordion === 5 ? "has-children active" : "has-children"}>
						<span className="menu-expand" onClick={() => handleAccordion(5)}><i className="arrow-small-down" /></span>
						<Link href="/blog-list">Jurnal Studio</Link>
						<ul className="sub-menu" style={{ display: `${isAccordion === 5 ? "block" : "none"}` }}>
							<li><Link href="/blog-list">Daftar Artikel</Link></li>
							<li><Link href="/blog-details">Detail Artikel</Link></li>
						</ul>
					</li>
					<li>
						<Link href="/jadwal">Jadwal Studio</Link>
					</li>
					<li>
						<Link href="/contact">Booking ASN</Link>
					</li>
				</ul>
			</nav>

		</>
	)
}
