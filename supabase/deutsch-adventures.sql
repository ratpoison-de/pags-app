-- Deutsch-Adventures der Klasse 9a (deutsch/eroerterung, deutsch/lyrik, deutsch/lektuere) – Projekt pags-lernplaner, eingerichtet am 24.12.2026
-- Konten: dieselben wie beim Kurzgeschichten-Adventure (public.kg_spieler, siehe kurzgeschichte.sql). Ein Zugang gilt für alle Deutsch-Adventures.
-- Spielstände: je Konto und Spiel eine Zeile. "data" = { auto:{ts,t,s}, plaetze:{1..5:{ts,t,s}}, fort:{…Fortschritt…}, reset?:ms }
-- Die Tabelle ist per RLS gesperrt, Zugriff nur über die Funktionen (Migration „deutsch_adventures“).
create table public.da_spielstaende (
  spieler uuid not null references public.kg_spieler(id) on delete cascade,
  spiel text not null check (spiel ~ '^[a-z0-9-]{2,30}$'),
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object'),
  geraet text,
  updated_at timestamptz not null default now(),
  primary key (spieler, spiel)
);
alter table public.da_spielstaende enable row level security;
revoke all on public.da_spielstaende from anon, authenticated;

-- Fortschritt aller Spiele eines Kontos (ohne Spielstände), einschließlich „Der Fall LEKTRON“
create or replace function public.da_uebersicht(p_id uuid) returns jsonb language sql stable security definer set search_path to '' as $f$
  select coalesce((select jsonb_object_agg(s.spiel, coalesce(s.data->'fort', '{}'::jsonb) || jsonb_build_object('gespeichert', s.updated_at)) from public.da_spielstaende s where s.spieler = p_id), '{}'::jsonb)
      || coalesce((select jsonb_build_object('kurzgeschichte', (k.data->'fortschritt') || jsonb_build_object('gespeichert', k.updated_at)) from public.kg_spieler k where k.id = p_id and jsonb_typeof(k.data->'fortschritt') = 'object'), '{}'::jsonb);
$f$;

