-- TempGo Secret Notes (Zero-Knowledge Burn-After-Reading)
-- Run this in Supabase Dashboard -> SQL Editor

create table if not exists public.secret_notes (
  id uuid primary key default gen_random_uuid(),
  ciphertext text not null,
  iv text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_secret_notes_expires_at
  on public.secret_notes(expires_at);

alter table public.secret_notes enable row level security;

-- Lock down direct client access; all access goes through TempGo server API using service role
create or replace function public.purge_expired_secret_notes()
returns void as $$
begin
  delete from public.secret_notes
  where expires_at < now();
end;
$$ language plpgsql security definer;
