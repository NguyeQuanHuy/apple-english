-- Apple English: daily limit for the AI chat and grammar check.
-- One row per learner per day. The browser can only go through take_ai_turn(), never touch the table.

create table if not exists public.apple_english_ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null,
  used    integer not null default 0,
  primary key (user_id, day)
);
create index if not exists apple_english_ai_usage_day_idx on public.apple_english_ai_usage (day);

alter table public.apple_english_ai_usage enable row level security;
revoke all on public.apple_english_ai_usage from anon, authenticated;

-- Uses up one turn. Returns turns left today, -1 = this learner is out, -2 = the whole site is out.
create or replace function public.take_ai_turn()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  per_user constant integer := 30;    -- turns per learner per day
  per_site constant integer := 1000;  -- turns for everyone together per day
  uid   uuid := auth.uid();
  today date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  n     integer;
begin
  if uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if (select coalesce(sum(u.used), 0) from public.apple_english_ai_usage u where u.day = today) >= per_site then
    return -2;
  end if;
  insert into public.apple_english_ai_usage as u (user_id, day, used)
  values (uid, today, 1)
  on conflict (user_id, day) do update set used = u.used + 1 where u.used < per_user
  returning u.used into n;
  if n is null then
    return -1;
  end if;
  return per_user - n;
end;
$$;

revoke all on function public.take_ai_turn() from public, anon;
grant execute on function public.take_ai_turn() to authenticated;
