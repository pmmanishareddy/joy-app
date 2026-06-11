-- Allow up to 3 completed one-things per day.
-- Only constrain active entries (one active at a time).
drop index if exists public.one_thing_active_per_day;

create unique index one_thing_active_per_day
  on public.one_thing_entries (user_id, date)
  where (status = 'active');
