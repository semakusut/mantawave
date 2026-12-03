'use client'
import { useState } from 'react'
import CircleText from '../elements/CircleText'

const faqItems = [
	{
		id: 1,
		question: "Bagaimana cara booking studio band untuk pegawai ASN KKP?",
		answer: "Buka menu Booking ASN lalu masukkan NIP/NIK pegawai, nama lengkap, Unit Eselon I, dan Direktorat/Biro asal. Fasilitas studio gratis khusus internal ASN KKP.",
	},
	{
		id: 2,
		question: "Apakah peralatan band sudah tersedia lengkap di setiap ruangan?",
		answer: "Ya. Setiap ruangan di Gedung Mina Bahari sudah dilengkapi drum kit full cymbal, ampli gitar tabung, ampli bass, keyboard stand, 3 mikrofon vokal, dan kabel cadangan.",
	},
	{
		id: 3,
		question: "Apakah studio bisa digunakan untuk latihan lintas direktorat?",
		answer: "Bisa. Cukup satu koordinator ASN KKP yang mendaftarkan NIP/NIK saat pengajuan dan mencantumkan daftar personel dari unit kerja masing-masing.",
	},
	{
		id: 4,
		question: "Bagaimana aturan ubah jadwal (reschedule) atau pembatalan?",
		answer: "Konfirmasi perubahan atau pembatalan jadwal paling lambat H-1 melalui ekstensi kantor (021) 3519070 Ext. 7433 agar slot dapat dipakai unit kerja lain.",
	},
]

export default function FAQs1() {
	const [isAccordion, setIsAccordion] = useState<number | null>(1)

	const handleAccordion = (key: number) => {
		setIsAccordion(prevState => prevState === key ? null : key)
	}
	return (
		<>

			<section className="section-faqs-1 section-padding bg-black-2">
				<div className="container">
					<div className="row align-items-center">
						<div className="col-lg-6 d-none d-lg-block">
							<div className="position-relative">
								<img className="rounded-4 img-2 opacity-25" src="/assets/imgs/about/about-1/img-2.png" alt="mantawave studio" />
								<img className="rounded-4 position-absolute img-3" src="/assets/imgs/about/about-1/img-3.png" alt="mantawave gear" />
								<div className="position-absolute top-0 start-0 translate-middle w-100">
									<CircleText text="MantaWave - Studio Band -" />
								</div>
							</div>
						</div>
						<div className="col-lg-6">
							<div className="mb-8 tg-heading-subheading animation-style3">
								<span className="fw-semibold text-primary fs-7"><span className="opacity-25 me-2">+</span> FAQ
									<span className="opacity-25 ms-2">+</span></span>
								<h2 className="tg-element-title">Semua <span className="stroke text-transparent">jawaban</span>
								</h2>
							</div>
							<div className="accordion">
								{faqItems.map((item) => (
									<div key={item.id} className={`px-0 card rounded-3 mb-3 collapse-custom ${isAccordion === item.id ? 'active' : ''}`}>
										<div className="p-0 card-header border-0 rounded-3" onClick={() => handleAccordion(item.id)}>
											<a className={`text-900v p-3 text-white fw-bold d-flex align-items-center ${isAccordion === item.id ? '' : 'collapsed'}`}>
												<span className="m-0 fs-6 fw-bold">{item.question}</span>
												<span className="ms-auto arrow icon-shape icon-sm rounded-circle" />
											</a>
										</div>
										<div id={`collapse${item.id}`} className={`${isAccordion === item.id ? 'collapse show' : 'collapse'}`} data-bs-parent=".accordion">
											<p className="px-3 fs-6">{item.answer}</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
