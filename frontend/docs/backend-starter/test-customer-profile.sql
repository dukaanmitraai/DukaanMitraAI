-- Temporary synthetic accounts and profiles. All changes are rolled back.
begin;
insert into auth.users(id,email,email_confirmed_at) values
 ('65d283be-57ca-43bc-919f-d74b2971057a','dm-pilot-a@example.invalid',now()),
 ('65d283be-57ca-43bc-919f-d74b2971057b','dm-pilot-b@example.invalid',now());
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"65d283be-57ca-43bc-919f-d74b2971057a","role":"authenticated","is_anonymous":false}',true);
select set_config('request.jwt.claim.sub','65d283be-57ca-43bc-919f-d74b2971057a',true);
insert into public.dm_customer_profiles(user_id,business_name,owner_name,category,city)
 values ('65d283be-57ca-43bc-919f-d74b2971057a','Synthetic A','Test A','Demo','Test');
do $$
begin
 if (select count(*) from public.dm_customer_profiles)<>1 then raise exception 'A cannot see only own profile';end if;
 update public.dm_customer_profiles set city='Updated' where user_id='65d283be-57ca-43bc-919f-d74b2971057a';
 if not found then raise exception 'A cannot update own profile';end if;
 begin
  update public.dm_customer_profiles set user_id='65d283be-57ca-43bc-919f-d74b2971057b';
  raise exception 'ownership mutation unexpectedly permitted';
 exception when insufficient_privilege then null;end;
 begin
  insert into public.dm_customer_profiles(user_id,business_name,owner_name,category,city)
  values ('65d283be-57ca-43bc-919f-d74b2971057b','Unauthorized','Test A','Demo','Test');
  raise exception 'cross-tenant insert unexpectedly permitted';
 exception when insufficient_privilege then null;end;
end $$;
select set_config('request.jwt.claims','{"sub":"65d283be-57ca-43bc-919f-d74b2971057b","role":"authenticated","is_anonymous":false}',true);
select set_config('request.jwt.claim.sub','65d283be-57ca-43bc-919f-d74b2971057b',true);
do $$ begin
 if (select count(*) from public.dm_customer_profiles)<>0 then raise exception 'B can read A';end if;
 update public.dm_customer_profiles set city='Unauthorized' where user_id='65d283be-57ca-43bc-919f-d74b2971057a';
 if found then raise exception 'B can modify A';end if;
end $$;
insert into public.dm_customer_profiles(user_id,business_name,owner_name,category,city)
 values ('65d283be-57ca-43bc-919f-d74b2971057b','Synthetic B','Test B','Demo','Test');
do $$ begin
 if (select count(*) from public.dm_customer_profiles)<>1 then raise exception 'B cannot see only own profile';end if;
 begin
  delete from public.dm_customer_profiles;
  raise exception 'delete unexpectedly permitted';
 exception when insufficient_privilege then null;end;
end $$;
select set_config('request.jwt.claims','{"sub":"65d283be-57ca-43bc-919f-d74b2971057b","role":"authenticated","is_anonymous":true}',true);
do $$ begin
 if (select count(*) from public.dm_customer_profiles)<>0 then raise exception 'anonymous identity can read';end if;
end $$;
reset role;
set local role anon;
do $$ begin
 begin
  perform count(*) from public.dm_customer_profiles;
  raise exception 'anon SELECT unexpectedly permitted';
 exception when insufficient_privilege then null;end;
end $$;
reset role;
rollback;
