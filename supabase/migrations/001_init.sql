create type public.order_status as enum ('pending','accepted','rejected','preparing','ready','picked_up','cancelled');

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, phone text,
  locale text not null default 'hi-Latn' check (locale in ('en','hi','pa','hi-Latn')),
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name_en text not null unique, name_hi text not null, name_pa text not null, name_hinglish text not null
);

create table public.shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique default auth.uid() references public.profiles on delete cascade,
  name text not null, owner_name text not null, phone text not null, address text not null,
  category_id uuid references public.categories,
  description text, logo_path text, cover_path text,
  opens_at time, closes_at time,
  is_open boolean not null default true,
  status text not null default 'pending' check (status in ('pending','approved','rejected','suspended')),
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops on delete cascade,
  category_id uuid references public.categories,
  name text not null, description text, image_path text,
  price numeric(10,2) not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  is_available boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles,
  shop_id uuid not null references public.shops,
  customer_name text not null, customer_phone text not null,
  pickup_token text not null unique,
  status public.order_status not null default 'pending',
  reject_reason text,
  total numeric(10,2) not null check (total >= 0),
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders on delete cascade,
  product_id uuid references public.products on delete set null,
  product_name text not null,
  unit_price numeric(10,2) not null,
  quantity integer not null check (quantity > 0)
);

create index on public.products (shop_id);
create index on public.orders (shop_id, created_at);
create index on public.orders (customer_id, created_at);
create index on public.order_items (order_id);

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, locale) values (new.id,
    case when new.raw_user_meta_data->>'locale' in ('en','hi','pa','hi-Latn')
         then new.raw_user_meta_data->>'locale' else 'hi-Latn' end);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.shops enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Pehle sab band, phir sirf zaroorat bhar kholo
revoke all on public.profiles, public.categories, public.shops, public.products, public.orders, public.order_items from anon, authenticated;
grant select on public.categories, public.shops, public.products to anon, authenticated;
grant select on public.profiles, public.orders, public.order_items to authenticated;
grant update (full_name, phone, locale) on public.profiles to authenticated;
grant insert (name, owner_name, phone, address, category_id, description, logo_path, cover_path, opens_at, closes_at),
      update (name, owner_name, phone, address, category_id, description, logo_path, cover_path, opens_at, closes_at, is_open)
  on public.shops to authenticated;
grant insert, update, delete on public.products to authenticated;

create policy "own profile read" on public.profiles for select to authenticated using (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "categories read" on public.categories for select using (true);
create policy "shops read" on public.shops for select using (status = 'approved' or owner_id = auth.uid());
create policy "shops create" on public.shops for insert to authenticated with check (owner_id = auth.uid());
create policy "shops update" on public.shops for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "products read" on public.products for select using (
  exists (select 1 from public.shops s where s.id = shop_id and (s.status = 'approved' or s.owner_id = auth.uid())));
create policy "products manage" on public.products for all to authenticated
  using (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()))
  with check (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()));
create policy "orders read" on public.orders for select to authenticated using (
  customer_id = auth.uid() or exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()));
create policy "items read" on public.order_items for select to authenticated using (
  exists (select 1 from public.orders o where o.id = order_id));

insert into public.categories (name_en, name_hi, name_pa, name_hinglish) values
('Grocery','किराना','ਕਰਿਆਨਾ','Kirana'),
('Dairy','डेयरी','ਡੇਅਰੀ','Doodh Dairy'),
('Bakery','बेकरी','ਬੇਕਰੀ','Bakery'),
('Fruits and vegetables','फल और सब्ज़ी','ਫਲ ਅਤੇ ਸਬਜ਼ੀਆਂ','Phal aur Sabzi'),
('Stationery','स्टेशनरी','ਸਟੇਸ਼ਨਰੀ','Stationery');
