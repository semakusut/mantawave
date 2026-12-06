import Link from 'next/link'
import MobileMenu from '../MobileMenu'

export default function Header1({ scroll, isMobileMenu, handleMobileMenu }: any) {
	return (
		<>
			<header>
				<nav className={`navbar navbar-expand-lg navbar-light w-100 z-3 ${scroll ? 'navbar-stick position-fixed top-0' : ''}`}>
					<div className="d-flex justify-content-between align-items-center w-100 px-lg-8 px-3 py-3">
						<Link className="navbar-brand d-flex align-items-center" href="/">
							<img src="/assets/imgs/template/logo.svg" alt="logo mantawave kkp" />
							<span className="ms-2 ds-xs-6 fw-bold text-white">
								MantaWave
							</span>
						</Link>
						<div className="align-items-lg-center d-none d-lg-flex">
							<ul className="navbar-nav align-items-lg-center mx-auto">
								<li className="nav-item">
									<Link className="nav-link fw-semibold" href="/"> Beranda </Link>
								</li>
								<li className="nav-item">
									<Link className="nav-link fw-semibold" href="/tentang/mantastudio"> Tentang </Link>
								</li>
								<li className="nav-item">
									<Link className="nav-link fw-semibold" href="/fasilitas/mantastudio"> Fasilitas </Link>
								</li>
								<li className="nav-item">
									<Link className="nav-link fw-semibold" href="/giat"> Giat </Link>
								</li>
								<li className="nav-item">
									<Link className="nav-link fw-semibold" href="/jadwal"> Jadwal </Link>
								</li>
								<li className="nav-item">
									<Link className="nav-link fw-semibold" href="/contact"> Booking ASN </Link>
								</li>
							</ul>
						</div>
						<div className="d-flex align-items-center">
							<a href="https://kkp.go.id/" target="_blank" rel="noreferrer" className="nav-link fw-semibold d-none d-md-block text-primary">
								KKP RI
							</a>
							{/* Desktop: Logo Login Admin menggantikan burger menu */}
							<Link
								href="/admin"
								prefetch={false}
								className="kkp-admin-login-icon ms-3 d-none d-lg-inline-flex"
								title="Login Admin"
								aria-label="Login Admin"
							>
								<i className="bi bi-person-fill-lock" />
							</Link>
							{/* Mobile: Burger menu tetap tampil di layar HP/tablet */}
							<button
								type="button"
								onClick={handleMobileMenu}
								className="gradient ms-3 burger-icon d-lg-none d-block burger-icon-white border-0 bg-transparent p-0"
								aria-label="Buka menu navigasi"
							>
								<svg xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
									<circle cx={20} cy={20} r={20} fill="#005BAC" />
									<rect x={11} y={16} width={18} height={2} fill="#FFFFFF" />
									<rect x={11} y={22} width={10} height={2} fill="#FFFFFF" />
								</svg>
							</button>
						</div>
					</div>
				</nav>

				{/* Mobile Drawer Menu */}
				<div className={`mobile-header-active mobile-header-wrapper-style perfect-scrollbar button-bg-2 ${isMobileMenu ? "sidebar-visible" : ""}`}>
					<div className="mobile-header-wrapper-inner">
						<div className="mobile-header-logo">
							<Link className="navbar-brand d-flex" href="/" onClick={handleMobileMenu}>
								<img src="/assets/imgs/template/logo.svg" alt="logo mantawave kkp" />
								<span className="ms-2 ds-xs-6 fw-bold text-white">
									MantaWave
								</span>
							</Link>
							<div className={`burger-icon burger-icon-white border rounded-circle ${isMobileMenu ? "burger-close" : ""}`} onClick={handleMobileMenu}>
								<span className="burger-icon-top" />
								<span className="burger-icon-mid" />
								<span className="burger-icon-bottom" />
							</div>
						</div>
						<div className="mobile-header-content-area">
							<div className="perfect-scroll">
								<div className="mobile-menu-wrap mobile-header-border">
									<MobileMenu onNavigate={handleMobileMenu} />
								</div>
							</div>
						</div>
					</div>
				</div>
			</header>
		</>
	)
}
