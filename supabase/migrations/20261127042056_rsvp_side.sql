alter table public.rsvps add column side text not null default 'groom' check (side in ('groom','bride'));

drop function public.submit_rsvp(text, text, int, text, jsonb);

create or replace function public.submit_rsvp(
  p_full_name text, p_phone text, p_party_size int, p_message text, p_responses jsonb, p_side text default 'groom'
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_phone text := regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g');
  v_side text := case when p_side = 'bride' then 'bride' else 'groom' end;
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

  insert into public.rsvps (full_name, phone, party_size, message, side)
  values (trim(p_full_name), v_phone, p_party_size, nullif(trim(coalesce(p_message, '')), ''), v_side)
  on conflict (phone) do update set
    full_name = excluded.full_name,
    party_size = excluded.party_size,
    message = excluded.message,
    side = excluded.side,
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

revoke all on function public.submit_rsvp(text, text, int, text, jsonb, text) from public;
grant execute on function public.submit_rsvp(text, text, int, text, jsonb, text) to anon, authenticated;

create or replace function public.admin_overview(p_secret text) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_admin(p_secret);
  return jsonb_build_object(
    'rsvps', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', r.id, 'full_name', r.full_name, 'phone', r.phone, 'party_size', r.party_size,
        'message', r.message, 'side', r.side, 'created_at', r.created_at, 'updated_at', r.updated_at,
        'responses', coalesce((select jsonb_object_agg(re.event_slug, re.status)
                               from public.rsvp_events re where re.rsvp_id = r.id), '{}'::jsonb)
      ) order by r.updated_at desc) from public.rsvps r), '[]'::jsonb),
    'wishes', coalesce((
      select jsonb_agg(to_jsonb(w) order by w.created_at desc) from public.wishes w), '[]'::jsonb)
  );
end $$;
