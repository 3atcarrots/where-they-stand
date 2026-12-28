-- Where They Stand: community report cards for governors and mayors.
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- Visitors sign in with an email link; each email gets one rating per leader.
-- Safe to run again: it replaces the rules each time.

create table if not exists ratings (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  leader text not null check (leader ~ '^(gov|mayor):[A-Za-z0-9_-]{1,60}$'),
  scores jsonb not null,           -- {"safety":4,"housing":2,...} values 1-5
  weights jsonb not null,          -- {"safety":3,"housing":1,...} values 0-3
  reasons text[] not null default '{}' check (cardinality(reasons) <= 6),
  resident boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, leader)
);
create table if not exists proposals (
  id bigserial primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  label text not null check (char_length(label) between 3 and 40),
  kind text not null check (kind in ('gov','mayor','both')),
  created_at timestamptz not null default now(),
  hidden boolean not null default false
);
create table if not exists proposal_votes (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  proposal_id bigint not null references proposals(id) on delete cascade,
  primary key (user_id, proposal_id)
);

alter table ratings enable row level security;
alter table proposals enable row level security;
alter table proposal_votes enable row level security;

-- Each person can read, write and delete only their own rows, and only with an email sign-in
-- (anonymous sessions are refused even if anonymous sign-ins get switched on by mistake).
drop policy if exists "own ratings" on ratings;
drop policy if exists "read proposals" on proposals;
drop policy if exists "add proposals" on proposals;
drop policy if exists "own votes" on proposal_votes;
create policy "own ratings" on ratings for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
create policy "read proposals" on proposals for select to anon, authenticated using (not hidden);
create policy "add proposals" on proposals for insert to authenticated
  with check (user_id = auth.uid() and coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
create policy "own votes" on proposal_votes for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);

-- Public results are only ever aggregates, never individual rows.
create or replace view leader_summary with (security_invoker = false) as
select leader,
       count(*)::int as n,
       count(*) filter (where resident)::int as n_res,
       (select jsonb_object_agg(k, round(a::numeric, 2)) from (
          select key k, avg((value)::numeric) a from ratings r2, jsonb_each_text(r2.scores)
          where r2.leader = r.leader group by key) s) as avg_scores,
       (select jsonb_object_agg(k, round(a::numeric, 2)) from (
          select key k, avg((value)::numeric) a from ratings r3, jsonb_each_text(r3.weights)
          where r3.leader = r.leader group by key) w) as avg_weights,
       (select jsonb_object_agg(t, c) from (
          select unnest(reasons) t, count(*) c from ratings r4 where r4.leader = r.leader group by 1) z) as reasons
from ratings r group by leader having count(*) >= 5;  -- nothing is shown until 5 people have rated a leader
create or replace view proposal_tally with (security_invoker = false) as
select p.id, p.label, p.kind, p.created_at, count(v.user_id)::int as votes
from proposals p left join proposal_votes v on v.proposal_id = p.id
where not p.hidden group by p.id;

grant select on leader_summary, proposal_tally to anon, authenticated;
grant select, insert, update, delete on ratings, proposal_votes to authenticated;
grant select, insert on proposals to authenticated;
grant usage on sequence proposals_id_seq to authenticated;

-- Lets a signed-in person delete their own account. Deleting the sign-in also deletes
-- their ratings, proposals and votes (the tables above use "on delete cascade").
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
