# Panduan Setup Produksi & Admin Auth — MantaWave KKP

Dokumen ini berisi langkah konfigurasi manual Supabase & Vercel, provisioning akun admin + Google Authenticator (TOTP), prosedur recovery, serta rollback plan sesuai `ADMIN_AUTH_SPEC_NEXTJS.md`.

## 1. Environment Variables (Vercel & Lokal)

Isi di **Vercel → Project Settings → Environment Variables** (pisahkan Production / Preview / Development):

| Variable | Contoh / Sumber | Catatan |
|---|---|---|
| `SUPABASE_URL` | `https://pimfkdgkklcwvmuwdfil.supabase.co` | Server-only (jangan pakai `NEXT_PUBLIC_`) |
| `SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_...` (Settings → API Keys) | Server-only; seluruh query tunduk pada RLS |
| `APP_ORIGIN` | `https://mantawave-kkp.vercel.app` | Pisahkan dengan koma jika ada custom domain tambahan |

> **Dilarang** memasukkan `SUPABASE_SECRET_KEY` / `service_role` ke Vercel runtime, `NEXT_PUBLIC_*`, atau Git.

## 2. Pengaturan Manual Supabase Dashboard

Buka project Supabase (`fasilitas-roum` / `pimfkdgkklcwvmuwdfil`):

1. **Matikan Public Signup**  
   `Authentication → Sign In / Providers → User Signups`: matikan **Allow new users to sign up**. Aplikasi publik MantaWave tidak memerlukan akun user biasa; hanya admin yang di-provision oleh pemilik.
2. **Site URL & Redirect URLs**  
   `Authentication → URL Configuration`:
   - Site URL: `https://mantawave-kkp.vercel.app`
   - Redirect URLs: daftarkan URL eksplisit saja (tanpa wildcard bebas).
3. **Pengaturan MFA TOTP**  
   `Authentication → Multi-Factor Authentication (MFA)`:
   - Pastikan **TOTP Challenge & Verification** aktif.
   - Setelah seluruh akun admin selesai di-provision (Bagian 3), matikan **TOTP Enrollment API** bila tidak ada kebutuhan pendaftaran faktor baru, tetapi **tetap aktifkan Challenge/Verification API**.
4. **JWT Expiry**  
   `Authentication → Sessions / JWT Settings`: default 3600 detik (1 jam) sudah memadai; dapat diperketat menjadi 900–1800 detik (15–30 menit) jika diinginkan.
5. **Rate Limits Supabase Auth**  
   `Authentication → Rate Limits`: pertahankan batas bawaan aktif (melindungi akses langsung ke endpoint Auth API Supabase).

## 3. Provisioning Akun Admin & Google Authenticator (Owner-Only)

Jangan pernah membuat akun admin lewat UI publik atau menyimpan password/secret di repository.

1. Siapkan password acak unik minimal **16 karakter** dan simpan di password manager.
2. Jalankan script privat di terminal lokal pemilik (tidak di-deploy ke publik):

```powershell
$env:SUPABASE_URL="https://pimfkdgkklcwvmuwdfil.supabase.co"
$env:SUPABASE_PUBLISHABLE_KEY="sb_publishable_..."
$env:SUPABASE_SECRET_KEY="sb_secret_atau_service_role_dari_dashboard"
$env:ADMIN_EMAIL="admin@kkp.go.id"
$env:ADMIN_PASSWORD="password-acak-minimal-16-karakter"
$env:ADMIN_LABEL="Admin Utama Biro Umum"
node scripts/provision-admin.mjs
```

3. Script akan membuat file HTML QR sementara di folder temp lokal (tanpa mencetak TOTP secret ke terminal), meminta 6 digit kode pertama dari Google Authenticator, menghapus file QR otomatis, lalu mengaktifkan `public.admin_access.active = true` hanya jika verifikasi AAL2 berhasil.
4. Bersihkan variabel sensitif dari shell setelah selesai:
   `Remove-Item Env:SUPABASE_SECRET_KEY, Env:ADMIN_PASSWORD`

### Menambah Admin ke-2, ke-3, dan Seterusnya (Klaim QR Mandiri Sekali Pakai)

Ada dua cara menambah admin baru:

