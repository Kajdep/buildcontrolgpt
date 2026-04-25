-- BuildControl Companion schema
-- Run in Supabase SQL editor. Enable RLS before production use.

create extension if not exists "uuid-ossp";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  plan text not null default 'free' check (plan in ('free', 'project_pack', 'plus', 'professional')),
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  project_type text,
  property_address text,
  estimated_value numeric(12,2),
  contract_route text,
  contract_sum numeric(12,2) default 0,
  contingency numeric(12,2) default 0,
  vat_status text,
  start_date date,
  target_completion_date date,
  forecast_completion_date date,
  health_score integer default 50,
  readiness_score integer default 50,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_parties (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  role text not null,
  name text not null,
  organisation text,
  email text,
  phone text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.project_documents (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  name text not null,
  tag text not null,
  storage_path text,
  extracted_text text,
  status text not null default 'available',
  uploaded_at timestamptz not null default now()
);

create table if not exists public.contract_setup (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null unique references public.projects(id) on delete cascade,
  has_architect boolean default false,
  priced_from_drawings boolean default false,
  contractor_design boolean default false,
  quote_basis text,
  work_started boolean default false,
  planning_required boolean default false,
  building_control_required boolean default false,
  party_wall_required boolean default false,
  structural_engineer_required boolean default false,
  insurance_issue boolean default false,
  wizard_step integer default 0,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.scope_items (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  area text not null,
  description text not null,
  included boolean default true,
  risk_level text not null default 'green',
  created_at timestamptz not null default now()
);

create table if not exists public.drawings (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  reference text not null,
  title text not null,
  revision text,
  document_date date,
  status text not null default 'current'
);

create table if not exists public.specifications (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  reference text not null,
  title text not null,
  revision text,
  document_date date,
  status text not null default 'current'
);

create table if not exists public.payment_schedule_items (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  milestone text not null,
  due_date date,
  amount numeric(12,2) not null default 0,
  status text not null default 'not due'
);

create table if not exists public.invoices (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  reference text not null,
  invoice_date date,
  amount numeric(12,2) not null default 0,
  status text not null default 'pending',
  linked_milestone text,
  document_id uuid references public.project_documents(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  payment_date date not null,
  amount numeric(12,2) not null default 0,
  method text,
  note text,
  invoice_id uuid references public.invoices(id) on delete set null,
  disputed boolean default false,
  dispute_note text,
  created_at timestamptz not null default now()
);

create table if not exists public.variations (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  category text not null,
  description text,
  cost_impact numeric(12,2) not null default 0,
  time_impact_days integer not null default 0,
  status text not null default 'draft',
  evidence jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.delay_events (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  cause text not null,
  start_date date not null,
  end_date date,
  summary text,
  evidence jsonb not null default '[]'::jsonb,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.snag_items (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  location text not null,
  issue text not null,
  responsible_party text,
  target_fix_date date,
  status text not null default 'open',
  photos jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_outputs (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  prompt text not null,
  output text not null,
  model text,
  created_at timestamptz not null default now()
);

create table if not exists public.exports (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  export_type text not null,
  storage_path text,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.projects enable row level security;
alter table public.project_parties enable row level security;
alter table public.project_documents enable row level security;
alter table public.contract_setup enable row level security;
alter table public.scope_items enable row level security;
alter table public.drawings enable row level security;
alter table public.specifications enable row level security;
alter table public.payment_schedule_items enable row level security;
alter table public.invoices enable row level security;
alter table public.payments enable row level security;
alter table public.variations enable row level security;
alter table public.delay_events enable row level security;
alter table public.snag_items enable row level security;
alter table public.ai_outputs enable row level security;
alter table public.exports enable row level security;

-- Basic owner policies. Expand for admin/professional-review roles later.
create policy "users can read own profile" on public.users for select using (auth.uid() = id);
create policy "users can update own profile" on public.users for update using (auth.uid() = id);

create policy "project owner access" on public.projects for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "party owner access" on public.project_parties for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "document owner access" on public.project_documents for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "contract setup owner access" on public.contract_setup for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "scope owner access" on public.scope_items for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "drawing owner access" on public.drawings for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "spec owner access" on public.specifications for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "payment schedule owner access" on public.payment_schedule_items for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "invoice owner access" on public.invoices for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "payment owner access" on public.payments for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "variation owner access" on public.variations for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "delay owner access" on public.delay_events for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "snag owner access" on public.snag_items for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "ai output owner access" on public.ai_outputs for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
create policy "export owner access" on public.exports for all using (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid())) with check (exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
