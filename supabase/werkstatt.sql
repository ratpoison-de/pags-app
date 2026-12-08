-- Prompt-Werkstatt (werkstatt/) – Workshop zum Leitfaden „Claude im Schulalltag“ – Projekt pags-lernplaner, eingerichtet am 08.12.2026
-- Lehrkräfte: frei gewählter Benutzername + Kennwort (nur als bcrypt-Hash). Kein Klarname nötig.
-- "data" = { state:{cur,path,done,w,t}, fortschritt:{stationen,erledigt,pfad,zuletzt} }
-- Tabelle per RLS komplett gesperrt; Zugriff nur über die Funktionen (Migration „prompt_werkstatt“).
create table if not exists public.werkstatt_teilnehmer (
  id uuid primary key default gen_random_uuid(),
  benutzer text not null check (char_length(benutzer) between 3 and 30),
  benutzer_key text generated always as (lower(benutzer)) stored unique,
  pin_hash text not null,
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 200000),
  fehlversuche smallint not null default 0,
  gesperrt_bis timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.werkstatt_teilnehmer enable row level security;
revoke all on public.werkstatt_teilnehmer from anon, authenticated;

-- intern: Kennwort prüfen, 8 Fehlversuche = 10 Minuten Sperre
create or replace function public.werkstatt_pin_check(p_id uuid, p_pin text)
returns text language plpgsql security definer set search_path to '' as $$
declare r public.werkstatt_teilnehmer;
begin
  select * into r from public.werkstatt_teilnehmer where id = p_id for update;
  if not found then return 'unbekannt'; end if;
  if r.gesperrt_bis is not null and r.gesperrt_bis > now() then return 'gesperrt'; end if;
  if r.pin_hash = extensions.crypt(coalesce(p_pin, ''), r.pin_hash) then
    if r.fehlversuche <> 0 or r.gesperrt_bis is not null then
      update public.werkstatt_teilnehmer set fehlversuche = 0, gesperrt_bis = null where id = p_id;
    end if;
    return 'ok';
  end if;
  update public.werkstatt_teilnehmer
     set fehlversuche = case when r.fehlversuche >= 7 then 0 else r.fehlversuche + 1 end,
         gesperrt_bis = case when r.fehlversuche >= 7 then now() + interval '10 minutes' else null end
   where id = p_id;
  return 'pin';
end $$;
revoke all on function public.werkstatt_pin_check(uuid, text) from public, anon, authenticated;

-- werkstatt_anmelden(p_benutzer, p_pin, p_neu) -> {ok, id, benutzer, data, updated_at} | {ok:false, grund}
create or replace function public.werkstatt_anmelden(p_benutzer text, p_pin text, p_neu boolean default false)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare n text := trim(regexp_replace(coalesce(p_benutzer, ''), '\s+', ' ', 'g'));
        v_id uuid; s text; r public.werkstatt_teilnehmer;
begin
  if char_length(n) < 3 or char_length(n) > 30
     or char_length(coalesce(p_pin, '')) < 4 or char_length(p_pin) > 40 then
    return jsonb_build_object('ok', false, 'grund', 'eingabe');
  end if;
  select id into v_id from public.werkstatt_teilnehmer where benutzer_key = lower(n);
  if p_neu then
    if v_id is not null then return jsonb_build_object('ok', false, 'grund', 'vergeben'); end if;
    if (select count(*) from public.werkstatt_teilnehmer) >= 300 then return jsonb_build_object('ok', false, 'grund', 'voll'); end if;
    insert into public.werkstatt_teilnehmer (benutzer, pin_hash)
      values (n, extensions.crypt(p_pin, extensions.gen_salt('bf', 8))) returning * into r;
  else
    if v_id is null then return jsonb_build_object('ok', false, 'grund', 'unbekannt'); end if;
    s := public.werkstatt_pin_check(v_id, p_pin);
    if s <> 'ok' then return jsonb_build_object('ok', false, 'grund', s); end if;
    select * into r from public.werkstatt_teilnehmer where id = v_id;
  end if;
  return jsonb_build_object('ok', true, 'id', r.id, 'benutzer', r.benutzer, 'data', r.data, 'updated_at', r.updated_at);
end $$;

-- werkstatt_speichern(p_id, p_pin, p_data) -> {ok, updated_at}
create or replace function public.werkstatt_speichern(p_id uuid, p_pin text, p_data jsonb)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare s text; r public.werkstatt_teilnehmer;
begin
  s := public.werkstatt_pin_check(p_id, p_pin);
  if s <> 'ok' then return jsonb_build_object('ok', false, 'grund', s); end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or pg_column_size(p_data) >= 200000 then
    return jsonb_build_object('ok', false, 'grund', 'zugross');
  end if;
  update public.werkstatt_teilnehmer set data = p_data, updated_at = now() where id = p_id returning * into r;
  return jsonb_build_object('ok', true, 'updated_at', r.updated_at);
end $$;

-- Moderation (Hauptschlüssel, umfrage_lehrer_ok): nur Fortschritt, keine Inhalte
create or replace function public.werkstatt_liste(schluessel text)
returns table(id uuid, benutzer text, fortschritt jsonb, created_at timestamptz, updated_at timestamptz)
language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  return query select w.id, w.benutzer, coalesce(w.data->'fortschritt', '{}'::jsonb), w.created_at, w.updated_at
    from public.werkstatt_teilnehmer w order by w.updated_at desc;
end $$;

create or replace function public.werkstatt_pin_neu(schluessel text, eintrag uuid, neue_pin text)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  if char_length(coalesce(neue_pin, '')) < 4 or char_length(neue_pin) > 40 then raise exception 'Kennwort: 4 bis 40 Zeichen'; end if;
  update public.werkstatt_teilnehmer set pin_hash = extensions.crypt(neue_pin, extensions.gen_salt('bf', 8)), fehlversuche = 0, gesperrt_bis = null where id = eintrag;
  return found;
end $$;

create or replace function public.werkstatt_loeschen(schluessel text, eintrag uuid)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  delete from public.werkstatt_teilnehmer where id = eintrag;
  return found;
end $$;

grant execute on function public.werkstatt_anmelden(text, text, boolean) to anon, authenticated;
grant execute on function public.werkstatt_speichern(uuid, text, jsonb) to anon, authenticated;
grant execute on function public.werkstatt_liste(text) to anon, authenticated;
grant execute on function public.werkstatt_pin_neu(text, uuid, text) to anon, authenticated;
grant execute on function public.werkstatt_loeschen(text, uuid) to anon, authenticated;
