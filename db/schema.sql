-- Schema inicial Postgres (MVP usa memória; migrar sem mudar o core).
create table if not exists tenants (id uuid primary key, owner_email text unique not null, plan text not null default 'free', created_at timestamptz default now());
create table if not exists groups (id text primary key, tenant_id uuid references tenants(id), name text, persona_id text, plan text, config jsonb default '{}', created_at timestamptz default now());
create table if not exists memory_facts (id uuid primary key, scope text, owner_id text, text text, created_at timestamptz default now());
create table if not exists usage_records (id uuid primary key, group_id text, provider text, tokens int, cost_brl numeric, created_at timestamptz default now());
create table if not exists audit_log (id uuid primary key, actor text, action text, payload jsonb, created_at timestamptz default now());
