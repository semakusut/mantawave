import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
	title: 'Login Admin — MantaWave KKP',
	robots: { index: false, follow: false },
}

export default function AdminAuthLayout({ children }: { children: React.ReactNode }) {
	return (
		<main className="kkp-auth-shell">
			<div className="kkp-auth-card">
				<div className="d-flex align-items-center mb-4">
					<img src="/assets/imgs/template/logo.svg" alt="" width={36} height={36} />
					<div className="ms-2">
						<div className="kkp-admin-brand-title">MantaWave</div>
						<div className="kkp-admin-brand-sub">Admin Biro Umum</div>
					</div>
				</div>
				{children}
			</div>
		</main>
	)
}
