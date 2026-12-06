'use client'
import { FormEvent, useEffect, useState } from 'react'
import { adminFetch, resetCsrfToken } from '@/utils/adminFetch'

type VerifyMode = 'loading' | 'verify' | 'enroll'

export default function AdminVerifyPage() {
	const [mode, setMode] = useState<VerifyMode>('loading')
	const [factorId, setFactorId] = useState('')
	const [qrCode, setQrCode] = useState('')
	const [code, setCode] = useState('')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	useEffect(() => {
		let cancelled = false
		Promise.all([
			fetch('/api/auth/admin/mfa/status', { cache: 'no-store', credentials: 'same-origin' }),
			fetch('/api/auth/admin/csrf', { cache: 'no-store', credentials: 'same-origin' }),
		])
			.then(async ([statusRes, csrfRes]) => {
				if (csrfRes.ok) {
					const cj = await csrfRes.json().catch(() => null)
					if (cj?.csrfToken) resetCsrfToken(String(cj.csrfToken))
				}
				const sj = await statusRes.json().catch(() => ({}))
				if (cancelled) return
				if (statusRes.status === 401 || statusRes.status === 403) {
					window.location.replace('/admin/login')
					return
				}
				if (!statusRes.ok) {
					setError(sj.error || 'Gagal memuat status Google Authenticator.')
					setMode('verify')
					return
				}
				if (sj.mode === 'aal2') {
					window.location.replace(sj.next || '/admin')
					return
				}
				if (sj.mode === 'enroll' && sj.qrCode) {
					setFactorId(String(sj.factorId || ''))
					setQrCode(String(sj.qrCode))
					setMode('enroll')
				} else {
					setMode('verify')
				}
			})
			.catch(() => {
				if (!cancelled) {
					setError('Tidak dapat terhubung ke server.')
					setMode('verify')
				}
			})
		return () => {
			cancelled = true
		}
	}, [])

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()
		if (loading) return
		if (!/^[0-9]{6}$/.test(code)) {
			setError('Kode harus 6 digit angka.')
			return
		}
		setLoading(true)
		setError('')
		try {
			const payload = mode === 'enroll' && factorId ? { code, factorId } : { code }
			const res = await adminFetch('/api/auth/admin/mfa/verify', {
				method: 'POST',
				body: JSON.stringify(payload),
			})
			if (!res.ok) {
				setError(res.data?.error || 'Kode Google Authenticator salah atau kedaluwarsa.')
				setCode('')
				return
			}
			window.location.replace(res.data?.next || '/admin')
		} catch {
			setError('Tidak dapat terhubung ke server.')
		} finally {
			setLoading(false)
		}
	}

	const handleLogout = async () => {
		await adminFetch('/api/auth/admin/logout', { method: 'POST' }).catch(() => null)
		window.location.replace('/admin/login')
	}

	return (
		<>
			<h1 className="kkp-auth-title">
				{mode === 'enroll' ? 'Aktifkan Google Authenticator' : 'Verifikasi 2 Langkah'}
			</h1>
			<p className="fs-7 text-secondary mb-3">
				{mode === 'enroll'
					? 'Scan kode QR ini satu kali dengan aplikasi Google Authenticator, lalu masukkan 6 digit kodenya untuk mengaktifkan akses dashboard.'
					: 'Masukkan 6 digit kode dari aplikasi Google Authenticator.'}
			</p>

			{mode === 'loading' ? (
				<div className="py-4 text-center fs-7 text-secondary">Menyiapkan verifikasi…</div>
			) : (
				<>
					{mode === 'enroll' && qrCode && (
						<div className="text-center p-3 mb-3 rounded-3" style={{ backgroundColor: '#f8fbfe', border: '1px solid #cbd9e8' }}>
							<img src={qrCode} alt="QR Google Authenticator" width={188} height={188} style={{ display: 'inline-block' }} />
						</div>
					)}
					<form onSubmit={handleSubmit} noValidate>
						<label htmlFor="admin-otp" className="form-label fs-7 fw-semibold">Kode Autentikator</label>
						<input
							id="admin-otp"
							type="text"
							className="form-control mb-3 kkp-otp-input"
							inputMode="numeric"
							autoComplete="one-time-code"
							pattern="[0-9]{6}"
							maxLength={6}
							value={code}
							onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
							autoFocus
							required
						/>
						{error && <div className="alert alert-danger py-2 fs-7" role="alert">{error}</div>}
						<button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
							{loading ? 'Memverifikasi…' : mode === 'enroll' ? 'Aktifkan & Masuk' : 'Verifikasi'}
						</button>
					</form>
				</>
			)}

			<button type="button" className="btn btn-link w-100 fs-8 mt-3 text-secondary" onClick={handleLogout}>
				Batal &amp; Keluar
			</button>
		</>
	)
}
