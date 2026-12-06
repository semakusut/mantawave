-- Skema produksi MantaWave KKP: allowlist admin + MFA AAL2, booking privat, jadwal publik tersanitasi, dan Giat CMS

create schema if not exists private_kkp;
revoke all on schema private_kkp from public, anon, authenticated;

-- 1. Allowlist akun admin aktif (tidak bisa ditulis oleh client aplikasi)
create table if not exists public.admin_access (
	user_id uuid primary key references auth.users(id) on delete cascade,
	active boolean not null default false,
	label text,
	created_at timestamptz not null default now(),
	updated_at timestamptz not null default now()
);

alter table public.admin_access enable row level security;
revoke all on public.admin_access from public, anon, authenticated;
grant select on public.admin_access to authenticated;

drop policy if exists admin_read_own_membership on public.admin_access;
create policy admin_read_own_membership
on public.admin_access
for select
to authenticated
using ((select auth.uid()) = user_id);

-- 2. Tabel booking privat (memuat NIP/NIK, No HP, path Kartu Pegawai — tertutup untuk publik/anon SELECT)
create table if not exists public.bookings (
	id uuid primary key default gen_random_uuid(),
	ref_code text not null unique,
	facility text not null check (facility in ('mantastudio', 'gym-olahraga', 'billiard')),
	booking_date date not null,
	time_slot text not null check (char_length(time_slot) between 3 and 60),
	room text not null check (char_length(room) between 2 and 120),
	session_type text not null default 'Latihan' check (session_type in ('Latihan', 'Live Recording')),
	nip_nik text not null check (char_length(nip_nik) between 8 and 32),
	full_name text not null check (char_length(full_name) between 2 and 120),
	eselon_unit text not null check (char_length(eselon_unit) between 2 and 160),
	directorate text not null check (char_length(directorate) between 2 and 160),
	band_or_activity text not null check (char_length(band_or_activity) between 2 and 160),
	phone text not null check (char_length(phone) between 8 and 24),
	personnel_count integer not null default 1 check (personnel_count between 1 and 30),
	id_card_file_name text,
	id_card_object_path text,
	status text not null default 'Menunggu Verifikasi' check (status in ('Disetujui', 'Menunggu Verifikasi', 'Ditolak')),
	rejection_reason text,
	created_at timestamptz not null default now(),
	updated_at timestamptz not null default now()
);

create unique index if not exists uq_bookings_active_slot
	on public.bookings (facility, booking_date, time_slot, room)
	where (status in ('Disetujui', 'Menunggu Verifikasi'));

create index if not exists idx_bookings_date_facility
	on public.bookings (booking_date, facility);

create index if not exists idx_bookings_status_created
	on public.bookings (status, created_at desc);

alter table public.bookings enable row level security;
revoke all on public.bookings from public, anon, authenticated;
grant insert on public.bookings to anon;
grant select, insert, update, delete on public.bookings to authenticated;

drop policy if exists public_submit_pending_booking on public.bookings;
create policy public_submit_pending_booking
on public.bookings
for insert
to anon, authenticated
with check (
	status = 'Menunggu Verifikasi'
	and rejection_reason is null
);

