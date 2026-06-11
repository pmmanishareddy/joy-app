create table if not exists breathe_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  technique text not null,
  duration_seconds integer not null,
  cycles integer not null default 0,
  created_at timestamptz default now()
);

alter table breathe_sessions enable row level security;

create policy "Users can insert own breathe sessions"
  on breathe_sessions for insert
  with check (auth.uid() = user_id);

create policy "Users can read own breathe sessions"
  on breathe_sessions for select
  using (auth.uid() = user_id);
