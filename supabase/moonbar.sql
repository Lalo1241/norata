-- Moonbar y Claude: una clave para cada uno, su resumen y la bandeja.
--
-- Moonbar es el widget de escritorio de Eduardo. Aquí lee qué misiones y qué
-- etapas tocan, y deja en la bandeja lo que se marca y el tiempo que mide, sin la
-- contraseña de la cuenta y sin tocar el progreso: eso solo lo escribe la app.
--
-- El resumen lo arma la APP (`moonbarResumen`, js/13g-moonbar.js) y no este
-- archivo: qué misión toca un día y cuál es la etapa que sigue lo decide el
-- JavaScript, y escribirlo otra vez en SQL serían dos respuestas distintas a la
-- misma pregunta. La app lo sube al sincronizar y aquí solo se guarda.
--
-- De la clave se guarda la HUELLA (sha256), nunca la clave: se ve una sola vez,
-- al crearla. Quitarla borra la fila entera, resumen incluido.
--
-- La bandeja va al revés: Moonbar deja y la app recoge (`recogerMoonbar`). Cada
-- marca trae su `id`, y con él no entra dos veces aunque se mande dos veces.
--
-- **Claude entra por lo mismo** (0.7.228), con su propia clave y su propia fila:
-- `quien` dice de quién es. Habla con estas funciones a través de `functions/claude`,
-- que no tiene más permiso que la clave que le mandan. Los nombres siguen diciendo
-- moonbar porque las versiones de antes de la app y Moonbar los llaman así.
--
-- Cómo lo usa Moonbar, en `moonbar.md` de esta carpeta.
--
-- Correr entero en SQL Editor → pestaña nueva con el `+`. Debe decir Success.
-- No necesita ninguna extensión ni ningún otro archivo de esta carpeta.

create table if not exists public.moonbar (
  user_id     uuid        not null references auth.users(id) on delete cascade,
  quien       text        not null default 'moonbar' check (quien in ('moonbar', 'claude')),
  huella      text        not null unique,
  pista       text        not null,               -- los últimos 4, para reconocerla
  creada      timestamptz not null default now(),
  usada       timestamptz,                        -- la última vez que entró con ella
  resumen     jsonb,
  actualizado timestamptz,                        -- cuándo lo subió la app
  constraint moonbar_pkey primary key (user_id, quien)
);

-- Lo aplicado se queda 90 días con su fecha en vez de borrarse: es lo que hace
-- que una marca mandada otra vez se reconozca. Quitar la clave borra las suyas.
create table if not exists public.moonbar_bandeja (
  user_id  uuid        not null,
  quien    text        not null default 'moonbar',
  id       text        not null,                  -- lo pone quien manda
  orden    bigint      generated always as identity,
  marca    jsonb       not null,
  recibida timestamptz not null default now(),
  aplicada timestamptz,                           -- cuándo la recogió la app
  primary key (user_id, id)
);

-- De la 0.7.225, donde solo había Moonbar: lo que ya estaba es suyo.
alter table public.moonbar add column if not exists quien text not null default 'moonbar' check (quien in ('moonbar', 'claude'));
alter table public.moonbar_bandeja add column if not exists quien text not null default 'moonbar';
alter table public.moonbar_bandeja drop constraint if exists moonbar_bandeja_user_id_fkey;
alter table public.moonbar_bandeja drop constraint if exists moonbar_bandeja_de_quien;
alter table public.moonbar drop constraint if exists moonbar_pkey;
alter table public.moonbar add constraint moonbar_pkey primary key (user_id, quien);
alter table public.moonbar_bandeja add constraint moonbar_bandeja_de_quien
  foreign key (user_id, quien) references public.moonbar(user_id, quien) on delete cascade;

-- Sin políticas: nadie toca las tablas desde la app. Se entra por las funciones.
alter table public.moonbar enable row level security;
alter table public.moonbar_bandeja enable row level security;
revoke all on table public.moonbar from anon, authenticated;
revoke all on table public.moonbar_bandeja from anon, authenticated;


