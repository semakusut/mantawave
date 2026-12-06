'use client'
import Link from 'next/link'

interface MobileMenuProps {
	onNavigate?: () => void
}

export default function MobileMenu({ onNavigate }: MobileMenuProps) {
	return (
		<nav>
			<ul className="mobile-menu font-heading ps-0">
				<li><Link href="/" onClick={onNavigate}>Beranda</Link></li>
				<li><Link href="/tentang/mantastudio" onClick={onNavigate}>Tentang</Link></li>
				<li><Link href="/fasilitas/mantastudio" onClick={onNavigate}>Fasilitas</Link></li>
				<li><Link href="/giat" onClick={onNavigate}>Giat</Link></li>
				<li><Link href="/jadwal" onClick={onNavigate}>Jadwal</Link></li>
				<li><Link href="/contact" onClick={onNavigate}>Booking ASN</Link></li>
				<li className="mt-3 pt-3 border-top border-primary border-opacity-10">
					<Link href="/admin" prefetch={false} onClick={onNavigate} className="kkp-mobile-admin-link">
						<i className="bi bi-person-fill-lock me-2" />
						Login Admin
					</Link>
				</li>
			</ul>
		</nav>
	)
}
