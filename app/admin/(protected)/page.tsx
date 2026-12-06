import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/auth/admin-guard'
import { BOOKING_COLUMNS, GIAT_COLUMNS, toBookingEntry, toGiatPost } from '@/lib/data/mappers'
import AdminDashboard from './AdminDashboard'

export const dynamic = 'force-dynamic'

// Guard ulang di dekat sumber data: layout bukan satu-satunya kontrol akses
export default async function AdminPage() {
	const guard = await requireAdmin()
	if (!guard.ok) redirect(guard.code === 'MFA_REQUIRED' ? '/admin/verify' : '/admin/login')

	const [bookingsRes, postsRes] = await Promise.all([
		guard.supabase.from('bookings').select(BOOKING_COLUMNS).order('created_at', { ascending: false }).limit(1000),
		guard.supabase.from('giat_posts').select(GIAT_COLUMNS).order('created_at', { ascending: false }),
	])

	return (
		<AdminDashboard
			initialBookings={(bookingsRes.data ?? []).map(toBookingEntry)}
			initialPosts={(postsRes.data ?? []).map(toGiatPost)}
			adminEmail={guard.user.email ?? ''}
		/>
	)
}
