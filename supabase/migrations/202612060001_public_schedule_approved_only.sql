-- Hanya booking berstatus Disetujui yang tampil di jadwal publik & mengunci slot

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

	if new.status = 'Disetujui' then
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

-- Hapus pengajuan yang belum disetujui dari jadwal publik
delete from public.public_schedule where status <> 'Disetujui';

-- Persempit unique index slot agar hanya mengunci jadwal yang sudah disetujui admin
drop index if exists public.uq_bookings_active_slot;
create unique index uq_bookings_active_slot
	on public.bookings (facility, booking_date, time_slot, room)
	where (status = 'Disetujui');

alter table public.public_schedule drop constraint if exists public_schedule_status_check;
alter table public.public_schedule add constraint public_schedule_status_check check (status = 'Disetujui');
