import Link from 'next/link'
import MobileMenu from '../MobileMenu'

export default function Header1({ scroll, isMobileMenu, handleMobileMenu, handleOffcanvas, isOffcanvas }: any) {
	return (
		<>

			<header>
				<nav className={`navbar navbar-expand-lg navbar-light w-100 z-3 ${scroll ? 'navbar-stick position-fixed top-0' : ''}`}>
					<div className="d-flex justify-content-between align-items-center w-100 px-lg-8 px-3 py-5">
						<Link className="navbar-brand d-flex align-items-center" href="/">
							<img src="/assets/imgs/template/logo.svg" alt="logo mantawave kkp" />
							<span className="ms-2 ds-xs-6 fw-bold text-white">
								MantaWave
							</span>
						</Link>
						<div className="align-items-lg-center d-none d-lg-flex">
							<ul className="navbar-nav align-items-lg-center mx-auto @@classList">
								<li className="nav-item dropdown menu-item-has-children">
									<Link className="nav-link fw-semibold" href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false"> Beranda </Link>
									<ul className="dropdown-menu">
										<li><Link className="dropdown-item" href="/">Beranda 1</Link> </li>
										<li><Link className="dropdown-item" href="/index-2">Beranda 2</Link> </li>
										<li><Link className="dropdown-item" href="/index-3">Beranda 3</Link> </li>
									</ul>
								</li>
								<li className="nav-item">
									<Link className="nav-link fw-semibold" href="/about-us"> Tentang </Link>
								</li>
								<li className="nav-item dropdown menu-item-has-children">
									<Link className="nav-link fw-semibold" href="/services-1" role="button" data-bs-toggle="dropdown" aria-expanded="false"> Fasilitas </Link>
									<ul className="dropdown-menu">
										<li><Link className="dropdown-item" href="/services-1">Fasilitas 1</Link> </li>
										<li><Link className="dropdown-item" href="/services-2">Fasilitas 2</Link> </li>
										<li><Link className="dropdown-item" href="/services-details">Detail Perangkat</Link> </li>
									</ul>
								</li>
								<li className="nav-item dropdown menu-item-has-children">
									<Link className="nav-link fw-semibold" href="/our-game" role="button" data-bs-toggle="dropdown" aria-expanded="false"> Studio </Link>
									<ul className="dropdown-menu">
										<li><Link className="dropdown-item" href="/our-game">Ruang &amp; Karya</Link> </li>
										<li><Link className="dropdown-item" href="/game-details">Detail Sesi</Link> </li>
									</ul>
								</li>
								<li className="nav-item dropdown menu-item-has-children">
									<Link className="nav-link fw-semibold" href="/blog-list" role="button" data-bs-toggle="dropdown" aria-expanded="false"> Jurnal </Link>
									<ul className="dropdown-menu">
										<li><Link className="dropdown-item" href="/blog-list">Daftar Artikel</Link> </li>
										<li><Link className="dropdown-item" href="/blog-details">Detail Artikel</Link> </li>
									</ul>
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
							<a onClick={handleMobileMenu} className="gradient ms-3 burger-icon d-lg-none d-block burger-icon-white">
								<svg xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
									<circle cx={20} cy={20} r={20} fill="#005BAC" />
									<rect x={11} y={16} width={18} height={2} fill="#FFFFFF" />
									<rect x={11} y={22} width={10} height={2} fill="#FFFFFF" />
								</svg>
							</a>
							<a onClick={handleOffcanvas} className="gradient ms-3 menu-tigger d-none d-lg-block" data-bs-target=".offCanvas__info">
								<svg xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
									<circle cx={20} cy={20} r={20} fill="#005BAC" />
									<rect x={11} y={16} width={18} height={2} fill="#FFFFFF" />
									<rect x={11} y={22} width={10} height={2} fill="#FFFFFF" />
								</svg>
							</a>
						</div>
					</div>
				</nav>
				{/* offCanvas-menu */}
				<div className={`offCanvas__info bg-black-2 ${isOffcanvas ? "active" : ""}`}>
					<div className="offCanvas__close-icon menu-close" onClick={handleOffcanvas}>
						<button type="button" aria-label="Tutup panel"><i className="bi bi-x" /></button>
					</div>
					<div className="offCanvas__logo mb-30">
						<Link href="/"><img src="/assets/imgs/template/logo.svg" alt="Logo MantaWave KKP" />
							<span className="ms-2 ds-xs-6 fw-bold text-white">
								MantaWave KKP
							</span></Link>
					</div>
					<div className="offCanvas__side-info mb-30">
						<div className="contact-list mb-30">
							<h4>Alamat Kantor Pusat KKP</h4>
							<p>Kompleks Gedung Mina Bahari <br /> Jl. Medan Merdeka Timur No. 16 <br /> Jakarta Pusat, DKI Jakarta 10110</p>
						</div>
						<div className="contact-list mb-30">
							<h4>Telepon &amp; Call Center</h4>
							<p>(021) 3519070 (Ext. 7433)</p>
							<p>Call Center KKP: 141</p>
						</div>
						<div className="contact-list mb-30">
							<h4>Email &amp; Portal Resmi</h4>
							<p>humas.kkp@kkp.go.id</p>
							<p>kkp.go.id</p>
						</div>
					</div>
					<div className="offCanvas__social-icon mt-30">
						<a href="https://kkp.go.id/" target="_blank" rel="noreferrer"><i className="bi bi-globe" /></a>
						<a href="https://instagram.com/kkpgoid" target="_blank" rel="noreferrer"><i className="bi bi-instagram" /></a>
						<a href="https://youtube.com/@KKPGoid" target="_blank" rel="noreferrer"><i className="bi bi-youtube" /></a>
						<a href="https://x.com/kkpgoid" target="_blank" rel="noreferrer"><i className="bi bi-twitter-x" /></a>
					</div>
				</div>
				<div className={`offCanvas__overly ${isOffcanvas ? "active" : ""}`} onClick={handleOffcanvas} />
				<div className={`mobile-header-active mobile-header-wrapper-style perfect-scrollbar button-bg-2 ${isMobileMenu ? "sidebar-visible" : ""}`}>
					<div className="mobile-header-wrapper-inner">
						<div className="mobile-header-logo">
							<Link className="navbar-brand d-flex" href="/">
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
									<MobileMenu />
								</div>
							</div>
						</div>
					</div>
				</div>
			</header>

		</>
	)
}
