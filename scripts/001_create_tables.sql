-- Create users table (extends auth.users with role information)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  phone text,
  role text not null check (role in ('client', 'admin')),
  created_at timestamp with time zone default now()
);

alter table public.users enable row level security;

-- Users can view their own data
create policy "users_select_own"
  on public.users for select
  using (auth.uid() = id);

-- Users can update their own data
create policy "users_update_own"
  on public.users for update
  using (auth.uid() = id);

-- Admins can view all users
create policy "users_select_admin"
  on public.users for select
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );

-- Create trucks table
create table if not exists public.trucks (
  id uuid primary key default gen_random_uuid(),
  plate_number text not null unique,
  model text not null,
  capacity numeric not null,
  status text not null check (status in ('available', 'in_use', 'maintenance')),
  created_at timestamp with time zone default now()
);

alter table public.trucks enable row level security;

-- Only admins can manage trucks
create policy "trucks_admin_all"
  on public.trucks for all
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );

-- Clients can view available trucks
create policy "trucks_select_client"
  on public.trucks for select
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'client'
    )
  );

-- Create drivers table
create table if not exists public.drivers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  license_number text not null unique,
  status text not null check (status in ('available', 'on_trip', 'off_duty')),
  created_at timestamp with time zone default now()
);

alter table public.drivers enable row level security;

-- Only admins can manage drivers
create policy "drivers_admin_all"
  on public.drivers for all
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );

-- Clients can view available drivers
create policy "drivers_select_client"
  on public.drivers for select
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'client'
    )
  );

-- Create shipments table
create table if not exists public.shipments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.users(id) on delete cascade,
  driver_id uuid references public.drivers(id) on delete set null,
  truck_id uuid references public.trucks(id) on delete set null,
  pickup_location text not null,
  delivery_location text not null,
  cargo_description text not null,
  cargo_weight numeric not null,
  status text not null check (status in ('pending', 'assigned', 'in_transit', 'delivered', 'cancelled')),
  payment_status text not null check (payment_status in ('pending', 'paid')),
  amount numeric not null,
  scheduled_date date not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

alter table public.shipments enable row level security;

-- Clients can view their own shipments
create policy "shipments_select_own"
  on public.shipments for select
  using (auth.uid() = client_id);

-- Clients can create their own shipments
create policy "shipments_insert_own"
  on public.shipments for insert
  with check (auth.uid() = client_id);

-- Admins can view all shipments
create policy "shipments_select_admin"
  on public.shipments for select
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );

-- Admins can update all shipments
create policy "shipments_update_admin"
  on public.shipments for update
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );

-- Create notifications table
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  shipment_id uuid references public.shipments(id) on delete cascade,
  message text not null,
  is_read boolean default false,
  created_at timestamp with time zone default now()
);

alter table public.notifications enable row level security;

-- Users can view their own notifications
create policy "notifications_select_own"
  on public.notifications for select
  using (auth.uid() = user_id);

-- Users can update their own notifications
create policy "notifications_update_own"
  on public.notifications for update
  using (auth.uid() = user_id);

-- Admins can create notifications
create policy "notifications_insert_admin"
  on public.notifications for insert
  with check (
    exists (
      select 1 from public.users
      where id = auth.uid() and role = 'admin'
    )
  );
