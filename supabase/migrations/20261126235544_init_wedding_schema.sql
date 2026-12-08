create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table private.config (
  key text primary key,
  value text not null
);

create table public.events (
  slug text primary key,
  name text not null,
  sort_order int not null,
  rsvp_open boolean not null default true
);

create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 80),
  phone text not null unique check (phone ~ '^[0-9]{10,15}$'),
  party_size int not null check (party_size between 1 and 20),
  message text check (char_length(message) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.rsvp_events (
  rsvp_id uuid not null references public.rsvps(id) on delete cascade,
  event_slug text not null references public.events(slug),
  status text not null check (status in ('yes','no','maybe')),
  primary key (rsvp_id, event_slug)
);

create table public.wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 60),
  message text not null check (char_length(message) between 2 and 400),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.events enable row level security;
alter table public.rsvps enable row level security;
alter table public.rsvp_events enable row level security;
alter table public.wishes enable row level security;

create policy "events are public" on public.events for select to anon, authenticated using (true);
create policy "approved wishes are public" on public.wishes for select to anon, authenticated using (approved);

insert into public.events (slug, name, sort_order) values
  ('panthakal', 'Panthakal', 1),
  ('engagement', 'Engagement', 2),
  ('wedding', 'Holy Matrimony', 3),
  ('reception', 'Reception', 4);

-- Guest RSVP: insert or update by phone number
create or replace function public.submit_rsvp(
  p_full_name text, p_phone text, p_party_size int, p_message text, p_responses jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_phone text := regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g');
  v_id uuid;
  v_existing boolean;
  r jsonb;
begin
  if char_length(v_phone) = 10 then v_phone := '91' || v_phone; end if;
  if v_phone !~ '^[0-9]{10,15}$' then raise exception 'invalid_phone'; end if;
  if jsonb_typeof(p_responses) <> 'array' or jsonb_array_length(p_responses) = 0 then
    raise exception 'no_responses';
  end if;

  select exists(select 1 from public.rsvps where phone = v_phone) into v_existing;

  insert into public.rsvps (full_name, phone, party_size, message)
  values (trim(p_full_name), v_phone, p_party_size, nullif(trim(coalesce(p_message, '')), ''))
  on conflict (phone) do update set
    full_name = excluded.full_name,
    party_size = excluded.party_size,
    message = excluded.message,
    updated_at = now()
  returning id into v_id;

  delete from public.rsvp_events where rsvp_id = v_id;
  for r in select * from jsonb_array_elements(p_responses) loop
    insert into public.rsvp_events (rsvp_id, event_slug, status)
    select v_id, e.slug, r->>'status'
    from public.events e where e.slug = r->>'event' and e.rsvp_open;
  end loop;

  return jsonb_build_object('updated', v_existing);
end $$;

create or replace function public.submit_wish(p_name text, p_message text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.wishes where created_at > now() - interval '1 minute') > 20 then
    raise exception 'slow_down';
  end if;
  insert into public.wishes (name, message) values (trim(p_name), trim(p_message));
end $$;

-- Admin helpers, guarded by a shared secret held only on the server
create or replace function private.check_admin(p_secret text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_hash text;
begin
  select value into v_hash from private.config where key = 'admin_secret_hash';
  if v_hash is null or extensions.crypt(coalesce(p_secret, ''), v_hash) <> v_hash then
    raise exception 'unauthorized';
  end if;
end $$;

create or replace function public.admin_overview(p_secret text) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_admin(p_secret);
  return jsonb_build_object(
    'rsvps', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', r.id, 'full_name', r.full_name, 'phone', r.phone, 'party_size', r.party_size,
        'message', r.message, 'created_at', r.created_at, 'updated_at', r.updated_at,
        'responses', coalesce((select jsonb_object_agg(re.event_slug, re.status)
                               from public.rsvp_events re where re.rsvp_id = r.id), '{}'::jsonb)
      ) order by r.updated_at desc) from public.rsvps r), '[]'::jsonb),
    'wishes', coalesce((
      select jsonb_agg(to_jsonb(w) order by w.created_at desc) from public.wishes w), '[]'::jsonb)
  );
end $$;

create or replace function public.admin_set_wish(p_secret text, p_id uuid, p_approved boolean, p_delete boolean default false)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_admin(p_secret);
  if p_delete then
    delete from public.wishes where id = p_id;
  else
    update public.wishes set approved = p_approved where id = p_id;
  end if;
end $$;

revoke all on function private.check_admin(text) from public, anon, authenticated;
revoke all on function public.submit_rsvp(text, text, int, text, jsonb) from public;
revoke all on function public.submit_wish(text, text) from public;
revoke all on function public.admin_overview(text) from public;
revoke all on function public.admin_set_wish(text, uuid, boolean, boolean) from public;
grant execute on function public.submit_rsvp(text, text, int, text, jsonb) to anon, authenticated;
grant execute on function public.submit_wish(text, text) to anon, authenticated;
grant execute on function public.admin_overview(text) to anon, authenticated;
grant execute on function public.admin_set_wish(text, uuid, boolean, boolean) to anon, authenticated;
