-- Выполните этот SQL-код в Supabase: SQL Editor -> New query -> Run

create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    full_name text not null,
    username text unique not null,
    email text unique not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

create policy "Пользователи могут создавать свой профиль"
on public.profiles
for insert
to authenticated, anon
with check (true);

create policy "Пользователи могут читать свой профиль"
on public.profiles
for select
to authenticated
using (auth.uid() = id);
