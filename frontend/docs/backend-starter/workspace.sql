-- One verified owner per pilot workspace. Plan fields are display preferences only.
create table public.dm_workspaces (
 user_id uuid primary key references public.dm_customer_profiles(user_id) on delete cascade,
 revision bigint not null default 1 check(revision>0),
 saved_at timestamptz not null default now(),
 payload jsonb not null check (
  octet_length(payload::text)<=3145728 and
  coalesce(jsonb_typeof(payload->'profile')='object',false) and
  payload ?& array['customers','stock','suppliers','enquiries','transactions','ledger','quotes','notes','impact','activity','referrals']
 )
);
create table public.dm_revisions (
 user_id uuid references public.dm_customer_profiles(user_id) on delete cascade,
 revision bigint not null, saved_at timestamptz not null, payload jsonb not null,
 primary key(user_id,revision)
);
alter table public.dm_workspaces enable row level security;
alter table public.dm_workspaces force row level security;
alter table public.dm_revisions enable row level security;
alter table public.dm_revisions force row level security;
revoke all on public.dm_workspaces, public.dm_revisions from public,anon,authenticated;
grant select on public.dm_workspaces, public.dm_revisions to authenticated;
grant insert(user_id,payload),update(payload,revision) on public.dm_workspaces to authenticated;
create policy own_workspace on public.dm_workspaces for all to authenticated
 using (user_id=(select auth.uid()) and (select auth.jwt()->>'is_anonymous')='false')
 with check (user_id=(select auth.uid()) and (select auth.jwt()->>'is_anonymous')='false');
create policy read_own_history on public.dm_revisions for select to authenticated
 using (user_id=(select auth.uid()) and (select auth.jwt()->>'is_anonymous')='false');
create schema if not exists dm_internal;
revoke all on schema dm_internal from public,anon,authenticated;
create function dm_internal.save_version() returns trigger language plpgsql security definer set search_path='' as $$
declare k text; p jsonb := new.payload->'profile';
begin
 if new.user_id is distinct from auth.uid() then raise exception 'Wrong owner'; end if;
 foreach k in array array['customers','stock','suppliers','enquiries','transactions','ledger','quotes','notes','impact','activity','referrals','photos'] loop
   if jsonb_typeof(new.payload->k) is distinct from 'array' then raise exception 'Invalid collection'; end if;
 end loop;
 if tg_op='UPDATE' then
   if new.revision<>old.revision+1 then raise exception 'Revision conflict'; end if;
   insert into public.dm_revisions values(old.user_id,old.revision,old.saved_at,old.payload);
   delete from public.dm_revisions where user_id=old.user_id and revision<new.revision-5;
 end if;
 new.saved_at:=clock_timestamp();
 if tg_op='UPDATE' and p is distinct from old.payload->'profile' then
   update public.dm_customer_profiles set business_name=p->>'business',owner_name=p->>'owner',category=p->>'industry',city=p->>'city',
     contact_phone=coalesce(p->>'phone',''),address=coalesce(p->>'address',''),gstin=upper(coalesce(p->>'gstin',''))
    where user_id=new.user_id;
 end if;
 return new;
end $$;
revoke all on function dm_internal.save_version() from public,anon,authenticated;
create trigger dm_version before insert or update on public.dm_workspaces for each row execute function dm_internal.save_version();
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values('dm-bills','dm-bills',false,20971520,array['image/png','image/jpeg','image/webp']);
create policy dm_photo_read on storage.objects for select to authenticated using
 (bucket_id='dm-bills' and (storage.foldername(name))[1]=(select auth.uid()::text) and (select auth.jwt()->>'is_anonymous')='false');
create policy dm_photo_add on storage.objects for insert to authenticated with check
 (bucket_id='dm-bills' and (storage.foldername(name))[1]=(select auth.uid()::text) and (select auth.jwt()->>'is_anonymous')='false'
 and exists(select 1 from public.dm_workspaces where user_id=(select auth.uid())));
