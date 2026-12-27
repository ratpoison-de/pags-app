-- Werwolf zu viert (werwolf/). Vier Handys, ein Raumcode, die App ist der Erzähler.
-- Tabellen ohne Policies: Browser kommen nur über die Funktionen ww_neu, ww_beitreten,
-- ww_uebernehmen, ww_stand und ww_tun heran. ww_sicht gibt jedem nur, was er wissen darf.

create table if not exists public.ww_raum (
  code text primary key,
  fest boolean not null default false,            -- feste Räume werden geleert statt gelöscht
  phase text not null default 'lobby'
    check (phase in ('lobby','rolle','nacht','hexe','tag','wahl','jaeger','urteil','ende')),
  runde int not null default 0,
  v bigint not null default 1,
  vierte text not null default 'zufall' check (vierte in ('dorf','jaeger','zufall')),
  redezeit int not null default 180 check (redezeit in (120,180,300)),
  seit timestamptz not null default now(),
  bis timestamptz,
  opfer int, gift int, geheilt boolean not null default false,
  trank boolean not null default true,            -- ein Trank je Spiel: heilen oder vergiften
  danach text,
  meldung jsonb not null default '[]',
  chronik jsonb not null default '[]',
  sieger text,
  letzte timestamptz not null default now()
);

create table if not exists public.ww_spieler (
  raum text not null references public.ww_raum(code) on delete cascade,
  platz int not null check (platz between 1 and 4),
  token uuid not null default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 10),
  rolle text check (rolle in ('wolf','seherin','hexe','dorf','jaeger')),
  lebt boolean not null default true,
  ziel int,
  wahl text,
  bereit boolean not null default false,
  info jsonb not null default '[]',
  siege int not null default 0,
  gesehen timestamptz not null default now(),
  primary key (raum, platz)
);

alter table public.ww_raum enable row level security;
alter table public.ww_spieler enable row level security;
revoke all on public.ww_raum, public.ww_spieler from anon, authenticated;

-- ---------- intern ----------