-- ---- 1. Crear la clave, o cambiarla por otra ----
-- Una por cuenta y por programa: crear otra deja sin efecto la anterior. Dos UUID
-- al azar son 244 bits; se usan ellos y no `gen_random_bytes` para no depender de
-- pgcrypto. Sin decir de quién es, de Moonbar: así llama una app de antes.
drop function if exists public.moonbar_clave_crear();
create or replace function public.moonbar_clave_crear(p_quien text default 'moonbar')
returns text
language plpgsql
security definer
set search_path = ''
as $fn$
declare
  yo uuid := auth.uid();
  clave text := case p_quien when 'claude' then 'norc_' else 'norm_' end || replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if yo is null then
    raise exception 'Hace falta una sesion iniciada.';
  end if;

  insert into public.moonbar (user_id, quien, huella, pista)
  values (yo, p_quien, encode(sha256(convert_to(clave, 'UTF8')), 'hex'), right(clave, 4))
  on conflict (user_id, quien) do update
    set huella = excluded.huella, pista = excluded.pista, creada = now(), usada = null;

  return clave;
end;
$fn$;


-- ---- 2. Quitarla ----
drop function if exists public.moonbar_clave_quitar();
create or replace function public.moonbar_clave_quitar(p_quien text default 'moonbar')
returns void
language sql
security definer
set search_path = ''
as $fn$
  delete from public.moonbar where user_id = auth.uid() and quien = p_quien;
$fn$;


-- ---- 3. Qué claves tengo. Nunca devuelve una clave: ya no existe en ningún sitio ----
create or replace function public.moonbar_claves()
returns jsonb
language sql
security definer
stable
set search_path = ''
as $fn$
  select coalesce(jsonb_object_agg(quien, jsonb_build_object('pista', pista, 'creada', creada, 'usada', usada)), '{}'::jsonb)
    from public.moonbar
   where user_id = auth.uid();
$fn$;

-- La de antes de la 0.7.228, para los dispositivos que no se han actualizado.
create or replace function public.moonbar_clave_mia()
returns jsonb
language sql
security definer
stable
set search_path = ''
as $fn$
  select jsonb_build_object('pista', pista, 'creada', creada, 'usada', usada)
    from public.moonbar
   where user_id = auth.uid() and quien = 'moonbar';
$fn$;


-- ---- 4. La app sube su resumen ----
-- Contesta `false` si esta cuenta no tiene clave: así un dispositivo se entera
-- de que se quitó desde otro y deja de subir. Con el resumen nuevo van las marcas
-- que ya trae dentro, en la misma operación: así Moonbar nunca ve una marca que no
-- está ni pendiente ni aplicada.
--
-- La de la 0.7.224 tenía un solo dato. Se quita porque las dos a la vez son ambiguas
-- para la API; quien la llame con `p_resumen` a secas cae en esta.
drop function if exists public.moonbar_subir(jsonb);
drop function if exists public.moonbar_subir(jsonb, text[]);
create or replace function public.moonbar_subir(p_resumen jsonb, p_aplicadas text[] default '{}', p_quien text default 'moonbar')
returns boolean
language plpgsql
security definer
set search_path = ''
as $fn$
begin
  if jsonb_typeof(p_resumen) is distinct from 'object' or octet_length(p_resumen::text) > 500000 then
    raise exception 'El resumen no es valido.';
  end if;

  update public.moonbar
     set resumen = p_resumen, actualizado = now()
   where user_id = auth.uid() and quien = p_quien;
  if not found then
    return false;
  end if;

  update public.moonbar_bandeja
     set aplicada = now()
   where user_id = auth.uid() and quien = p_quien and id = any(p_aplicadas) and aplicada is null;
  return true;
end;
$fn$;


