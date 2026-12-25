-- InboxForge Production Database Schema for Supabase (PostgreSQL)
-- Run this entire script in your Supabase Dashboard -> SQL Editor

-- 1. Profiles table (stores user plan & Developer API key)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  api_key text not null unique default ('if_live_' || encode(gen_random_bytes(18), 'hex')),
  created_at timestamptz not null default now()
);

-- 2. Private Inboxes table
create table if not exists public.inboxes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  alias text not null,
  domain text not null default 'inboxforge.io',
  address text not null unique,
  label text not null default 'Private Inbox',
  created_at timestamptz not null default now()
);

-- 3. Incoming Email Messages table
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  inbox_id uuid not null references public.inboxes(id) on delete cascade,
  to_address text not null,
  from_address text not null,
  from_name text not null default 'Sender',
  subject text not null default '(No Subject)',
  text_body text not null default '',
  html_body text,
  otp_code text,
  read boolean not null default false,
  received_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists idx_inboxes_user_id on public.inboxes(user_id);
create index if not exists idx_messages_inbox_id_received on public.messages(inbox_id, received_at desc);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.inboxes enable row level security;
alter table public.messages enable row level security;

-- RLS Policies: Profiles
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- RLS Policies: Inboxes
create policy "Users can view own inboxes"
  on public.inboxes for select
  using (auth.uid() = user_id);

create policy "Users can create own inboxes"
  on public.inboxes for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own inboxes"
  on public.inboxes for delete
  using (auth.uid() = user_id);

-- RLS Policies: Messages
create policy "Users can view messages in own inboxes"
  on public.messages for select
  using (
    exists (
      select 1 from public.inboxes
      where inboxes.id = messages.inbox_id
      and inboxes.user_id = auth.uid()
    )
  );

create policy "Users can update read state of own messages"
  on public.messages for update
  using (
    exists (
      select 1 from public.inboxes
      where inboxes.id = messages.inbox_id
      and inboxes.user_id = auth.uid()
    )
  );

-- Auto-create profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 7-day automatic message retention cleanup helper
create or replace function public.purge_old_messages()
returns void as $$
begin
  delete from public.messages
  where received_at < now() - interval '7 days';
end;
$$ language plpgsql security definer;
