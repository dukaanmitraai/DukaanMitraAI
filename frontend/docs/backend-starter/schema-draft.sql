-- Review and test on a new isolated Supabase database; not applied to inactive project.
begin;
create table public.dm_businesses (
 id uuid primary key default gen_random_uuid(),
 owner_user_id uuid not null unique references auth.users(id) on delete restrict,
 name text not null, owner_name text not null, category text not null, city text not null,
 contact_hint text not null default '', created_at timestamptz not null default now(), last_active_at timestamptz
);
create table public.dm_plans(id text primary key,name text not null,monthly_paise int not null check(monthly_paise>0),yearly_paise int not null check(yearly_paise>0));
insert into public.dm_plans values ('starter','Starter',19900,199900),('founder','Founder Growth',39900,349900),('growth','Growth',54900,549900);
create table public.dm_entitlements(
 business_id uuid primary key references public.dm_businesses(id) on delete restrict,
 plan_id text not null references public.dm_plans(id),cycle text not null check(cycle in ('Monthly','Yearly')),
 status text not null check(status in ('Active','Expired','Cancelled')),starts_at timestamptz not null,expires_at timestamptz not null check(expires_at>starts_at)
);
create table public.dm_founder_slots(slot int primary key check(slot between 1 and 50),business_id uuid not null unique references public.dm_businesses(id),allocated_at timestamptz not null default now());
create table public.dm_payment_orders(id uuid primary key default gen_random_uuid(),business_id uuid not null references public.dm_businesses(id),gateway_order_id text not null unique,plan_id text not null references public.dm_plans(id),cycle text not null check(cycle in ('Monthly','Yearly')),amount_paise bigint not null check(amount_paise>0),created_at timestamptz not null default now());
create table public.dm_payments(id text primary key,order_id uuid not null references public.dm_payment_orders(id),status text not null check(status in ('Captured','Failed','Pending','Refunded')),amount_paise bigint not null check(amount_paise>0),fee_paise bigint not null default 0 check(fee_paise>=0),refund_paise bigint not null default 0 check(refund_paise between 0 and amount_paise),tax_paise bigint not null default 0 check(tax_paise between 0 and amount_paise),recorded_at timestamptz not null default now());
create table public.dm_webhook_events(event_id text primary key,received_at timestamptz not null default now(),event_type text not null,processing_status text not null check(processing_status in ('received','processed','rejected')));
create table public.dm_subscription_events(id uuid primary key default gen_random_uuid(),business_id uuid not null references public.dm_businesses(id),event text not null check(event in ('Activated','Renewed','Expired','Cancelled','Refunded')),occurred_at timestamptz not null default now(),gateway_event_id text unique);
create table public.dm_expenses(id uuid primary key default gen_random_uuid(),date date not null,category text not null,amount_paise bigint not null check(amount_paise>=0));
create table public.dm_support(id uuid primary key default gen_random_uuid(),business_id uuid not null references public.dm_businesses(id),opened_at timestamptz not null default now(),subject text not null check(length(subject) between 1 and 200),category text not null,status text not null check(status in ('Open','Waiting','Closed')));
create table public.dm_security_events(id uuid primary key default gen_random_uuid(),at timestamptz not null default now(),kind text not null,outcome text not null,device text not null,alert_state text not null default 'pending' check(alert_state in ('pending','sent','suppressed')));
create table public.dm_system_checks(name text primary key,status text not null,checked_at timestamptz);
insert into public.dm_system_checks(name,status) values ('Database','Not checked'),('Authentication','Not configured'),('Payment gateway','Not configured'),('File backup','Not configured');
create table public.dm_bill_files(id uuid primary key default gen_random_uuid(),business_id uuid not null references public.dm_businesses(id),object_path text not null unique,business_date date not null,size_bytes integer not null check(size_bytes between 1 and 5000000),created_at timestamptz not null default now(),check(split_part(object_path,'/',1)=business_id::text));
create index dm_bill_files_tenant_date on public.dm_bill_files(business_id,business_date);
create index dm_orders_tenant on public.dm_payment_orders(business_id);
create index dm_support_tenant on public.dm_support(business_id);
create index dm_events_tenant on public.dm_subscription_events(business_id,occurred_at);

