import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/auth/admin-guard'

export const dynamic = 'force-dynamic'
export const revalidate = 0
export const metadata: Metadata = {
	title: 'Admin — MantaWave KKP',
	robots: { index: false, follow: false },
}

export default async function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
	const guard = await requireAdmin()
	if (!guard.ok) redirect(guard.code === 'MFA_REQUIRED' ? '/admin/verify' : '/admin/login')
	return <>{children}</>
}
