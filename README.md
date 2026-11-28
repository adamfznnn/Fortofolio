# Setup (sekali saja)

1. Buat project di supabase.com. Authentication -> Users -> Add user (email + password admin Anda).
2. SQL Editor: ganti `GANTI_EMAIL_ADMIN` di `supabase/schema.sql` dengan email admin, lalu Run. Setelah itu Run `supabase/seed.sql` (6 project awal).
3. Authentication -> Sign In / Providers -> matikan "Allow new users to sign up".
4. Project Settings -> API: salin Project URL dan anon public key ke `js/supabase.js`.
5. Push ke GitHub, import di Vercel (Framework: Other). Lalu Supabase -> Authentication -> URL Configuration -> Site URL = URL Vercel Anda.
6. Buka `https://domain-anda/admin`, login, tambah project lewat form.

Menguji lokal: jangan buka file langsung (file://). Jalankan `npx serve` atau Live Server VS Code.
