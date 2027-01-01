-- ============================================================================
-- PK-TANK Platform — Supabase PostgreSQL Schema & Row-Level Security Policies
-- Run this in Supabase SQL Editor when using DATABASE_PROVIDER=supabase
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Client & Recruiter Inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  inquiry_type text not null default 'client' check (inquiry_type in ('client', 'recruiter', 'consultation')),
  full_name text not null,
  email text not null,
  company_name text,
  country text not null,
  service_of_interest text not null,
  project_description text not null,
  preferred_contact_method text not null default 'Email',
  contact_handle text,
  budget_range text,
  desired_timeline text,
  privacy_consent boolean not null default false,
  source_page text,
  utm_source text,
  status text not null default 'New Inquiry' check (
    status in (
      'New Inquiry',
      'Contacted',
      'Discovery Discussion',
      'Qualified',
      'Proposal Sent',
      'In Progress',
      'Completed',
      'Closed'
    )
  ),
  private_notes text default '',
  follow_up_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_inquiries_status on public.inquiries (status);
create index if not exists idx_inquiries_service on public.inquiries (service_of_interest);
create index if not exists idx_inquiries_country on public.inquiries (country);
create index if not exists idx_inquiries_created_at on public.inquiries (created_at desc);

-- 2. Referral & Partnership Inquiries
create table if not exists public.referral_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  full_name text not null,
  email text not null,
  organization text,
  country text not null,
  partner_type text not null,
  referral_details text not null,
  preferred_contact_method text not null default 'Email',
  privacy_consent boolean not null default false,
  status text not null default 'New Inquiry' check (
    status in ('New Inquiry', 'Contacted', 'Active Partner', 'Closed')
  ),
  private_notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_referral_inquiries_created_at on public.referral_inquiries (created_at desc);

-- 3. Strict Row-Level Security (RLS)
-- All public reads/writes are denied by default; the Next.js server routes
-- authenticate requests, apply rate-limiting & validation, and communicate
-- with Supabase exclusively via the server-side service role key.
alter table public.inquiries enable row level security;
alter table public.referral_inquiries enable row level security;

revoke all on public.inquiries from anon, authenticated;
revoke all on public.referral_inquiries from anon, authenticated;

-- Updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_inquiries_updated_at on public.inquiries;
create trigger trg_inquiries_updated_at
  before update on public.inquiries
  for each row execute function public.set_updated_at();

drop trigger if exists trg_referral_inquiries_updated_at on public.referral_inquiries;
create trigger trg_referral_inquiries_updated_at
  before update on public.referral_inquiries
  for each row execute function public.set_updated_at();
