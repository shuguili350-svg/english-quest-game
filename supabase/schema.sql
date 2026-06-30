-- Run this once in your Supabase project's SQL editor to enable cloud sync.
create table if not exists progress_sync (
  user_id uuid references auth.users not null primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table progress_sync enable row level security;

create policy "Users manage their own progress" on progress_sync
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
