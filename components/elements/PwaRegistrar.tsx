'use client'
import { useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
	prompt: () => Promise<void>
	userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function PwaRegistrar() {
	const [updateReady, setUpdateReady] = useState(false)
	const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
	const [dismissedInstall, setDismissedInstall] = useState(false)

	useEffect(() => {
		if (process.env.NODE_ENV !== 'production') return
		if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return

		// Catat apakah halaman sejak awal sudah dikendalikan SW agar install pertama tidak memicu popup update palsu
		const hadController = Boolean(navigator.serviceWorker.controller)
		let regRef: ServiceWorkerRegistration | null = null

		const onControllerChange = () => {
			if (!hadController) return
			setUpdateReady(true)
		}

		const checkUpdate = () => {
			if (document.visibilityState === 'visible') {
				regRef?.update().catch(() => {})
			}
		}

		navigator.serviceWorker.addEventListener('controllerchange', onControllerChange)
		navigator.serviceWorker
			.register('/sw.js', { scope: '/', updateViaCache: 'none' })
			.then((reg) => {
				regRef = reg
				if (reg.waiting && hadController) setUpdateReady(true)
				reg.update().catch(() => {})
				document.addEventListener('visibilitychange', checkUpdate)
			})
			.catch(() => {})

		const onBeforeInstall = (e: Event) => {
			if (window.location.pathname.startsWith('/admin')) return
			e.preventDefault()
			if (!window.sessionStorage.getItem('mw-pwa-install-dismissed')) {
				setInstallPrompt(e as BeforeInstallPromptEvent)
			}
		}
		window.addEventListener('beforeinstallprompt', onBeforeInstall)

		return () => {
			navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
			document.removeEventListener('visibilitychange', checkUpdate)
			window.removeEventListener('beforeinstallprompt', onBeforeInstall)
		}
	}, [])

	if (updateReady) {
		return (
			<div
				role="status"
				aria-live="polite"
				className="position-fixed bottom-0 end-0 m-3 p-3 rounded-4 shadow-lg d-flex align-items-center gap-3"
				style={{
					zIndex: 1080,
					backgroundColor: '#003b73',
					color: '#ffffff',
					border: '1px solid rgba(255,255,255,0.18)',
					maxWidth: '340px',
				}}
			>
				<div className="fs-8">
					<div className="fw-bold">Versi baru tersedia</div>
					<div style={{ color: 'rgba(255,255,255,0.82)' }}>Muat ulang untuk memakai pembaruan terbaru.</div>
				</div>
				<button
					type="button"
					onClick={() => window.location.reload()}
					className="btn btn-sm btn-light fw-semibold text-nowrap flex-shrink-0 px-3 py-1"
					style={{ color: '#003b73' }}
				>
					<i className="bi bi-arrow-clockwise me-1" />
					Muat Ulang
				</button>
			</div>
		)
	}

	if (installPrompt && !dismissedInstall) {
		return (
			<div
				className="position-fixed bottom-0 end-0 m-3 p-3 rounded-4 shadow-lg bg-white d-flex align-items-center justify-content-between gap-3"
				style={{
					zIndex: 1070,
					border: '1px solid rgba(0, 91, 172, 0.22)',
					maxWidth: '360px',
					width: 'calc(100vw - 32px)',
				}}
			>
				<div className="fs-8">
					<div className="fw-bold" style={{ color: '#0b2545' }}>Pasang MantaWave</div>
					<div className="text-secondary">Akses cepat langsung dari layar utama HP.</div>
				</div>
				<div className="d-flex align-items-center gap-1 flex-shrink-0">
					<button
						type="button"
						className="btn btn-sm btn-primary px-3 py-1 fs-8 text-nowrap"
						onClick={async () => {
							await installPrompt.prompt()
							await installPrompt.userChoice
							setInstallPrompt(null)
						}}
					>
						<i className="bi bi-download me-1" />
						Pasang
					</button>
					<button
						type="button"
						aria-label="Tutup banner pasang aplikasi"
						className="btn btn-sm btn-light border p-1 d-inline-flex align-items-center justify-content-center"
						style={{ width: '30px', height: '30px' }}
						onClick={() => {
							window.sessionStorage.setItem('mw-pwa-install-dismissed', '1')
							setDismissedInstall(true)
						}}
					>
						<i className="bi bi-x-lg" style={{ fontSize: '0.75rem' }} />
					</button>
				</div>
			</div>
		)
	}

	return null
}
