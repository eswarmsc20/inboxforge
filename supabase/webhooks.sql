-- TempGo Webhook Inspector / Tester (24-Hour Auto-Delete)
-- Run this in Supabase Dashboard -> SQL Editor

create table if not exists public.webhook_requests (
  id uuid primary key default gen_random_uuid(),
  endpoint_id uuid not null,
  method text not null,
  content_type text,
  query_string text,
  headers jsonb not null default '{}'::jsonb,
  body text,
  source_ip text,
  created_at timestamptz not null default now()
);

create index if not exists idx_webhook_requests_endpoint_created
  on public.webhook_requests(endpoint_id, created_at desc);

create index if not exists idx_webhook_requests_created_at
  on public.webhook_requests(created_at);

alter table public.webhook_requests enable row level security;

-- All access goes strictly through TempGo server API routes using the service role key.
create or replace function public.purge_old_webhook_requests()
returns void as $$
begin
  delete from public.webhook_requests
  where created_at < now() - interval '24 hours';
end;
$$ language plpgsql security definer;