create or replace function public.da_anmelden(p_benutzer text, p_pin text, p_neu boolean default false, p_klasse text default null, p_spiel text default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r jsonb; v_id uuid; z public.da_spielstaende;
begin
  r := public.kg_anmelden(p_benutzer, p_pin, p_neu, p_klasse);
  if not coalesce((r->>'ok')::boolean, false) then return r; end if;
  v_id := (r->>'id')::uuid;
  if p_spiel is not null then select * into z from public.da_spielstaende where spieler = v_id and spiel = p_spiel; end if;
  return jsonb_build_object('ok', true, 'id', v_id, 'benutzer', r->>'benutzer', 'klasse', r->>'klasse', 'data', coalesce(z.data, '{}'::jsonb), 'stand', z.updated_at, 'spiele', public.da_uebersicht(v_id));
end $f$;

-- Speichert nur die mitgeschickten Teile. Hat inzwischen ein anderes Gerät gespeichert, kommt 'neuer' mit dessen Stand zurück (außer p_trotzdem).
create or replace function public.da_speichern(p_id uuid, p_pin text, p_spiel text, p_data jsonb, p_geraet text default null, p_stand timestamptz default null, p_trotzdem boolean default false) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s text; z public.da_spielstaende; neu jsonb; t timestamptz := clock_timestamp();
begin
  s := public.kg_pin_check(p_id, p_pin);
  if s <> 'ok' then return jsonb_build_object('ok', false, 'grund', s); end if;
  if p_spiel is null or p_spiel !~ '^[a-z0-9-]{2,30}$' or p_data is null or jsonb_typeof(p_data) <> 'object' then return jsonb_build_object('ok', false, 'grund', 'eingabe'); end if;
  if pg_column_size(p_data) > 250000 then return jsonb_build_object('ok', false, 'grund', 'zugross'); end if;
  select * into z from public.da_spielstaende where spieler = p_id and spiel = p_spiel for update;
  if found and not coalesce(p_trotzdem, false) and z.geraet is distinct from left(p_geraet, 40) and (p_stand is null or z.updated_at > p_stand + interval '1 millisecond') then
    return jsonb_build_object('ok', false, 'grund', 'neuer', 'data', z.data, 'stand', z.updated_at);
  end if;
  neu := coalesce(z.data, '{}'::jsonb) || (p_data - 'plaetze' - 'reset');
  if jsonb_typeof(p_data->'plaetze') = 'object' then neu := neu || jsonb_build_object('plaetze', coalesce(z.data->'plaetze', '{}'::jsonb) || (p_data->'plaetze')); end if;
  if pg_column_size(neu) > 400000 then return jsonb_build_object('ok', false, 'grund', 'zugross'); end if;
  insert into public.da_spielstaende as d (spieler, spiel, data, geraet, updated_at) values (p_id, p_spiel, neu, left(p_geraet, 40), t)
    on conflict (spieler, spiel) do update set data = excluded.data, geraet = excluded.geraet, updated_at = excluded.updated_at;
  return jsonb_build_object('ok', true, 'stand', t);
end $f$;

create or replace function public.da_pin_aendern(p_id uuid, p_pin text, p_pin_neu text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s text;
begin
  s := public.kg_pin_check(p_id, p_pin);
  if s <> 'ok' then return jsonb_build_object('ok', false, 'grund', s); end if;
  if char_length(coalesce(p_pin_neu, '')) < 4 or char_length(p_pin_neu) > 40 then return jsonb_build_object('ok', false, 'grund', 'eingabe'); end if;
  update public.kg_spieler set pin_hash = extensions.crypt(p_pin_neu, extensions.gen_salt('bf', 8)) where id = p_id;
  return jsonb_build_object('ok', true);
end $f$;

/* ---------- Lehrerbereich (Hauptschlüssel wie bei den anderen Apps) ---------- */
create or replace function public.da_liste(schluessel text) returns table(id uuid, benutzer text, klasse text, created_at timestamptz, gesperrt boolean, spiele jsonb) language plpgsql stable security definer set search_path to '' as $f$
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  return query select k.id, k.benutzer, k.klasse, k.created_at, coalesce(k.gesperrt_bis > now(), false), public.da_uebersicht(k.id) from public.kg_spieler k order by k.klasse nulls last, k.benutzer_key;
end $f$;

-- p_liste = [{ "benutzer": "…", "pin": "…", "klasse": "9a" }, …] (höchstens 60 auf einmal)
create or replace function public.da_konten_anlegen(schluessel text, p_liste jsonb) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare e jsonb; n text; p text; erg jsonb := '[]'::jsonb; st text;
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  if p_liste is null or jsonb_typeof(p_liste) <> 'array' or jsonb_array_length(p_liste) > 60 then raise exception 'Bitte höchstens 60 Konten auf einmal anlegen'; end if;
  for e in select * from jsonb_array_elements(p_liste) loop
    n := trim(regexp_replace(coalesce(e->>'benutzer', ''), '\s+', ' ', 'g')); p := coalesce(e->>'pin', '');
    if char_length(n) < 3 or char_length(n) > 30 or char_length(p) < 4 or char_length(p) > 40 then st := 'eingabe';
    elsif exists (select 1 from public.kg_spieler where benutzer_key = lower(n)) then st := 'vergeben';
    elsif (select count(*) from public.kg_spieler) >= 600 then st := 'voll';
    else
      insert into public.kg_spieler (benutzer, klasse, pin_hash) values (n, nullif(left(trim(coalesce(e->>'klasse', '')), 10), ''), extensions.crypt(p, extensions.gen_salt('bf', 8)));
      st := 'neu';
    end if;
    erg := erg || jsonb_build_object('benutzer', n, 'status', st);
  end loop;
  return erg;
end $f$;

create or replace function public.da_konto_aendern(schluessel text, eintrag uuid, p_benutzer text, p_klasse text) returns text language plpgsql security definer set search_path to '' as $f$
declare n text := trim(regexp_replace(coalesce(p_benutzer, ''), '\s+', ' ', 'g'));
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  if char_length(n) < 3 or char_length(n) > 30 then return 'eingabe'; end if;
  if exists (select 1 from public.kg_spieler where benutzer_key = lower(n) and id <> eintrag) then return 'vergeben'; end if;
  update public.kg_spieler set benutzer = n, klasse = nullif(left(trim(coalesce(p_klasse, '')), 10), '') where id = eintrag;
  return case when found then 'ok' else 'unbekannt' end;
end $f$;

-- Setzt ein Spiel für ein Konto zurück. "reset" sorgt dafür, dass ältere Stände auf dem Gerät nicht wieder hochgeladen werden.
create or replace function public.da_stand_loeschen(schluessel text, eintrag uuid, p_spiel text) returns boolean language plpgsql security definer set search_path to '' as $f$
begin
  if not public.umfrage_lehrer_ok(schluessel) then raise exception 'Zugang verweigert'; end if;
  update public.da_spielstaende set data = jsonb_build_object('reset', floor(extract(epoch from clock_timestamp()) * 1000)), geraet = 'lehrkraft', updated_at = clock_timestamp() where spieler = eintrag and spiel = p_spiel;
  return found;
end $f$;

revoke all on function public.da_uebersicht(uuid) from public, anon, authenticated;
revoke all on function public.da_anmelden(text, text, boolean, text, text), public.da_speichern(uuid, text, text, jsonb, text, timestamptz, boolean), public.da_pin_aendern(uuid, text, text), public.da_liste(text), public.da_konten_anlegen(text, jsonb), public.da_konto_aendern(text, uuid, text, text), public.da_stand_loeschen(text, uuid, text) from public;
grant execute on function public.da_anmelden(text, text, boolean, text, text), public.da_speichern(uuid, text, text, jsonb, text, timestamptz, boolean), public.da_pin_aendern(uuid, text, text), public.da_liste(text), public.da_konten_anlegen(text, jsonb), public.da_konto_aendern(text, uuid, text, text), public.da_stand_loeschen(text, uuid, text) to anon, authenticated;
