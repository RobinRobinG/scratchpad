-- Scratchpad database schema for Supabase.
-- Paste this whole file into Supabase: SQL Editor -> New query -> Run.
-- It is safe to run more than once.
--
-- Every row belongs to the user who created it (user_id), and row level security
-- makes sure each signed-in user can only read, change or delete their own rows.

create table if not exists public.boards (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title      text not null check (char_length(title) between 1 and 200),
  created_at timestamptz not null default now()
);

create table if not exists public.notes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- Deleting a board deletes the notes on it.
  board_id   uuid references public.boards (id) on delete cascade,
  title      text not null check (char_length(title) between 1 and 200),
  body       text not null default '' check (char_length(body) <= 100000),
  labels     text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists notes_user_updated_idx on public.notes (user_id, updated_at desc);
create index if not exists notes_board_idx on public.notes (board_id);
create index if not exists boards_user_created_idx on public.boards (user_id, created_at desc);

-- Keep updated_at current on every edit.
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists notes_touch_updated_at on public.notes;
create trigger notes_touch_updated_at before update on public.notes
  for each row execute function public.touch_updated_at();

-- A note can only be put on a board that belongs to the same user.
create or replace function public.check_note_board_owner() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.board_id is not null and not exists (
    select 1 from public.boards b where b.id = new.board_id and b.user_id = new.user_id
  ) then
    raise exception 'Board not found';
  end if;
  return new;
end $$;

drop trigger if exists notes_check_board_owner on public.notes;
create trigger notes_check_board_owner before insert or update of board_id, user_id on public.notes
  for each row execute function public.check_note_board_owner();

-- Let signed-in users use the tables at all. Newer Supabase projects don't grant
-- this automatically to tables created in SQL. Signed-out visitors get nothing.
-- Which rows they can touch is decided by the policies below.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.notes, public.boards to authenticated;
revoke all on public.notes, public.boards from anon;

-- Row level security: only your own rows.
alter table public.boards enable row level security;
alter table public.notes  enable row level security;

drop policy if exists "Own boards" on public.boards;
create policy "Own boards" on public.boards
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own notes" on public.notes;
create policy "Own notes" on public.notes
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
