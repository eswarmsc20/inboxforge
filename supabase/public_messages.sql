-- Run this in Supabase SQL Editor to enable Instant Free Homepage Temp Emails (Zero Login)
create table if not exists public.public_messages (
  id uuid primary key default gen_random_uuid(),
  to_address text not null,
  from_address text not null,
  from_name text not null default 'Sender',
  subject text not null default '(No Subject)',
  text_body text not null default '',
  otp_code text,
  received_at timestamptz not null default now()
);

create index if not exists idx_public_messages_to_received
  on public.public_messages(to_address, received_at desc);

-- Auto-purge public temporary emails older than 2 hours
create or replace function public.purge_old_public_messages()
returns void as $$
begin
  delete from public.public_messages
  where received_at < now() - interval '2 hours';
end;
$$ language plpgsql security definer;
