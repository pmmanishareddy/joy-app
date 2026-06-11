create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  age integer not null check (age >= 18 and age <= 80),
  gender text,
  occupation text not null,
  work_timings text not null,
  wake_time_range text not null,
  work_period text not null,
  wind_down_time text not null,
  work_days text[] not null,
  regular_rhythms text[] not null,
  exercise_frequency text,
  happy_activities text[] not null,
  people_comfort text not null,
  favorite_time_of_day text not null,
  favorite_time_reason text,
  heavy_stressors text[] not null,
  daily_irritants text[],
  coping_style text not null,
  mood_icon text not null,
  disclaimer_accepted boolean not null default false,
  onboarding_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create table public.happy_moments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  moment text not null,
  date date not null,
  created_at timestamptz not null default now()
);

alter table public.happy_moments enable row level security;

create policy "Users can manage own moments"
  on public.happy_moments for all
  using (auth.uid() = user_id);