-- Explicit grants, no client financial writes or admin reads.
do $$ declare t text; begin
 foreach t in array array['dm_businesses','dm_plans','dm_entitlements','dm_founder_slots','dm_payment_orders','dm_payments','dm_webhook_events','dm_subscription_events','dm_expenses','dm_support','dm_security_events','dm_system_checks','dm_bill_files'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on public.%I from PUBLIC, anon, authenticated',t);
 execute format('grant select, insert, update, delete on public.%I to service_role',t);
 end loop;
end $$;
grant select on public.dm_businesses,public.dm_entitlements,public.dm_support,public.dm_bill_files,public.dm_plans to authenticated;
create policy dm_own_business on public.dm_businesses for select to authenticated using(owner_user_id=(select auth.uid()));
create policy dm_own_entitlement on public.dm_entitlements for select to authenticated using(exists(select 1 from public.dm_businesses b where b.id=business_id and b.owner_user_id=(select auth.uid())));
create policy dm_own_support on public.dm_support for select to authenticated using(exists(select 1 from public.dm_businesses b where b.id=business_id and b.owner_user_id=(select auth.uid())));
create policy dm_own_bill_files on public.dm_bill_files for select to authenticated using(exists(select 1 from public.dm_businesses b where b.id=business_id and b.owner_user_id=(select auth.uid())));
create policy dm_read_plans on public.dm_plans for select to authenticated using(true);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('dm-bill-files','dm-bill-files',false,5000000,array['image/jpeg','image/png','image/webp']);
create policy dm_bill_photo_select on storage.objects for select to authenticated using(bucket_id='dm-bill-files' and exists(select 1 from public.dm_businesses b where b.id::text=(storage.foldername(name))[1] and b.owner_user_id=(select auth.uid())));
-- Snapshot contains platform metadata only; no retailer records, bill photos or customer data.
create function public.dm_owner_snapshot() returns jsonb language sql stable security invoker set search_path='' as $$
select jsonb_build_object(
 'asOf',now(),
 'businesses',coalesce((select jsonb_agg(jsonb_build_object('id',b.id,'name',b.name,'category',b.category,'city',b.city,'owner',b.owner_name,'contact',b.contact_hint,'joined',to_char(b.created_at at time zone 'Asia/Kolkata','YYYY-MM-DD'),'lastActive',coalesce(to_char(b.last_active_at at time zone 'Asia/Kolkata','YYYY-MM-DD'),''),'plan',coalesce(p.name,'Demo'),'cycle',e.cycle,'status',case when e.status='Active' and e.expires_at<=now() then 'Expired' else coalesce(e.status,'Demo') end,'expires',to_char(e.expires_at at time zone 'Asia/Kolkata','YYYY-MM-DD')) order by b.created_at desc) from (select * from public.dm_businesses order by created_at desc limit 1000)b left join public.dm_entitlements e on e.business_id=b.id left join public.dm_plans p on p.id=e.plan_id),'[]'::jsonb),
 'payments',coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'businessId',o.business_id,'date',to_char(x.recorded_at at time zone 'Asia/Kolkata','YYYY-MM-DD'),'plan',p.name,'cycle',o.cycle,'amountPaise',x.amount_paise,'feePaise',x.fee_paise,'refundPaise',x.refund_paise,'taxPaise',x.tax_paise,'status',x.status) order by x.recorded_at desc) from(select * from public.dm_payments order by recorded_at desc limit 5000)x join public.dm_payment_orders o on o.id=x.order_id join public.dm_plans p on p.id=o.plan_id),'[]'::jsonb),
 'expenses',coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'date',x.date,'category',x.category,'amountPaise',x.amount_paise)) from(select * from public.dm_expenses order by date desc limit 2000)x),'[]'::jsonb),
 'tickets',coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'businessId',x.business_id,'opened',to_char(x.opened_at at time zone 'Asia/Kolkata','YYYY-MM-DD'),'subject',x.subject,'category',x.category,'status',x.status)) from(select * from public.dm_support order by opened_at desc limit 1000)x),'[]'::jsonb),
 'security',coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'at',x.at,'kind',x.kind,'outcome',x.outcome,'device',x.device)) from(select * from public.dm_security_events order by at desc limit 200)x),'[]'::jsonb),
 'system',coalesce((select jsonb_agg(jsonb_build_object('name',name,'status',status,'checkedAt',checked_at)) from public.dm_system_checks),'[]'::jsonb),
 'founder',jsonb_build_object('claimed',(select count(*) from public.dm_founder_slots),'limit',50),
 'device',jsonb_build_object('name','Owner laptop','status','Verified request'),
 'truncated',(select count(*)>1000 from public.dm_businesses) or (select count(*)>5000 from public.dm_payments) or (select count(*)>2000 from public.dm_expenses) or (select count(*)>1000 from public.dm_support)
)
$$;
revoke all on function public.dm_owner_snapshot() from PUBLIC, anon, authenticated;
grant execute on function public.dm_owner_snapshot() to service_role;
commit;