-- ---- 5. Leer. Esta y la de mandar entran sin sesión: la clave lo es ----
-- `PT401` es como PostgREST deja elegir el código de la respuesta: sale un 401.
-- `pendientes` es lo que mandó y la app todavía no recoge, para que lo siga
-- enseñando marcado.
create or replace function public.moonbar_resumen(clave text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $fn$
declare
  r jsonb;
begin
  update public.moonbar m
     set usada = now()
   where m.huella = encode(sha256(convert_to(clave, 'UTF8')), 'hex')
  returning coalesce(m.resumen, '{"v": 1, "dias": [], "proyectos": []}'::jsonb)
            || jsonb_build_object('actualizado', m.actualizado, 'pendientes', (
                 select coalesce(jsonb_agg(b.marca order by b.orden), '[]'::jsonb)
                   from public.moonbar_bandeja b
                  where b.user_id = m.user_id and b.quien = m.quien and b.aplicada is null))
       into r;

  if r is null then
    raise sqlstate 'PT401' using
      message = 'clave',
      hint = 'La clave no existe o se quitó. Crea otra en Norata, Ajustes, Conexiones.';
  end if;
  return r;
end;
$fn$;


-- ---- 6. Mandar lo que se marcó y el tiempo que se midió ----
-- Nada de esto toca el progreso: se queda en la bandeja hasta que la app lo
-- recoge. De cada marca se guardan solo los campos conocidos, ya revisados. Una
-- mala no detiene a las demás: se devuelve con su motivo. Repetir una ya
-- recibida no es un error, que es lo que deja reintentar sin miedo.
--
-- Solo Claude puede además agregar: un proyecto, etapas, el momento de una etapa,
-- una misión o una nota. Lo que lleva cada uno va en `datos` y aquí solo se mira su
-- tamaño: quien lo escribe en el progreso es la app, y ella lo revisa campo por
-- campo (`CLAUDE_HACE`, js/13g-moonbar.js). Borrar y renombrar no existen.
create or replace function public.moonbar_enviar(clave text, marcas jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $fn$
declare
  yo uuid;
  suya text;
  m jsonb;
  mal text;
  cuando timestamptz;
  hay int;
  bien int := 0;
  rechazadas jsonb := '[]'::jsonb;
begin
  update public.moonbar b
     set usada = now()
   where b.huella = encode(sha256(convert_to(clave, 'UTF8')), 'hex')
  returning b.user_id, b.quien into yo, suya;
  if yo is null then
    raise sqlstate 'PT401' using
      message = 'clave',
      hint = 'La clave no existe o se quitó. Crea otra en Norata, Ajustes, Conexiones.';
  end if;

  if (case when jsonb_typeof(marcas) = 'array'
           then jsonb_array_length(marcas) > 100 or octet_length(marcas::text) > 100000
           else true end) then
    raise sqlstate 'PT400' using
      message = 'marcas',
      hint = 'Va una lista de 1 a 100 marcas.';
  end if;

  delete from public.moonbar_bandeja b where b.user_id = yo and b.aplicada < now() - interval '90 days';
  select count(*) into hay from public.moonbar_bandeja b where b.user_id = yo and b.quien = suya and b.aplicada is null;

  for m in select x.value from jsonb_array_elements(marcas) with ordinality x order by x.ordinality loop
    mal := null;
    begin
      if coalesce(m->>'id', '') !~ '^[A-Za-z0-9_-]{8,64}$' then
        mal := 'id';
      elsif coalesce(m->>'cuando', '') !~ '^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)$' then
        mal := 'cuando';
      elsif (m->>'cuando')::timestamptz < now() - interval '60 days' then
        mal := 'cuando';                                     -- menos que lo que se recuerda lo aplicado
      elsif m->>'dia' is not null and (m->>'dia' !~ '^\d{4}-\d\d-\d\d$'
            or (m->>'dia')::date not between (now() - interval '60 days')::date and (now() + interval '14 hours')::date) then
        mal := 'dia';
      elsif m->>'tipo' in ('mision', 'etapa') then
        if jsonb_typeof(m->'hecha') is distinct from 'boolean' then
          mal := 'hecha';
        elsif m->>'tipo' = 'mision' and coalesce(m->>'mision', '') = '' then
          mal := 'mision';
        elsif m->>'tipo' = 'etapa' and (coalesce(m->>'proyecto', '') = '' or coalesce(m->>'etapa', '') = '') then
          mal := 'etapa';
        end if;
      elsif m->>'tipo' = 'tiempo' then
        if coalesce(m->>'min', '') !~ '^\d{1,3}$' or (m->>'min')::int not between 1 and 720 then
          mal := 'min';
        end if;
      elsif suya = 'claude' and m->>'tipo' in ('proyecto', 'etapas', 'momento', 'mision_nueva', 'nota') then
        if jsonb_typeof(m->'datos') is distinct from 'object' or octet_length((m->'datos')::text) > 20000 then
          mal := 'datos';
        end if;
      else
        mal := 'tipo';
      end if;
      cuando := least((m->>'cuando')::timestamptz, now());   -- un reloj adelantado no escribe en el futuro
    exception when others then
      mal := coalesce(mal, 'fecha');
    end;
    if mal is null and hay >= 2000 then
      mal := 'llena';
    end if;

    if mal is not null then
      rechazadas := rechazadas || jsonb_build_object('id', left(m->>'id', 64), 'motivo', mal);
      continue;
    end if;

    insert into public.moonbar_bandeja (user_id, quien, id, marca)
    values (yo, suya, m->>'id', jsonb_strip_nulls(jsonb_build_object(
      'id', m->>'id', 'tipo', m->>'tipo', 'cuando', cuando, 'dia', m->>'dia',
      'mision', left(m->>'mision', 80), 'proyecto', left(m->>'proyecto', 80), 'etapa', left(m->>'etapa', 80),
      'hecha', m->'hecha', 'min', case when m->>'tipo' = 'tiempo' then (m->>'min')::int end, 'nombre', left(m->>'nombre', 120),
      'datos', case when m->>'tipo' in ('proyecto', 'etapas', 'momento', 'mision_nueva', 'nota') then m->'datos' end)))
    on conflict (user_id, id) do nothing;
    if found then
      hay := hay + 1;
    end if;
    bien := bien + 1;
  end loop;

  return jsonb_build_object('recibidas', bien, 'rechazadas', rechazadas);
end;
$fn$;


-- ---- 7. La app recoge. `orden` y `quien` van aparte: son de la bandeja, no de la marca ----
-- No las da por aplicadas: eso lo dice `moonbar_subir`, con el progreso ya a salvo.
--
-- Una app de antes de la 0.7.228 llama sin `p_todo` y solo ve lo de Moonbar: las de
-- Claude no las entiende, y las daría por aplicadas sin haber hecho nada.
drop function if exists public.moonbar_bandeja();
create or replace function public.moonbar_bandeja(p_todo boolean default false)
returns jsonb
language sql
security definer
stable
set search_path = ''
as $fn$
  select coalesce(jsonb_agg(p.marca || jsonb_build_object('orden', p.orden, 'quien', p.quien) order by p.orden), '[]'::jsonb)
    from (select b.marca, b.orden, b.quien
            from public.moonbar_bandeja b
           where b.user_id = auth.uid() and b.aplicada is null and (p_todo or b.quien = 'moonbar')
           order by b.orden
           limit 500) p;
$fn$;


-- ---- Quién puede llamar a qué ----
revoke all on function public.moonbar_clave_crear(text) from public, anon;
revoke all on function public.moonbar_clave_quitar(text) from public, anon;
revoke all on function public.moonbar_claves() from public, anon;
revoke all on function public.moonbar_clave_mia() from public, anon;
revoke all on function public.moonbar_subir(jsonb, text[], text) from public, anon;
revoke all on function public.moonbar_bandeja(boolean) from public, anon;
revoke all on function public.moonbar_resumen(text) from public;
revoke all on function public.moonbar_enviar(text, jsonb) from public;
grant execute on function public.moonbar_clave_crear(text) to authenticated;
grant execute on function public.moonbar_clave_quitar(text) to authenticated;
grant execute on function public.moonbar_claves() to authenticated;
grant execute on function public.moonbar_clave_mia() to authenticated;
grant execute on function public.moonbar_subir(jsonb, text[], text) to authenticated;
grant execute on function public.moonbar_bandeja(boolean) to authenticated;
grant execute on function public.moonbar_resumen(text) to anon, authenticated;
grant execute on function public.moonbar_enviar(text, jsonb) to anon, authenticated;

-- Que la API se entere ya de que existen, sin esperar a que se reinicie.
notify pgrst, 'reload schema';
