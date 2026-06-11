create table public.one_thing_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  date date not null,
  user_input text not null default '',
  feeling text check (feeling is null or feeling in ('happy','sad','neutral','angry','stressed','anxious')),
  suggestion text not null,
  why text not null default '',
  est_minutes integer not null default 10,
  status text not null default 'active' check (status in ('active','completed','replaced')),
  is_custom boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index one_thing_active_per_day
  on public.one_thing_entries (user_id, date)
  where (status != 'replaced');

alter table public.one_thing_entries enable row level security;

create policy "Users can read own one_thing entries"
  on public.one_thing_entries for select
  using (auth.uid() = user_id);

create policy "Users can insert own one_thing entries"
  on public.one_thing_entries for insert
  with check (auth.uid() = user_id);

create policy "Users can update own one_thing entries"
  on public.one_thing_entries for update
  using (auth.uid() = user_id);
