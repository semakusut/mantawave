'use client'
import Layout from "@/components/layout/Layout"
import BookingFormKkp from "@/components/sections/BookingFormKkp"
import Link from "next/link"

export default function Contact() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>

				{/* page header */}
				<section className="page-header position-relative overflow-hidden">
					<div className="container kkp-page-header-inner position-relative z-1">
						<div className="d-flex align-items-center justify-content-center mb-3">
							<span className="line-gradient" />
							<span className="text-uppercase fw-bold text-primary mx-3 fs-8">
								Khusus Internal ASN &bull; Gedung Mina Bahari KKP RI
							</span>
							<span className="line-gradient-reverse" />
						</div>
						<h1 className="mb-3 text-uppercase">Booking Fasilitas ASN KKP</h1>
						<p className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.9)", maxWidth: "640px" }}>
							Ajukan jadwal penggunaan Studio Band (Mantastudio) menggunakan NIP pegawai dan unit Eselon I.
						</p>
						<div className="d-flex align-items-center justify-content-center flex-wrap">
							<Link href="/" className="text-secondary">Beranda</Link>
							<span className="mx-2 line-soft bg-primary" />
							<span className="text-primary">Booking ASN</span>
						</div>
					</div>
					<div
						className="image-background opacity-20 w-100 h-100 position-absolute top-50 start-50 translate-middle z-0"
						style={{ backgroundImage: "url(/assets/imgs/facilities/mantastudio.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
					/>
				</section>
				{/* Booking ASN KKP */}
				<BookingFormKkp />

			</Layout>
		</>
	)
}
