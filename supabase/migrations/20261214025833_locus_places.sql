-- Locus owns shared, publishable place facts. Personal data belongs in consumer apps.
create schema locus;
revoke all on schema locus from public, anon, authenticated, service_role;

create table locus.places (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table locus.imports (
  id bigint generated always as identity primary key,
  provider text not null check (provider ~ '^[a-z][a-z0-9_-]{1,39}$'),
  checksum text not null check (checksum ~ '^[a-f0-9]{64}$'),
  release text not null check (length(release) between 1 and 120),
  source_date date not null,
  licence text not null check (length(licence) between 1 and 120),
  attribution text not null check (length(attribution) between 1 and 1000),
  source_url text not null check (source_url ~ '^https://[^[:space:]]+$'),
  row_count integer not null check (row_count between 1 and 5000),
  imported_at timestamptz not null default now(),
  unique (provider, checksum)
);

-- Observations carry their own licence, release and freshness through the import FK.
create table locus.observations (
  provider text not null,
  external_id text not null check (length(external_id) between 1 and 256),
  place_id uuid not null references locus.places,
  import_id bigint not null references locus.imports,
  name text not null check (length(name) between 1 and 300),
  category text not null check (length(category) <= 160),
  area text not null check (length(area) <= 240),
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  confidence double precision check (confidence between 0 and 1),
  primary key (provider, external_id)
);
create index locus_observations_bounds on locus.observations (longitude, latitude);
create index locus_observations_place on locus.observations (place_id);

alter table locus.places enable row level security;
alter table locus.imports enable row level security;
alter table locus.observations enable row level security;
revoke all on all tables in schema locus from public, anon, authenticated, service_role;

-- Run as the database owner from a reviewed, locally prepared manifest.
create function locus.ingest_places(batch jsonb) returns bigint
language plpgsql set search_path = pg_catalog, locus as $$
declare
  batch_id bigint;
  source_name text := batch->>'provider';
  source_day date := (batch->>'sourceDate')::date;
  mapping_id uuid;
  existing_id uuid;
  row_data jsonb;
begin
  if jsonb_typeof(batch->'rows') is distinct from 'array'
     or jsonb_array_length(batch->'rows') not between 1 and 5000 then
    raise exception 'Expected 1 to 5000 place rows';
  end if;
  if (select count(distinct t.value->>'externalId') from jsonb_array_elements(batch->'rows') t)
       <> jsonb_array_length(batch->'rows') then
    raise exception 'Missing or duplicate provider identifiers';
  end if;

  -- Serialise cross-provider reconciliation and repeat jobs.
  perform pg_advisory_xact_lock(412451820, 2014);
  insert into locus.imports(provider, checksum, release, source_date, licence, attribution, source_url, row_count)
    values (source_name, batch->>'checksum', batch->>'release', source_day, batch->>'licence',
      batch->>'attribution', batch->>'sourceUrl', jsonb_array_length(batch->'rows'))
    on conflict (provider, checksum) do nothing returning id into batch_id;
  if batch_id is null then
    return (select id from locus.imports where provider = source_name and checksum = batch->>'checksum');
  end if;

  for row_data in select value from jsonb_array_elements(batch->'rows') loop
    select place_id into existing_id from locus.observations
      where provider = source_name and external_id = row_data->>'externalId';
    mapping_id := (row_data->>'canonicalId')::uuid;
    if existing_id is not null and mapping_id is not null and mapping_id <> existing_id then
      raise exception 'Cannot silently reassign an existing provider identifier';
    end if;
    mapping_id := coalesce(existing_id, mapping_id);
    if mapping_id is null then
      insert into locus.places default values returning id into mapping_id;
    end if;
    insert into locus.observations(provider, external_id, place_id, import_id, name, category, area,
        latitude, longitude, confidence)
      values (source_name, row_data->>'externalId', mapping_id, batch_id, row_data->>'name',
        coalesce(row_data->>'category', ''), coalesce(row_data->>'area', ''),
        (row_data->>'latitude')::double precision, (row_data->>'longitude')::double precision,
        (row_data->>'confidence')::double precision)
      on conflict (provider, external_id) do update set
        import_id = excluded.import_id, name = excluded.name, category = excluded.category,
        area = excluded.area, latitude = excluded.latitude, longitude = excluded.longitude,
        confidence = excluded.confidence
      where (select source_date from locus.imports where id = locus.observations.import_id) <= source_day;
  end loop;
  return batch_id;
end
$$;
revoke all on function locus.ingest_places(jsonb) from public, anon, authenticated, service_role;

-- Snapshot data includes sources per observation. Publish only a reviewed release.
create function locus.place_snapshot(west double precision, south double precision,
  east double precision, north double precision, row_limit integer default 5000)
returns jsonb language plpgsql stable set search_path = pg_catalog, locus as $$
declare
  payload jsonb;
begin
  if not coalesce(west >= -180 and east <= 180 and west < east and
     south >= -90 and north <= 90 and south < north and row_limit between 1 and 5000, false) then
    raise exception 'Invalid snapshot bounds or limit';
  end if;
  with candidates as (
    select distinct on (o.place_id) o.*, i.release, i.source_date, i.licence, i.attribution, i.source_url
    from locus.observations o join locus.imports i on i.id = o.import_id
    where o.longitude between west and east and o.latitude between south and north
    order by o.place_id, o.confidence desc nulls last, i.source_date desc, o.provider, o.external_id
  ), bounded as (
    select * from candidates order by place_id limit row_limit + 1
  )
  select jsonb_build_object('version', 1, 'truncated', count(*) > row_limit, 'places',
    coalesce(jsonb_agg(jsonb_build_object(
      'id', place_id, 'name', name, 'category', category, 'area', area,
      'latitude', latitude, 'longitude', longitude, 'provider', provider,
      'externalId', external_id, 'confidence', confidence, 'release', release,
      'sourceDate', source_date, 'licence', licence, 'attribution', attribution,
      'sourceUrl', source_url
    ) order by place_id) filter (where seq <= row_limit), '[]'::jsonb))
  into payload from (select *, row_number() over (order by place_id) as seq from bounded) numbered;
  return payload;
end
$$;
revoke all on function locus.place_snapshot(double precision, double precision,
  double precision, double precision, integer) from public, anon, authenticated, service_role;