create or replace function public.ww_i_phase(p_code text, p_phase text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  update ww_spieler set ziel = null, wahl = null, bereit = false where raum = p_code;
  update ww_raum set phase = p_phase, seit = now(), v = v + 1, letzte = now(),
    bis = case when p_phase = 'tag' then now() + make_interval(secs => redezeit) end
  where code = p_code;
end $$;

create or replace function public.ww_i_notiz(p_code text, p_was jsonb) returns void
language sql security definer set search_path = public, pg_temp as $$
  update ww_raum set chronik = chronik || jsonb_build_array(p_was || jsonb_build_object('r', runde)) where code = p_code;
$$;

create or replace function public.ww_i_tod(p_code text, p_platz int, p_art text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare r text;
begin
  update ww_spieler set lebt = false where raum = p_code and platz = p_platz and lebt returning rolle into r;
  if r is null then return; end if;
  update ww_raum set meldung = meldung || jsonb_build_array(
    jsonb_build_object('t','tod','platz',p_platz,'rolle',r,'art',p_art)) where code = p_code;
end $$;

-- Prüft den Sieg; true = Spiel ist vorbei. Steht der Wolf nur noch einem Menschen gegenüber, gewinnt er.
create or replace function public.ww_i_sieg(p_code text) returns boolean
language plpgsql security definer set search_path = public, pg_temp as $$
declare s text;
begin
  if not exists (select 1 from ww_spieler where raum = p_code and lebt and rolle = 'wolf') then s := 'dorf';
  elsif (select count(*) from ww_spieler where raum = p_code and lebt) <= 2 then s := 'wolf';
  else return false; end if;
  update ww_raum set sieger = s where code = p_code;
  update ww_spieler set siege = siege + 1 where raum = p_code and ((rolle = 'wolf') = (s = 'wolf'));
  perform ww_i_phase(p_code, 'ende');
  return true;
end $$;

-- Nach Todesfällen: erst der Jäger, dann die Siegprüfung, dann weiter.
create or replace function public.ww_i_nach_tod(p_code text, p_danach text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare m jsonb;
begin
  select meldung into m from ww_raum where code = p_code;
  if m @> '[{"t":"tod","rolle":"jaeger"}]'
     and exists (select 1 from ww_spieler where raum = p_code and lebt and rolle = 'wolf') then
    update ww_raum set danach = p_danach where code = p_code;
    perform ww_i_phase(p_code, 'jaeger');
  elsif not ww_i_sieg(p_code) then
    perform ww_i_phase(p_code, p_danach);
  end if;
end $$;

create or replace function public.ww_i_morgen(p_code text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare r ww_raum;
begin
  select * into r from ww_raum where code = p_code;
  update ww_raum set meldung = '[]' where code = p_code;
  if r.opfer is not null and not r.geheilt then perform ww_i_tod(p_code, r.opfer, 'nacht'); end if;
  if r.gift is not null then perform ww_i_tod(p_code, r.gift, 'nacht'); end if;
  update ww_raum set meldung = jsonb_build_array(jsonb_build_object('t', case when runde = 1 then 'erste' else 'ruhig' end))
    where code = p_code and meldung = '[]';
  perform ww_i_nach_tod(p_code, 'tag');
end $$;

-- Rückt weiter, sobald alle Beteiligten fertig sind. Der Aufrufer hält die Zeilensperre auf ww_raum.
create or replace function public.ww_i_weiter(p_code text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare r ww_raum; w int; stimmen jsonb; top int; n int; gleich int;
begin
  select * into r from ww_raum where code = p_code;
  if r.phase in ('lobby','ende') then return; end if;
  if r.phase = 'jaeger' then
    if exists (select 1 from ww_spieler where raum = p_code and rolle = 'jaeger' and not bereit) then return; end if;
  elsif not (r.phase = 'tag' and r.bis <= now())
    and exists (select 1 from ww_spieler where raum = p_code and lebt and not bereit) then return;
  end if;

  if r.phase = 'rolle' then
    update ww_raum set runde = 1 where code = p_code;
    perform ww_i_phase(p_code, 'nacht');

  elsif r.phase = 'nacht' then
    select ziel into w from ww_spieler where raum = p_code and rolle = 'wolf' and lebt;
    -- In der ersten Nacht stirbt niemand, damit alle vier mindestens einen Tag mitspielen.
    update ww_raum set opfer = case when runde >= 2 then w end, gift = null, geheilt = false where code = p_code;
    if r.runde >= 2 and w is not null then perform ww_i_notiz(p_code, jsonb_build_object('t','wolf','ziel',w)); end if;
    if r.runde >= 2 and exists (select 1 from ww_spieler where raum = p_code and rolle = 'hexe' and lebt) then
      perform ww_i_phase(p_code, 'hexe');
    else
      perform ww_i_morgen(p_code);
    end if;

  elsif r.phase = 'hexe' then
    perform ww_i_morgen(p_code);

  elsif r.phase = 'tag' then
    perform ww_i_phase(p_code, 'wahl');

  elsif r.phase = 'wahl' then
    select coalesce(jsonb_agg(jsonb_build_object('von', platz, 'fuer', coalesce(ziel, 0)) order by platz), '[]')
      into stimmen from ww_spieler where raum = p_code and lebt;
    select ziel, count(*) into top, n from ww_spieler
      where raum = p_code and lebt and ziel > 0 group by ziel order by count(*) desc, ziel limit 1;
    select count(*) into gleich from (select 1 from ww_spieler
      where raum = p_code and lebt and ziel > 0 group by ziel having count(*) = n) x;
    update ww_raum set meldung = jsonb_build_array(jsonb_build_object('t','stimmen','liste',stimmen)) where code = p_code;
    perform ww_i_notiz(p_code, jsonb_build_object('t','stimmen','liste',stimmen));
    if n >= 2 and gleich = 1 then
      perform ww_i_tod(p_code, top, 'wahl');
    else
      update ww_raum set meldung = meldung || '[{"t":"keiner"}]' where code = p_code;
    end if;
    perform ww_i_nach_tod(p_code, 'urteil');

  elsif r.phase = 'jaeger' then
    select ziel into w from ww_spieler where raum = p_code and rolle = 'jaeger';
    if w is not null then
      perform ww_i_tod(p_code, w, 'schuss');
      perform ww_i_notiz(p_code, jsonb_build_object('t','schuss','ziel',w));
    end if;
    if not ww_i_sieg(p_code) then perform ww_i_phase(p_code, r.danach); end if;

  elsif r.phase = 'urteil' then
    update ww_raum set runde = runde + 1, meldung = '[]' where code = p_code;
    perform ww_i_phase(p_code, 'nacht');
  end if;
end $$;

create or replace function public.ww_i_start(p_code text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare v4 text;
begin
  if (select count(*) from ww_spieler where raum = p_code) <> 4 then return; end if;
  select case vierte when 'zufall' then (case when get_byte(uuid_send(gen_random_uuid()), 0) < 128 then 'dorf' else 'jaeger' end) else vierte end
    into v4 from ww_raum where code = p_code;
  update ww_spieler s set rolle = z.rolle, lebt = true, info = '[]'
  from (select platz, (array['wolf','seherin','hexe',v4])[row_number() over (order by gen_random_uuid())] as rolle
        from ww_spieler where raum = p_code) z
  where s.raum = p_code and s.platz = z.platz;
  update ww_raum set runde = 0, opfer = null, gift = null, geheilt = false, trank = true,
    danach = null, meldung = '[]', chronik = '[]', sieger = null where code = p_code;
  perform ww_i_phase(p_code, 'rolle');
end $$;

create or replace function public.ww_i_lobby(p_code text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  update ww_spieler set rolle = null, lebt = true, info = '[]' where raum = p_code;
  update ww_raum set runde = 0, opfer = null, gift = null, meldung = '[]', chronik = '[]', sieger = null where code = p_code;
  perform ww_i_phase(p_code, 'lobby');
end $$;

-- Was Platz p_platz sehen darf.
create or replace function public.ww_sicht(p_code text, p_platz int) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare r ww_raum; i ww_spieler; alles boolean;
begin
  select * into r from ww_raum where code = p_code;
  select * into i from ww_spieler where raum = p_code and platz = p_platz;
  -- Geister kennen alle Rollen; der Jäger erst, nachdem er geschossen hat.
  alles := r.phase = 'ende' or (not i.lebt and not (r.phase = 'jaeger' and i.rolle = 'jaeger'));
  return jsonb_build_object(
    'v', r.v, 'code', r.code, 'phase', r.phase, 'runde', r.runde, 'vierte', r.vierte, 'redezeit', r.redezeit,
    'rest', case when r.bis is not null then greatest(0, ceil(extract(epoch from r.bis - now()))) end,
    'alter', floor(extract(epoch from now() - r.seit)),
    'meldung', r.meldung, 'sieger', r.sieger,
    'chronik', case when r.phase = 'ende' then r.chronik end,
    'fertig', (select count(*) from ww_spieler where raum = p_code and lebt and bereit),
    'ich', jsonb_build_object('platz', i.platz, 'name', i.name, 'rolle', i.rolle, 'lebt', i.lebt,
      'ziel', i.ziel, 'wahl', i.wahl, 'bereit', i.bereit, 'info', i.info,
      'hexe', case when i.rolle = 'hexe' then jsonb_build_object('trank', r.trank,
        'opfer', case when r.phase = 'hexe' and i.lebt then r.opfer end) end),
    'spieler', (select jsonb_agg(jsonb_build_object('platz', s.platz, 'name', s.name, 'lebt', s.lebt, 'siege', s.siege,
        'online', s.gesehen > now() - interval '25 seconds',
        'rolle', case when alles or not s.lebt then s.rolle end) order by s.platz)
      from ww_spieler s where s.raum = p_code));
end $$;

-- ---------- von außen aufrufbar ----------

create or replace function public.ww_neu() returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare c text; a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ'; b bytea;
begin
  delete from ww_raum where not fest and letzte < now() - interval '12 hours';
  delete from ww_spieler s using ww_raum r where r.code = s.raum and r.fest and r.letzte < now() - interval '12 hours';
  if (select count(*) from ww_raum) >= 300 then return jsonb_build_object('fehler','ausgebucht'); end if;
  loop
    b := uuid_send(gen_random_uuid());
    select string_agg(substr(a, 1 + get_byte(b, x) % 24, 1), '') into c from generate_series(0, 4) x;
    begin
      insert into ww_raum(code) values (c);
      return jsonb_build_object('code', c);
    exception when unique_violation then null;
    end;
  end loop;
end $$;

create or replace function public.ww_beitreten(p_code text, p_name text) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare r ww_raum; n text; pl int; t uuid; frei jsonb;
begin
  n := left(btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')), 10);
  if n = '' then return jsonb_build_object('fehler','name_leer'); end if;
  select * into r from ww_raum where code = upper(btrim(p_code)) for update;
  if not found then return jsonb_build_object('fehler','raum'); end if;
  if r.letzte < now() - interval '3 hours' then
    delete from ww_spieler where raum = r.code;
    perform ww_i_lobby(r.code);
    r.phase := 'lobby';
  end if;
  if r.phase = 'lobby' then
    -- Dieselbe Person, anderer Browser: alten Platz weiterbenutzen.
    update ww_spieler set token = gen_random_uuid(), gesehen = now()
      where raum = r.code and lower(name) = lower(n) and gesehen < now() - interval '15 seconds'
      returning token, platz into t, pl;
    if t is null then
      if exists (select 1 from ww_spieler where raum = r.code and lower(name) = lower(n)) then
        return jsonb_build_object('fehler','name_belegt'); end if;
      select x into pl from generate_series(1, 4) x
        where not exists (select 1 from ww_spieler where raum = r.code and platz = x) order by x limit 1;
      if pl is not null then
        insert into ww_spieler(raum, platz, name) values (r.code, pl, n) returning token into t;
      end if;
    end if;
    if t is not null then
      update ww_raum set v = v + 1, letzte = now() where code = r.code;
      return jsonb_build_object('code', r.code, 'token', t);
    end if;
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('platz', platz, 'name', name) order by platz), '[]') into frei
    from ww_spieler where raum = r.code and gesehen < now() - interval '25 seconds';
  return jsonb_build_object('fehler', 'voll', 'frei', frei);
end $$;

-- Rückkehr mit einem anderen Gerät oder Browser: nur auf einen Platz, der gerade offline ist.
create or replace function public.ww_uebernehmen(p_code text, p_platz int, p_name text) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare r ww_raum; t uuid; n text := left(btrim(coalesce(p_name, '')), 10);
begin
  select * into r from ww_raum where code = upper(btrim(p_code)) for update;
  if not found then return jsonb_build_object('fehler','raum'); end if;
  update ww_spieler s set token = gen_random_uuid(), gesehen = now(),
      name = case when r.phase = 'lobby' and n <> '' and not exists
        (select 1 from ww_spieler o where o.raum = r.code and o.platz <> p_platz and lower(o.name) = lower(n)) then n else s.name end
    where s.raum = r.code and s.platz = p_platz and s.gesehen < now() - interval '25 seconds'
    returning s.token into t;
  if t is null then return jsonb_build_object('fehler','belegt'); end if;
  update ww_raum set v = v + 1, letzte = now() where code = r.code;
  return jsonb_build_object('code', r.code, 'token', t);
end $$;

create or replace function public.ww_stand(p_code text, p_token uuid, p_v bigint default 0) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare i ww_spieler; r ww_raum;
begin
  select * into i from ww_spieler where raum = p_code and token = p_token;
  if not found then return jsonb_build_object('fehler','weg'); end if;
  if i.gesehen < now() - interval '8 seconds' then
    update ww_spieler set gesehen = now() where raum = p_code and platz = i.platz;
  end if;
  select * into r from ww_raum where code = p_code;
  if r.phase = 'tag' and r.bis <= now() then
    select * into r from ww_raum where code = p_code for update;
    if r.phase = 'tag' and r.bis <= now() then perform ww_i_weiter(p_code); end if;
    select * into r from ww_raum where code = p_code;
  end if;
  if r.v = p_v then
    return jsonb_build_object('v', r.v, 'online', (select jsonb_agg(platz order by platz) from ww_spieler
      where raum = p_code and gesehen > now() - interval '25 seconds'));
  end if;
  return ww_sicht(p_code, i.platz);
end $$;

create or replace function public.ww_tun(p_code text, p_token uuid, p_phase text, p_runde int, p_a text,
  p_ziel int default null, p_wahl text default null) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare i ww_spieler; r ww_raum; gut boolean;
begin
  select * into r from ww_raum where code = p_code for update;
  select * into i from ww_spieler where raum = p_code and token = p_token;
  if i.platz is null then return jsonb_build_object('fehler','weg'); end if;
  -- Verspätete Taps aus einer schon beendeten Phase verfallen.
  if r.phase <> p_phase or r.runde <> p_runde then return ww_sicht(p_code, i.platz); end if;
  -- Ein Ziel muss leben und jemand anderes sein.
  gut := exists (select 1 from ww_spieler where raum = p_code and platz = p_ziel and lebt and platz <> i.platz);

  if p_a = 'lobby' and r.phase <> 'lobby' then
    perform ww_i_lobby(p_code);

  elsif p_a = 'start' and r.phase in ('lobby','ende') then
    perform ww_i_start(p_code);

  elsif r.phase = 'lobby' then
    if p_a = 'vierte' and p_wahl in ('dorf','jaeger','zufall') then
      update ww_raum set vierte = p_wahl where code = p_code;
    elsif p_a = 'redezeit' and p_ziel in (120,180,300) then
      update ww_raum set redezeit = p_ziel where code = p_code;
    elsif p_a = 'raus' then
      delete from ww_spieler where raum = p_code and platz = p_ziel
        and (platz = i.platz or gesehen < now() - interval '25 seconds');
    end if;
    update ww_raum set v = v + 1, letzte = now() where code = p_code;
    if p_a = 'raus' and p_ziel = i.platz then return jsonb_build_object('fehler','weg'); end if;

  elsif p_a = 'ohne' and r.phase not in ('ende','tag') and r.seit < now() - interval '60 seconds' then
    -- Jemand ist weg: ohne dessen Zug weiterspielen.
    update ww_spieler set bereit = true where raum = p_code;
    perform ww_i_weiter(p_code);

  elsif i.bereit or (not i.lebt and not (r.phase = 'jaeger' and i.rolle = 'jaeger')) then
    null;

  elsif r.phase in ('rolle','tag','urteil') and p_a = 'bereit' then
    update ww_spieler set bereit = true where raum = p_code and platz = i.platz;
    update ww_raum set v = v + 1, letzte = now() where code = p_code;
    perform ww_i_weiter(p_code);

  elsif r.phase = 'nacht' and p_a = 'ziel' and gut and i.ziel is null then
    update ww_spieler set ziel = p_ziel where raum = p_code and platz = i.platz;
    if i.rolle = 'seherin' then
      gut := (select rolle = 'wolf' from ww_spieler where raum = p_code and platz = p_ziel);
      update ww_spieler set info = info || jsonb_build_array(jsonb_build_object('platz', p_ziel, 'wolf', gut, 'r', r.runde))
        where raum = p_code and platz = i.platz;
      perform ww_i_notiz(p_code, jsonb_build_object('t','seherin','ziel',p_ziel,'wolf',gut));
    elsif i.rolle <> 'wolf' then
      perform ww_i_notiz(p_code, jsonb_build_object('t','verdacht','von',i.platz,'ziel',p_ziel));
    end if;
    update ww_raum set v = v + 1, letzte = now() where code = p_code;

  elsif r.phase = 'nacht' and p_a = 'bereit' and i.ziel is not null then
    update ww_spieler set bereit = true where raum = p_code and platz = i.platz;
    update ww_raum set v = v + 1 where code = p_code;
    perform ww_i_weiter(p_code);

  elsif r.phase = 'hexe' and p_a = 'trank' then
    if i.rolle = 'hexe' then
      if p_wahl = 'heil' and r.trank and r.opfer is not null then
        update ww_raum set geheilt = true, trank = false where code = p_code;
        perform ww_i_notiz(p_code, jsonb_build_object('t','heil','ziel',r.opfer));
      elsif p_wahl = 'gift' and r.trank and gut and p_ziel is distinct from r.opfer then
        update ww_raum set gift = p_ziel, trank = false where code = p_code;
        perform ww_i_notiz(p_code, jsonb_build_object('t','gift','ziel',p_ziel));
      elsif p_wahl is distinct from 'nichts' then
        return ww_sicht(p_code, i.platz);
      end if;
    end if;
    update ww_spieler set bereit = true, wahl = left(p_wahl, 10) where raum = p_code and platz = i.platz;
    update ww_raum set v = v + 1, letzte = now() where code = p_code;
    perform ww_i_weiter(p_code);

  elsif r.phase = 'wahl' and p_a = 'stimme' and (gut or p_ziel = 0) then
    update ww_spieler set ziel = p_ziel, bereit = true where raum = p_code and platz = i.platz;
    update ww_raum set v = v + 1, letzte = now() where code = p_code;
    perform ww_i_weiter(p_code);

  elsif r.phase = 'jaeger' and p_a = 'schuss' and i.rolle = 'jaeger' and gut then
    update ww_spieler set ziel = p_ziel, bereit = true where raum = p_code and platz = i.platz;
    perform ww_i_weiter(p_code);
  end if;
  return ww_sicht(p_code, i.platz);
end $$;

-- Rechte: interne Funktionen sperren, nur die fünf äußeren freigeben.
revoke execute on function public.ww_i_phase(text,text), public.ww_i_notiz(text,jsonb), public.ww_i_tod(text,int,text),
  public.ww_i_sieg(text), public.ww_i_nach_tod(text,text), public.ww_i_morgen(text), public.ww_i_weiter(text),
  public.ww_i_start(text), public.ww_i_lobby(text), public.ww_sicht(text,int),
  public.ww_neu(), public.ww_beitreten(text,text), public.ww_uebernehmen(text,int,text),
  public.ww_stand(text,uuid,bigint), public.ww_tun(text,uuid,text,int,text,int,text)
  from public, anon, authenticated;
grant execute on function public.ww_neu(), public.ww_beitreten(text,text), public.ww_uebernehmen(text,int,text),
  public.ww_stand(text,uuid,bigint), public.ww_tun(text,uuid,text,int,text,int,text) to anon, authenticated;
