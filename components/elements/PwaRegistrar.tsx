'use client'
import { useEffect } from 'react'

export default function PwaRegistrar() {
	useEffect(() => {
		if (process.env.NODE_ENV !== 'production') return
		if (!('serviceWorker' in navigator)) return

		let refreshing = false
		const onControllerChange = () => {
			if (refreshing) return
			// Jangan paksa reload saat admin/user sedang mengisi form
			const path = window.location.pathname
			if (path.startsWith('/admin') || path.startsWith('/contact')) return
			refreshing = true
			window.location.reload()
		}

		navigator.serviceWorker.addEventListener('controllerchange', onControllerChange)
		navigator.serviceWorker
			.register('/sw.js', { scope: '/', updateViaCache: 'none' })
			.then((reg) => {
				reg.update().catch(() => {})
			})
			.catch(() => {})

		return () => {
			navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
		}
	}, [])

	return null
}
