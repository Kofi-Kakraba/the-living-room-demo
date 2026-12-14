-- The Living Room · design requests
--
-- A customer can design a piece in the studio and send it to the shop. The
-- mockup is uploaded to the public "design-mockups" bucket; the request row
-- (customer details + specs + mockup URL) is written only through
-- storefront_create_design_request(), which validates everything itself.
--
-- Visitors can create requests but never read them. Administrators read and
-- update them through admin_design_requests() / admin_update_design_request(),
-- both gated by assert_admin().

create table if not exists public.design_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'quoted', 'in_production', 'completed', 'cancelled')),
  customer_name text not null,
  contact text not null,
  quantity integer not null default 1 check (quantity between 1 and 100000),
  notes text not null default '',
  admin_note text not null default '',
  design_name text not null default '',
  garment text not null default '',
  colour text not null default '',
  print_side text not null default 'front' check (print_side in ('front', 'back')),
  mockup_url text,
  mockup_path text
);

create index if not exists design_requests_created_idx on public.design_requests (created_at desc);
create index if not exists design_requests_status_idx on public.design_requests (status);

alter table public.design_requests enable row level security;

drop policy if exists design_requests_admin_all on public.design_requests;
create policy design_requests_admin_all on public.design_requests for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- JSON shape for the dashboard

create or replace function public.design_request_json(r public.design_requests)
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'id', r.id, 'reference', r.reference, 'status', r.status,
    'customerName', r.customer_name, 'contact', r.contact, 'quantity', r.quantity,
    'notes', r.notes, 'adminNote', r.admin_note, 'designName', r.design_name,
    'garment', r.garment, 'colour', r.colour, 'printSide', r.print_side,
    'mockupUrl', r.mockup_url, 'mockupPath', r.mockup_path,
    'createdAt', r.created_at, 'updatedAt', r.updated_at
  );
$$;

-- ---------------------------------------------------------------------------
-- Storefront: create a request. Runs as the owner so visitors need no table
-- grants; it validates every field and never trusts the browser.

create or replace function public.storefront_create_design_request(
  p_customer_name text, p_contact text, p_quantity integer, p_notes text,
  p_design_name text, p_garment text, p_colour text, p_print_side text,
  p_mockup_url text, p_mockup_path text
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_name text := btrim(coalesce(p_customer_name, ''));
  v_contact text := btrim(coalesce(p_contact, ''));
  v_side text := coalesce(nullif(btrim(coalesce(p_print_side, '')), ''), 'front');
  v_ref text;
  v_row public.design_requests;
begin
  if length(v_name) = 0 or length(v_name) > 120 then raise exception 'invalid_name'; end if;
  if length(v_contact) < 3 or length(v_contact) > 200 then raise exception 'invalid_contact'; end if;
  if coalesce(p_quantity, 0) < 1 or p_quantity > 100000 then raise exception 'invalid_quantity'; end if;
  if v_side not in ('front', 'back') then raise exception 'invalid_side'; end if;

  v_ref := 'TLR-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));

  insert into public.design_requests (
    reference, customer_name, contact, quantity, notes,
    design_name, garment, colour, print_side, mockup_url, mockup_path
  ) values (
    v_ref, v_name, v_contact, p_quantity, left(coalesce(p_notes, ''), 2000),
    left(coalesce(p_design_name, ''), 120), left(coalesce(p_garment, ''), 60),
    left(coalesce(p_colour, ''), 16), v_side, p_mockup_url, p_mockup_path
  )
  returning * into v_row;

  return jsonb_build_object('reference', v_row.reference, 'status', v_row.status, 'createdAt', v_row.created_at);
end;
$$;

-- ---------------------------------------------------------------------------
-- Dashboard: list and update

create or replace function public.admin_design_requests(
  p_search text default null, p_status text default null,
  p_limit integer default 100, p_offset integer default 0
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  q text := nullif(btrim(coalesce(p_search, '')), '');
begin
  perform public.assert_admin();
  return jsonb_build_object(
    'total', (
      select count(*) from public.design_requests r
       where (p_status is null or r.status = p_status)
         and (q is null or r.reference ilike '%' || q || '%' or r.customer_name ilike '%' || q || '%' or r.contact ilike '%' || q || '%')
    ),
    'requests', coalesce((
      select jsonb_agg(public.design_request_json(r) order by r.created_at desc)
        from (
          select * from public.design_requests r
           where (p_status is null or r.status = p_status)
             and (q is null or r.reference ilike '%' || q || '%' or r.customer_name ilike '%' || q || '%' or r.contact ilike '%' || q || '%')
           order by r.created_at desc
           limit least(greatest(coalesce(p_limit, 100), 1), 200) offset greatest(coalesce(p_offset, 0), 0)
        ) r
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.admin_update_design_request(
  p_reference text, p_status text default null, p_note text default null
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  r public.design_requests;
  updated public.design_requests;
begin
  perform public.assert_admin();
  select * into r from public.design_requests where reference = p_reference for update;
  if r is null then raise exception 'design_request_not_found'; end if;
  if p_status is not null and p_status not in ('new', 'quoted', 'in_production', 'completed', 'cancelled') then
    raise exception 'invalid_status';
  end if;

  update public.design_requests
     set status = coalesce(p_status, status),
         admin_note = coalesce(nullif(left(btrim(coalesce(p_note, '')), 1000), ''), admin_note),
         updated_at = now()
   where id = r.id
  returning * into updated;

  return public.design_request_json(updated);
end;
$$;

-- ---------------------------------------------------------------------------
-- Permissions

revoke all on function public.design_request_json(public.design_requests) from public, anon, authenticated;
revoke all on function public.storefront_create_design_request(text, text, integer, text, text, text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.admin_design_requests(text, text, integer, integer) from public, anon, authenticated;
revoke all on function public.admin_update_design_request(text, text, text) from public, anon, authenticated;

grant execute on function public.storefront_create_design_request(text, text, integer, text, text, text, text, text, text, text) to anon, authenticated;
grant execute on function public.admin_design_requests(text, text, integer, integer) to authenticated;
grant execute on function public.admin_update_design_request(text, text, text) to authenticated;

revoke all on table public.design_requests from anon, authenticated;
grant select, update on table public.design_requests to authenticated;

-- ---------------------------------------------------------------------------
-- Storage: a public bucket for customer mockups. Anyone may upload; files are
-- readable by URL; only administrators may manage them. Fresh random names
-- make unpublished mockups hard to guess.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('design-mockups', 'design-mockups', true, 8388608, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "design-mockups: public read" on storage.objects;
create policy "design-mockups: public read" on storage.objects for select to anon, authenticated
  using (bucket_id = 'design-mockups');

drop policy if exists "design-mockups: customers upload" on storage.objects;
create policy "design-mockups: customers upload" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'design-mockups' and (storage.foldername(name))[1] = 'requests');

drop policy if exists "design-mockups: admins manage" on storage.objects;
create policy "design-mockups: admins manage" on storage.objects for all to authenticated
  using (bucket_id = 'design-mockups' and public.is_admin())
  with check (bucket_id = 'design-mockups' and public.is_admin());
