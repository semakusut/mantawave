'use client'
import { FormEvent, useState } from 'react'
import { adminFetch } from '@/utils/adminFetch'

export default function AdminVerifyPage() {
	const [code, setCode] = useState('')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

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
			const res = await adminFetch('/api/auth/admin/mfa/verify', {
				method: 'POST',
				body: JSON.stringify({ code }),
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
			<h1 className="kkp-auth-title">Verifikasi 2 Langkah</h1>
			<p className="fs-7 text-secondary mb-4">Masukkan 6 digit kode dari aplikasi Google Authenticator.</p>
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
					{loading ? 'Memverifikasi…' : 'Verifikasi'}
				</button>
			</form>
			<button type="button" className="btn btn-link w-100 fs-8 mt-3 text-secondary" onClick={handleLogout}>
				Batal &amp; Keluar
			</button>
		</>
	)
}
