create table if not exists portals (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  config      jsonb not null,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

alter table portals enable row level security;

create policy "public read"   on portals for select using (true);
create policy "public insert" on portals for insert with check (true);
create policy "public update" on portals for update using (true);

-- Auto-update updated_at
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger portals_updated_at
  before update on portals
  for each row execute function update_updated_at_column();
