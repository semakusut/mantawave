'use client'
import Link from 'next/link'
import { FormEvent, useEffect, useState } from 'react'
import { adminFetch, resetCsrfToken } from '@/utils/adminFetch'

export default function AdminLoginPage() {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [showPassword, setShowPassword] = useState(false)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	// Pre-warm token CSRF saat halaman dibuka agar klik Masuk langsung 1 request POST tanpa antre CSRF
	useEffect(() => {
		fetch('/api/auth/admin/csrf', { cache: 'no-store', credentials: 'same-origin' })
			.then((r) => (r.ok ? r.json() : null))
			.then((j) => {
				if (j?.csrfToken) resetCsrfToken(String(j.csrfToken))
			})
			.catch(() => {})
	}, [])

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()
		if (loading) return
		setLoading(true)
		setError('')
		try {
			const res = await adminFetch('/api/auth/admin/login', {
				method: 'POST',
				body: JSON.stringify({ email, password }),
			})
			if (!res.ok) {
				setError(res.data?.error || 'Login gagal. Periksa kredensial Anda.')
				return
			}
			resetCsrfToken(res.data?.csrfToken)
			window.location.replace(res.data?.next || '/admin/verify')
		} catch {
			setError('Tidak dapat terhubung ke server.')
		} finally {
			setPassword('')
			setLoading(false)
		}
	}

	return (
		<>
			<h1 className="kkp-auth-title">Login Admin</h1>
			<p className="fs-7 text-secondary mb-4">Masuk dengan akun admin Biro Umum.</p>
			<form onSubmit={handleSubmit} noValidate>
				<label htmlFor="admin-email" className="form-label fs-7 fw-semibold">Email</label>
				<input
					id="admin-email"
					type="email"
					className="form-control mb-3"
					autoComplete="username"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					required
				/>
				<label htmlFor="admin-password" className="form-label fs-7 fw-semibold">Kata Sandi</label>
				<div className="kkp-password-wrap mb-3">
					<input
						id="admin-password"
						type={showPassword ? 'text' : 'password'}
						className="form-control"
						autoComplete="current-password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
					/>
					<button
						type="button"
						className="kkp-password-toggle"
						onClick={() => setShowPassword((v) => !v)}
						aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
					>
						<i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
					</button>
				</div>
				{error && <div className="alert alert-danger py-2 fs-7" role="alert">{error}</div>}
				<button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
					{loading ? 'Memproses…' : 'Masuk'}
				</button>
			</form>
			<Link href="/" className="d-block text-center fs-8 mt-4 text-secondary">Kembali ke Beranda</Link>
		</>
	)
}
