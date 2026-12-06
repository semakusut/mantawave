-- Proteksi spam booking (maks 5 pengajuan / 10 menit per hash IP) & lookup status non-PII berbasis hash kode referensi

alter table public.bookings add column if not exists submitter_hash text;

create index if not exists idx_bookings_submitter_created
	on public.bookings (submitter_hash, created_at desc)
	where (submitter_hash is not null);

create or replace function private_kkp.enforce_booking_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
	recent_count integer;
begin
	if new.submitter_hash is not null and length(new.submitter_hash) >= 16 then
		select count(*) into recent_count
		from public.bookings
		where submitter_hash = new.submitter_hash
		  and created_at >= now() - interval '10 minutes';

		if recent_count >= 5 then
			raise exception 'BOOKING_RATE_LIMIT' using errcode = 'P0001';
		end if;
	end if;
	return new;
end;
$$;

revoke all on function private_kkp.enforce_booking_rate_limit() from public, anon, authenticated;

drop trigger if exists trg_bookings_rate_limit on public.bookings;
create trigger trg_bookings_rate_limit
before insert on public.bookings
for each row execute function private_kkp.enforce_booking_rate_limit();

-- Tabel lookup status booking tanpa PII (hanya hash kode referensi + info jadwal/status)
create table if not exists public.booking_status_lookup (
	ref_code_hash text primary key,
	booking_id uuid not null unique references public.bookings(id) on delete cascade,
	facility text not null,
	booking_date date not null,
	time_slot text not null,
	room text not null,
	session_type text not null,
	status text not null check (status in ('Disetujui', 'Menunggu Verifikasi', 'Ditolak')),
	rejection_reason text,
	updated_at timestamptz not null default now()
);

alter table public.booking_status_lookup enable row level security;
revoke all on public.booking_status_lookup from public, anon, authenticated;
grant select on public.booking_status_lookup to anon, authenticated;

drop policy if exists public_read_booking_status on public.booking_status_lookup;
create policy public_read_booking_status
on public.booking_status_lookup
for select
to anon, authenticated
using (true);

-- Perluas trigger sinkronisasi agar memperbarui public_schedule (Disetujui saja) dan booking_status_lookup (semua status)
create or replace function private_kkp.sync_public_schedule()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
	v_hash text;
begin
	if tg_op = 'DELETE' then
		delete from public.public_schedule where id = old.id;
		delete from public.booking_status_lookup where booking_id = old.id;
		return old;
	end if;

	v_hash := encode(extensions.digest(convert_to(upper(new.ref_code), 'UTF8'), 'sha256'), 'hex');

	insert into public.booking_status_lookup (
		ref_code_hash, booking_id, facility, booking_date, time_slot, room, session_type, status, rejection_reason, updated_at
	) values (
		v_hash, new.id, new.facility, new.booking_date, new.time_slot, new.room, new.session_type, new.status, new.rejection_reason, now()
	)
	on conflict (booking_id) do update set
		ref_code_hash = excluded.ref_code_hash,
		facility = excluded.facility,
		booking_date = excluded.booking_date,
		time_slot = excluded.time_slot,
		room = excluded.room,
		session_type = excluded.session_type,
		status = excluded.status,
		rejection_reason = excluded.rejection_reason,
		updated_at = now();

	if new.status = 'Disetujui' then
		insert into public.public_schedule (
			id, facility, booking_date, time_slot, room, session_type,
			full_name, eselon_unit, directorate, band_or_activity, personnel_count, status, updated_at
		) values (
			new.id, new.facility, new.booking_date, new.time_slot, new.room, new.session_type,
			new.full_name, new.eselon_unit, new.directorate, new.band_or_activity, new.personnel_count, new.status, now()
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

-- Backfill booking existing (jika ada) ke booking_status_lookup
insert into public.booking_status_lookup (
	ref_code_hash, booking_id, facility, booking_date, time_slot, room, session_type, status, rejection_reason, updated_at
)
select
	encode(extensions.digest(convert_to(upper(ref_code), 'UTF8'), 'sha256'), 'hex'),
	id, facility, booking_date, time_slot, room, session_type, status, rejection_reason, updated_at
from public.bookings
on conflict (booking_id) do update set
	status = excluded.status,
	rejection_reason = excluded.rejection_reason,
	updated_at = excluded.updated_at;
