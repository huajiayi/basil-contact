create schema if not exists basil;

create table if not exists basil.leads (
  id bigserial primary key,
  email text not null,
  name text not null,
  company text not null,
  phone_country text not null,
  phone_number text not null,
  im_type text not null,
  im_contact text not null,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on basil.leads (created_at desc);
create index if not exists leads_email_idx on basil.leads (email);
