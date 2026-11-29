-- A save that loses a race is normal (two browsers acting at the same moment); the table server just retries.
-- Until now poker_commit raised an error for it, and Postgres wrote every one of those to its log, statement and
-- all. On 2026-11-28 the old project's log files grew to 3 GB and its API services never came back.
-- Now a lost race returns 0 (versions start at 1, so 0 never means a real save) and nothing is logged.
-- The five-argument version from 0001/0002 is gone: the table server only calls the six-argument one.

drop function if exists public.poker_commit(uuid, integer, jsonb, jsonb, text);

create or replace function public.poker_commit(p_room uuid, p_version integer, p_state jsonb, p_public jsonb, p_status text, p_cast jsonb)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v integer;
begin
  update public.poker_rooms
     set public_state = p_public,
         status       = p_status,
         version      = version + 1,
         updated_at   = now(),
         closed_at    = case when p_status = 'closed' then coalesce(closed_at, now()) else closed_at end
   where id = p_room and version = p_version
  returning version into v;
  if v is null then
    return 0;
  end if;
  update public.poker_secrets set state = p_state where room_id = p_room;
  -- A failed message must never undo a move: browsers also poll, so they catch up anyway.
  begin
    perform realtime.send(coalesce(p_cast, '{}'::jsonb) || jsonb_build_object('v', v), 'update', 'room-' || p_room::text, false);
  exception when others then
    null;
  end;
  return v;
end $$;

revoke all on function public.poker_commit(uuid, integer, jsonb, jsonb, text, jsonb) from public, anon, authenticated;
grant execute on function public.poker_commit(uuid, integer, jsonb, jsonb, text, jsonb) to service_role;
