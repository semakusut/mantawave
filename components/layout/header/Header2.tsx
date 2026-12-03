import Link from 'next/link'

export default function Header2({ scroll, isOffcanvas, handleOffcanvas }: any) {
	return (
		<>

			<header>
				<nav className={`navbar navbar-expand-lg navbar-light w-100 z-3 p-0 ${scroll ? 'navbar-stick position-fixed top-0' : ''}`}>
					<div className="d-flex justify-content-between w-100 text-center mx-lg-10 px-lg-0 px-3 py-4 border-bottom border-primary">
						<Link className="navbar-brand d-flex align-items-center" href="/">
							<img src="/assets/imgs/template/logo.svg" alt="logo mantawave kkp" />
							<span className="ms-2 ds-xs-6 fw-bold text-white"> MantaWave </span>
						</Link>
						<div className="align-items-lg-center d-none d-lg-flex">
							<ul className="navbar-nav align-items-lg-center mx-auto border-0">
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
						<Link href="/contact" className="btn btn-outline-primary d-none d-md-block"> Booking ASN </Link>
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
							<p>Kompleks Gedung Mina Bahari <br /> Jl. Medan Merdeka Timur No. 16 <br /> Jakarta Pusat, 10110</p>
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
				</div>
				<div className={`offCanvas__overly ${isOffcanvas ? "active" : ""}`} onClick={handleOffcanvas} />
			</header>

		</>
	)
}