**Cara 1 — Admin baru klaim QR sendiri di HP masing-masing (paling praktis untuk tim beda lokasi):**
1. Pastikan di Supabase Dashboard (`Authentication → Multi-Factor Authentication`), **TOTP Enrollment API** dan **TOTP Challenge & Verification** dalam keadaan **AKTIF**. *(Keamanan akun admin lain tetap terjaga: Supabase memblokir AAL1 meng-enroll faktor ke-2 pada akun yang sudah verified).*
2. Buat user baru di Supabase Dashboard (`Authentication → Users → Add user → Create new user`, centang `Auto Confirm User`) dengan password acak kuat minimal **16 karakter**.
3. Aktifkan allowlist dengan izin klaim QR sekali pakai di Supabase SQL Editor:
   ```sql
   insert into public.admin_access (user_id, active, allow_mfa_setup, label)
   values ('<UUID_ADMIN_BARU>', true, true, 'Admin 2 Biro Umum')
   on conflict (user_id) do update set active = true, allow_mfa_setup = true;
   ```
4. Kirim email + password awal ke admin baru lewat jalur privat. Saat ia login pertama kali di `/admin/login`, ia akan diarahkan ke `/admin/verify` yang otomatis menampilkan **QR Code Google Authenticator** (dashboard tetap terkunci sampai selesai). Begitu ia scan QR dan memasukkan 6 digit kode pertama, `allow_mfa_setup` otomatis dikunci kembali ke `false` dan login berikutnya hanya meminta 6 digit kode OTP tanpa QR lagi.

**Cara 2 — Provisioning langsung di laptop owner:**
Jalankan `node scripts/provision-admin.mjs` dengan `ADMIN_EMAIL`, `ADMIN_PASSWORD`, dan `ADMIN_LABEL` unik per orang. Jangan pernah berbagi 1 akun/QR untuk beberapa admin.

## 4. Vercel WAF Rate Limiting

Di **Vercel Dashboard → Project → Firewall → Configure → Add Rule**:
- **Plan Hobby** mendukung 1 custom rate-limit rule.
- Buat 1 rule untuk melindungi endpoint autentikasi admin:
  - **If**: Request Path starts with `/api/auth/admin/` AND Request Method equals `POST`
  - **Action**: Rate Limit — **10 requests per 60 seconds** per IP, response status **429**.
- Catatan: Vercel Hobby khusus penggunaan nonkomersial; untuk operasional instansi/komersial, pastikan paket Vercel sesuai ketentuan lisensi.

## 5. Pencabutan Hak & Recovery Admin

- **Pencabutan seketika (Revoke Admin)**:
  Jalankan di Supabase SQL Editor:
  ```sql
  update public.admin_access set active = false where user_id = '<UUID_ADMIN>';
  ```
  Seluruh request admin berikutnya (halaman, `/api/admin/*`, dan direct Supabase Data API) langsung ditolak oleh `requireAdmin()` dan RLS.
- **Recovery (HP/Google Authenticator hilang)**:
  1. Nonaktifkan `admin_access.active = false` terlebih dahulu.
  2. Cabut sesi/faktor lama melalui Supabase Dashboard → Authentication → Users.
  3. Verifikasi identitas admin secara offline (di luar aplikasi).
  4. Jalankan ulang prosedur provisioning di Bagian 3, lalu aktifkan kembali `admin_access.active = true`.
  5. Jangan membuat bypass OTP atau reset MFA publik.

## 6. Batasan yang Perlu Diketahui

- **Access Token Expiry setelah Logout**: `POST /api/auth/admin/logout` memanggil `auth.signOut({ scope: 'local' })` dan menghapus semua cookie admin + CSRF di browser. Refresh token tidak dapat dipakai lagi, namun access token JWT yang sudah dicuri sebelumnya tetap valid secara kriptografis hingga waktu expiry-nya habis (default 1 jam; dapat dikurangi via JWT Expiry Supabase). Pencabutan hak admin seketika tetap dijamin lewat `admin_access.active = false`.
- **Retensi Log Audit**: Event login/MFA/logout/denied dicatat dalam JSON terstruktur ke log fungsi server Vercel (tanpa password/OTP/token/cookie). Retensi log mengikuti paket Vercel dan Supabase yang digunakan.

## 7. Rollback Plan

1. **Aplikasi**: Revert atau redeploy commit stabil sebelumnya dari branch `main` di Vercel Dashboard (Instant Rollback).
2. **Database**: Schema baru bersifat aditif (`admin_access`, `bookings`, `public_schedule`, `giat_posts`, bucket `kartu-pegawai` & `giat-covers`). Jangan drop tabel produksi saat rollback; cukup nonaktifkan akses melalui `admin_access.active = false` jika perlu menghentikan sementara akses admin.
