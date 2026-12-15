-- Kurzgeschichten-Adventure „Halb drei – Die Akte Brot“ (deutsch/kurzgeschichte/) – Projekt pags-lernplaner, eingerichtet am 15.12.2026
-- Schüler: frei gewählter Benutzername + Kennwort (nur als bcrypt-Hash), Klasse optional.
-- "data" = { auto:{ts,label,state}, slots:{1..3:{ts,label,state}}, fortschritt:{kapitel,seiten,punkte,max,spielzeit,uhr,fertig,ort,reflexion,zuletzt} }
-- Tabelle per RLS komplett gesperrt; Zugriff nur über die Funktionen (Migration „kurzgeschichte_adventure“).
create table public.kg_spieler (
  id uuid primary key default gen_random_uuid(),
  benutzer text not null check (char_length(benutzer) between 3 and 30),
  benutzer_key text generated always as (lower(benutzer)) stored unique,
  klasse text check (klasse is null or char_length(klasse) <= 10),
  pin_hash text not null,
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 300000),
  fehlversuche smallint not null default 0,
  gesperrt_bis timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.kg_spieler enable row level security;
revoke all on public.kg_spieler from anon, authenticated;

create or replace function public.kg_pin_check(p_id uuid, p_pin text) returns text language plpgsql security definer set search_path to '' as $f$
declare r public.kg_spieler;
begin
  select * into r from public.kg_spieler where id = p_id for update;
  if not found then return 'unbekannt'; end if;
  if r.gesperrt_bis is not null and r.gesperrt_bis > now() then return 'gesperrt'; end if;
  if r.pin_hash = extensions.crypt(coalesce(p_pin, ''), r.pin_hash) then
    if r.fehlversuche <> 0 or r.gesperrt_bis is not null then update public.kg_spieler set fehlversuche = 0, gesperrt_bis = null where id = p_id; end if;
    return 'ok';
  end if;
  update public.kg_spieler set fehlversuche = case when r.fehlversuche >= 7 then 0 else r.fehlversuche + 1 end,
         gesperrt_bis = case when r.fehlversuche >= 7 then now() + interval '10 minutes' else null end where id = p_id;
  return 'pin';
end $f$;

create or replace function public.kg_anmelden(p_benutzer text, p_pin text, p_neu boolean default false, p_klasse text default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare n text := trim(regexp_replace(coalesce(p_benutzer, ''), '\s+', ' ', 'g')); v_id uuid; s text; r public.kg_spieler;
begin
  if char_length(n) < 3 or char_length(n) > 30 or char_length(coalesce(p_pin, '')) < 4 or char_length(p_pin) > 40 then return jsonb_build_object('ok', false, 'grund', 'eingabe'); end if;
  select id into v_id from public.kg_spieler where benutzer_key = lower(n);
  if p_neu then
    if v_id is not null then return jsonb_build_object('ok', false, 'grund', 'vergeben'); end if;
    if (select count(*) from public.kg_spieler) >= 600 then return jsonb_build_object('ok', false, 'grund', 'voll'); end if;
    insert into public.kg_spieler (benutzer, klasse, pin_hash) values (n, nullif(left(trim(coalesce(p_klasse, '')), 10), ''), extensions.crypt(p_pin, extensions.gen_salt('bf', 8))) returning * into r;
  else
    if v_id is null then return jsonb_build_object('ok', false, 'grund', 'unbekannt'); end if;
    s := public.kg_pin_check(v_id, p_pin);
    if s <> 'ok' then return jsonb_build_object('ok', false, 'grund', s); end if;
    select * into r from public.kg_spieler where id = v_id;
  end if;
  return jsonb_build_object('ok', true, 'id', r.id, 'benutzer', r.benutzer, 'klasse', r.klasse, 'data', r.data, 'updated_at', r.updated_at);
end $f$;

create or replace function public.kg_speichern(p_id uuid, p_pin text, p_data jsonb) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s text; r public.kg_spieler;
begin
  s := public.kg_pin_check(p_id, p_pin);
  if s <> 'ok' then return jsonb_build_object('ok', false, 'grund', s); end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or pg_column_size(p_data) >= 300000 then return jsonb_build_object('ok', false, 'grund', 'zugross'); end if;
  update public.kg_spieler set data = p_data, updated_at = now() where id = p_id returning * into r;
  return jsonb_build_object('ok', true, 'updated_at', r.updated_at);
end $f$;

create or replace function public.kg_liste(schluessel text) returns table(id uuid, benutzer text, klasse text, data jsonb, created_at timestamptz, updated_at timestamptz) language plpgsql stable security definer set search_path to '' as $f$
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  return query select k.id, k.benutzer, k.klasse, k.data, k.created_at, k.updated_at from public.kg_spieler k order by k.klasse nulls last, k.benutzer_key;
end $f$;

create or replace function public.kg_pin_neu(schluessel text, eintrag uuid, neue_pin text) returns boolean language plpgsql security definer set search_path to '' as $f$
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  if char_length(coalesce(neue_pin, '')) < 4 or char_length(neue_pin) > 40 then return false; end if;
  update public.kg_spieler set pin_hash = extensions.crypt(neue_pin, extensions.gen_salt('bf', 8)), fehlversuche = 0, gesperrt_bis = null where id = eintrag;
  return found;
end $f$;

create or replace function public.kg_loeschen(schluessel text, eintrag uuid) returns boolean language plpgsql security definer set search_path to '' as $f$
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  delete from public.kg_spieler where id = eintrag;
  return found;
end $f$;

revoke all on function public.kg_pin_check(uuid, text) from public, anon, authenticated;
grant execute on function public.kg_anmelden(text, text, boolean, text), public.kg_speichern(uuid, text, jsonb), public.kg_liste(text), public.kg_pin_neu(text, uuid, text), public.kg_loeschen(text, uuid) to anon, authenticated;
