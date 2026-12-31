-- Authentication pilot: one private profile per verified sign-in identity.
-- Separate from the future accounting, files, payments and owner administration schema.
begin;
create table public.dm_customer_profiles(
 user_id uuid primary key references auth.users(id) on delete cascade,
 business_name text not null check (char_length(btrim(business_name)) between 1 and 140),
 owner_name text not null check (char_length(btrim(owner_name)) between 1 and 100),
 category text not null check (char_length(btrim(category)) between 1 and 100),
 city text not null check(char_length(btrim(city)) between 1 and 120),
 contact_phone text not null default '' check(char_length(contact_phone)<=20 and contact_phone ~ '^[+0-9 ()-]*$'),
 address text not null default '' check(char_length(address)<=500),
 gstin text not null default '' check(char_length(gstin)<=15 and gstin ~ '^[A-Z0-9]*$'),
 created_at timestamptz not null default now()
);
alter table public.dm_customer_profiles enable row level security;
alter table public.dm_customer_profiles force row level security;
revoke all on public.dm_customer_profiles from PUBLIC,anon,authenticated;
grant select on public.dm_customer_profiles to authenticated;
grant insert(user_id,business_name,owner_name,category,city,contact_phone,address,gstin)
 on public.dm_customer_profiles to authenticated;
grant update(business_name,owner_name,category,city,contact_phone,address,gstin)
 on public.dm_customer_profiles to authenticated;
create policy dm_profile_self_select on public.dm_customer_profiles for select to authenticated
 using(user_id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false');
create policy dm_profile_self_insert on public.dm_customer_profiles for insert to authenticated
 with check(user_id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false');
create policy dm_profile_self_update on public.dm_customer_profiles for update to authenticated
 using(user_id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false')
 with check(user_id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false');
-- No client delete, privilege or entitlement fields. Account deletion must be implemented server-side.
commit;
