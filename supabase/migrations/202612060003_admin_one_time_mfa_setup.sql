-- Izinkan klaim QR Google Authenticator sekali pakai untuk admin baru yang ditandai allow_mfa_setup = true oleh owner

alter table public.admin_access
	add column if not exists allow_mfa_setup boolean not null default false;

-- Hak UPDATE terbatas HANYA pada kolom allow_mfa_setup dan HANYA satu arah (true -> false) saat sesi sudah AAL2
grant update (allow_mfa_setup) on public.admin_access to authenticated;

drop policy if exists admin_disable_own_mfa_setup on public.admin_access;
create policy admin_disable_own_mfa_setup
on public.admin_access
for update
to authenticated
using (
	(select auth.uid()) = user_id
	and allow_mfa_setup = true
	and ((select auth.jwt()) ->> 'aal') = 'aal2'
)
with check (
	(select auth.uid()) = user_id
	and allow_mfa_setup = false
);
