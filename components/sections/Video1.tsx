'use client'
import { useState } from 'react'
import ModalVideo from 'react-modal-video'

export default function Video1() {
	const [isOpen, setOpen] = useState(false)
	return (
		<>

			<section className="section-video-1 position-relative bg-black-1 pb-80 overflow-hidden">
				<div className="position-relative z-1 text-center">
					<img className="w-100" src="/assets/imgs/video/video-1/img-bg.png" alt="mantawave live session" />
					<div className="position-absolute top-50 start-50 translate-middle z-2">
						<a onClick={() => setOpen(true)} className="d-inline-flex fs-7 fw-semibold align-items-center bg-primary rounded-circle popup-video hover-up icon-shape icon-xxxl text-dark">
							Putar </a>
					</div>
					<div className="scroll-move-right">
						<h2 className="fs-128 text-nowrap text-uppercase position-absolute top-100 start-50 translate-middle">
							MantaWave Band Studio <span className="text-primary">&nbsp; / &nbsp;</span> Rehearsal &amp; Recording</h2>
					</div>
				</div>
			</section>
			<ModalVideo channel='youtube' isOpen={isOpen} videoId="2GOTlI8pYeo" onClose={() => setOpen(false)} />
		</>
	)
}
