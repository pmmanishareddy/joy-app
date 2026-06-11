create table happy_moments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  text text not null,
  created_at timestamptz default now() not null
);

create index idx_happy_moments_user on happy_moments(user_id, created_at desc);

alter table happy_moments enable row level security;

create policy "Users can insert own happy moments"
  on happy_moments for insert
  with check (auth.uid() = user_id);

create policy "Users can read own happy moments"
  on happy_moments for select
  using (auth.uid() = user_id);

create policy "Users can delete own happy moments"
  on happy_moments for delete
  using (auth.uid() = user_id);
