-- StudySprint schema. Run once in Supabase: SQL Editor -> New query -> Run.
-- Matches the data model in .scratch/studysprint/spec.md.

create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  created_at timestamptz not null default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  last_reviewed_at timestamptz, -- null = never studied
  created_at timestamptz not null default now()
);

create index cards_deck_id_idx on cards (deck_id);

-- Lock both tables: RLS on with no policies means the browser (anon /
-- publishable key) can't read or write anything. Only our server code,
-- using the secret key, can.
alter table decks enable row level security;
alter table cards enable row level security;

-- Newer Supabase projects don't auto-grant table access to the API roles.
-- Grant it to service_role (the secret key, used only by our server) and
-- deliberately NOT to anon/authenticated (the browser-facing keys).
grant select, insert, update, delete on table decks, cards to service_role;