drop policy if exists admin_select_bookings on public.bookings;
create policy admin_select_bookings
on public.bookings
for select
to authenticated
using (
	(select auth.jwt()->>'aal') = 'aal2'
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
	(select auth.jwt()->>'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
)
with check (
	(select auth.jwt()->>'aal') = 'aal2'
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
	(select auth.jwt()->>'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

-- 3. Tabel jadwal publik tersanitasi (hanya field non-PII untuk halaman /jadwal dan cek slot)
create table if not exists public.public_schedule (
	id uuid primary key references public.bookings(id) on delete cascade,
	facility text not null,
	booking_date date not null,
	time_slot text not null,
	room text not null,
	session_type text not null,
	full_name text not null,
	eselon_unit text not null,
	directorate text not null,
	band_or_activity text not null,
	personnel_count integer not null,
	status text not null check (status in ('Disetujui', 'Menunggu Verifikasi')),
	updated_at timestamptz not null default now()
);

create index if not exists idx_public_schedule_date_facility
	on public.public_schedule (booking_date, facility);

alter table public.public_schedule enable row level security;
revoke all on public.public_schedule from public, anon, authenticated;
grant select on public.public_schedule to anon, authenticated;

drop policy if exists public_read_schedule on public.public_schedule;
create policy public_read_schedule
on public.public_schedule
for select
to anon, authenticated
using (true);

-- Trigger sinkronisasi jadwal publik & timestamp di schema non-exposed private_kkp
create or replace function private_kkp.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
	new.updated_at := now();
	return new;
end;
$$;

create or replace function private_kkp.sync_public_schedule()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
	if tg_op = 'DELETE' then
		delete from public.public_schedule where id = old.id;
		return old;
	end if;

	if new.status in ('Disetujui', 'Menunggu Verifikasi') then
		insert into public.public_schedule (
			id,
			facility,
			booking_date,
			time_slot,
			room,
			session_type,
			full_name,
			eselon_unit,
			directorate,
			band_or_activity,
			personnel_count,
			status,
			updated_at
		) values (
			new.id,
			new.facility,
			new.booking_date,
			new.time_slot,
			new.room,
			new.session_type,
			new.full_name,
			new.eselon_unit,
			new.directorate,
			new.band_or_activity,
			new.personnel_count,
			new.status,
			now()
		)
		on conflict (id) do update set
			facility = excluded.facility,
			booking_date = excluded.booking_date,
			time_slot = excluded.time_slot,
			room = excluded.room,
			session_type = excluded.session_type,
			full_name = excluded.full_name,
			eselon_unit = excluded.eselon_unit,
			directorate = excluded.directorate,
			band_or_activity = excluded.band_or_activity,
			personnel_count = excluded.personnel_count,
			status = excluded.status,
			updated_at = now();
	else
		delete from public.public_schedule where id = new.id;
	end if;

	return new;
end;
$$;

revoke all on function private_kkp.touch_updated_at() from public, anon, authenticated;
revoke all on function private_kkp.sync_public_schedule() from public, anon, authenticated;

drop trigger if exists trg_admin_access_updated on public.admin_access;
create trigger trg_admin_access_updated
before update on public.admin_access
for each row execute function private_kkp.touch_updated_at();

drop trigger if exists trg_bookings_updated on public.bookings;
create trigger trg_bookings_updated
before update on public.bookings
for each row execute function private_kkp.touch_updated_at();

drop trigger if exists trg_bookings_sync_public_schedule on public.bookings;
create trigger trg_bookings_sync_public_schedule
after insert or update or delete on public.bookings
for each row execute function private_kkp.sync_public_schedule();

-- 4. Tabel publikasi kegiatan pegawai (Giat CMS)
create table if not exists public.giat_posts (
	id uuid primary key default gen_random_uuid(),
	slug text not null unique,
	category text not null check (category in ('Band & Musik', 'Acara KKP', 'Olahraga & Gym', 'Billiard')),
	date_label text not null check (char_length(date_label) between 3 and 80),
	unit_author text not null check (char_length(unit_author) between 2 and 160),
	title text not null check (char_length(title) between 3 and 220),
	summary text not null check (char_length(summary) between 5 and 500),
	image text not null,
	location text not null check (char_length(location) between 2 and 160),
	participants text not null check (char_length(participants) between 2 and 160),
	body jsonb not null default '[]'::jsonb,
	tags jsonb not null default '[]'::jsonb,
	created_at timestamptz not null default now(),
	updated_at timestamptz not null default now()
);

create index if not exists idx_giat_posts_created_at
	on public.giat_posts (created_at desc);

alter table public.giat_posts enable row level security;
revoke all on public.giat_posts from public, anon, authenticated;
grant select on public.giat_posts to anon, authenticated;
grant insert, update, delete on public.giat_posts to authenticated;

drop policy if exists public_read_giat on public.giat_posts;
create policy public_read_giat
on public.giat_posts
for select
to anon, authenticated
using (true);

drop policy if exists admin_insert_giat on public.giat_posts;
create policy admin_insert_giat
on public.giat_posts
for insert
to authenticated
with check (
	(select auth.jwt()->>'aal') = 'aal2'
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
	(select auth.jwt()->>'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
)
with check (
	(select auth.jwt()->>'aal') = 'aal2'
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
	(select auth.jwt()->>'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop trigger if exists trg_giat_posts_updated on public.giat_posts;
create trigger trg_giat_posts_updated
before update on public.giat_posts
for each row execute function private_kkp.touch_updated_at();

-- 5. Storage buckets: privat untuk Kartu Pegawai, publik (read-only) untuk cover Giat CMS
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
	('kartu-pegawai', 'kartu-pegawai', false, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
	('giat-covers', 'giat-covers', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
	public = excluded.public,
	file_size_limit = excluded.file_size_limit,
	allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists public_upload_kartu_pegawai on storage.objects;
create policy public_upload_kartu_pegawai
on storage.objects
for insert
to anon, authenticated
with check (
	bucket_id = 'kartu-pegawai'
	and name ~ '^bookings/[0-9]{4}-[0-9]{2}/[a-zA-Z0-9._-]+$'
);

drop policy if exists admin_read_kartu_pegawai on storage.objects;
create policy admin_read_kartu_pegawai
on storage.objects
for select
to authenticated
using (
	bucket_id = 'kartu-pegawai'
	and (select auth.jwt()->>'aal') = 'aal2'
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
	and (select auth.jwt()->>'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);

drop policy if exists public_read_giat_covers on storage.objects;
create policy public_read_giat_covers
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'giat-covers');

drop policy if exists admin_insert_giat_covers on storage.objects;
create policy admin_insert_giat_covers
on storage.objects
for insert
to authenticated
with check (
	bucket_id = 'giat-covers'
	and (select auth.jwt()->>'aal') = 'aal2'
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
	and (select auth.jwt()->>'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
)
with check (
	bucket_id = 'giat-covers'
	and (select auth.jwt()->>'aal') = 'aal2'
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
	and (select auth.jwt()->>'aal') = 'aal2'
	and exists (
		select 1 from public.admin_access a
		where a.user_id = (select auth.uid()) and a.active = true
	)
);
