-- Run once in the Supabase SQL editor after applying the migrations.
-- Replace the passcode with the same value you put in ADMIN_SECRET.
insert into private.config (key, value)
values ('admin_secret_hash', extensions.crypt('choose-a-long-random-passcode', extensions.gen_salt('bf')))
on conflict (key) do update set value = excluded.value;
