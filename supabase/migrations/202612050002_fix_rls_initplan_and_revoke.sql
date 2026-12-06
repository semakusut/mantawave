-- Fix auth_rls_initplan dengan membungkus tepat (select auth.jwt()) serta cabut execute public.rls_auto_enable

revoke execute on function public.rls_auto_enable() from public, anon, authenticated;

drop policy if exists admin_select_bookings on public.bookings;
create policy admin_select_bookings
on public.bookings
for select
to authenticated
using (
	((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_update_bookings on public.bookings;
create policy admin_update_bookings
on public.bookings
for update
to authenticated
using (
	((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
)
with check (
	((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_delete_bookings on public.bookings;
create policy admin_delete_bookings
on public.bookings
for delete
to authenticated
using (
	((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_insert_giat on public.giat_posts;
create policy admin_insert_giat
on public.giat_posts
for insert
to authenticated
with check (
	((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_update_giat on public.giat_posts;
create policy admin_update_giat
on public.giat_posts
for update
to authenticated
using (
	((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
)
with check (
	((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_delete_giat on public.giat_posts;
create policy admin_delete_giat
on public.giat_posts
for delete
to authenticated
using (
	((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_read_kartu_pegawai on storage.objects;
create policy admin_read_kartu_pegawai
on storage.objects
for select
to authenticated
using (
	bucket_id = 'kartu-pegawai'
	and ((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_delete_kartu_pegawai on storage.objects;
create policy admin_delete_kartu_pegawai
on storage.objects
for delete
to authenticated
using (
	bucket_id = 'kartu-pegawai'
	and ((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_insert_giat_covers on storage.objects;
create policy admin_insert_giat_covers
on storage.objects
for insert
to authenticated
with check (
	bucket_id = 'giat-covers'
	and ((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_update_giat_covers on storage.objects;
create policy admin_update_giat_covers
on storage.objects
for update
to authenticated
using (
	bucket_id = 'giat-covers'
	and ((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
)
with check (
	bucket_id = 'giat-covers'
	and ((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists admin_delete_giat_covers on storage.objects;
create policy admin_delete_giat_covers
on storage.objects
for delete
to authenticated
using (
	bucket_id = 'giat-covers'
	and ((select auth.jwt()) ->> 'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);
