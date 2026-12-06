export default function Footer1() {
	return (
		<footer className="kkp-home-footer">
			<div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
				<span>
					&copy; {new Date().getFullYear()} <strong style={{ color: "#ffffff" }}>MantaWave KKP</strong> &mdash; Fasilitas Internal ASN Kementerian Kelautan dan Perikanan RI
				</span>
				<span style={{ opacity: 0.9 }}>
					Jl. Medan Merdeka Timur No. 16, Jakarta Pusat 10110 &bull; Helpdesk Biro Umum:{" "}
					<a href="https://wa.me/6285220953637" target="_blank" rel="noreferrer" style={{ color: "#ffffff", textDecoration: "underline" }}>
						+62 852-2095-3637
					</a>
				</span>
			</div>
		</footer>
	)
}
