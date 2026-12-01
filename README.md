# StackPlus Studio website and CMS

Source dan aset dalam repositori ini milik StackPlus Studio. Hak kepemilikan dan pembatasan distribusi yang berlaku tetap dipertahankan. Jangan mempublikasikan source, kredensial, atau aset tanpa izin.

## Arsitektur

Website memakai Next.js App Router, React, Tailwind CSS 3 dan Plus Jakarta Sans lokal. Prisma dengan adapter Neon mengakses PostgreSQL. Konten meliputi portfolio, paket layanan dan statistik situs. Panel admin memakai bcrypt, JWT HS256 dan cookie HTTP-only; ini bukan autentikasi Supabase atau sistem RLS.

Foto portfolio disimpan di Vercel Blob. Form publik memakai FormSubmit, jadwal konsultasi membuka Calendly, CTA paket membuka WhatsApp, dan chatbot mengirim pesan ke backend AI eksternal. Koneksi tersebut perlu dikonfigurasi dan diverifikasi pada deployment masing-masing.

Baca [DESIGN.md](./DESIGN.md) sebelum mengubah UI dan [audit awal](./anti-slop/audit-stackplus-2026-11-30.md) untuk konteks remediation.

## Pengembangan lokal

Gunakan Node.js yang memenuhi engine Next.js dan Prisma terpasang (Node 20.19+, 22.12+, atau versi kompatibel yang lebih baru). Gunakan npm dan [package-lock.json](./package-lock.json), jangan mencampur package manager.

1. Salin [.env.example](./.env.example) menjadi .env.local dan isi environment untuk development.
2. Jalankan `npm ci`. Postinstall menjalankan Prisma generate, sehingga tooling development diperlukan pada tahap instalasi/build.
3. Jalankan `npm run db:deploy` untuk menerapkan migrasi pada database development yang dipilih. Jangan menjalankan reset atau seed terhadap database berisi konten produksi.
4. Jalankan `npm run dev`, kemudian buka localhost:3000.

`DATABASE_URL` dipakai adapter Neon. `DIRECT_URL` opsional untuk Prisma CLI. Prisma CLI memerlukan koneksi PostgreSQL yang dapat menjangkau server database. Jangan memasukkan URL database atau token ke environment berawalan NEXT_PUBLIC.

`AUTH_SECRET` harus acak dan minimal 32 karakter. `ADMIN_EMAIL` dan `ADMIN_PASSWORD` hanya dipakai seed awal. Mengubahnya tidak otomatis mengubah akun yang sudah ada. Script seed juga dapat membuat data contoh jika tabel kosong; tinjau dahulu [prisma/seed.ts](./prisma/seed.ts).

## Build dan pemeriksaan

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm audit
npm audit --omit=dev
npm start
```

Build menjalankan Prisma generate dan dapat membaca konten CMS untuk prerendering. Pasang development dependencies pada tahap build; Prisma CLI berada di devDependencies. Jangan menghapus generated client sebelum runtime. Pengujian integrasi database dan browser membutuhkan environment terpisah yang dijelaskan pada laporan remediation.

## Sesi admin dan limiter login

Migrasi [security_sessions](./prisma/migrations/20261130123000_security_sessions/migration.sql) menambahkan versi sesi akun dan bucket limiter login di PostgreSQL yang sudah digunakan. Terapkan migrasi sebelum merilis source ini.

Token diperiksa terhadap akun, versi sesi dan fingerprint hash password pada setiap pemeriksaan otorisasi. Perubahan passwordHash, penghapusan akun, atau penambahan sessionVersion membatalkan token lama. Sign out mencabut seluruh sesi akun yang sama, lalu menghapus cookie.

```sh
npm run admin:revoke -- admin@example.com
```

Limiter memakai operasi database atomik, bukan Map per instance. Maksimum lima upaya per akun per 15 menit; batas sumber membatasi pembuatan key. Key disimpan sebagai hash dan bucket kedaluwarsa dibersihkan saat trafik login masuk. Saat database gagal, login ditolak sementara.

X-Forwarded-For tidak dipercaya secara default. Pada Vercel, aplikasi memakai header ingress x-vercel-forwarded-for. Untuk hosting lain, AUTH_TRUSTED_PROXY_HEADER hanya boleh diisi jika proxy menimpa header itu dan origin tidak bisa diakses langsung. Tanpa ingress tepercaya, aplikasi memakai bucket sumber bersama yang konservatif.

## Blob dan upload

Isi BLOB_STORE_ID atau BLOB_PUBLIC_HOSTNAME untuk store yang sama dengan BLOB_READ_WRITE_TOKEN. Next Image dan validasi CMS hanya menerima host store tersebut pada jalur portfolio. Jangan mengganti hostname menjadi wildcard seluruh store publik.

Upload hanya menerima JPEG, PNG atau WebP landscape, maksimal 4 MB, 8192 piksel per sisi dan 32 megapiksel. Server memeriksa isi dan MIME. Gambar baru masuk portfolio/uploads/. Penghapusan draft mengecek bahwa URL belum digunakan portfolio.

Pembersihan saat browser ditutup tidak dapat dijamin. Jalankan pemeriksaan berkala untuk upload yang terputus:

```sh
npm run uploads:cleanup
npm run uploads:cleanup -- --apply
```

Default adalah dry run. Perintah --apply menghapus hanya file staging berusia lebih dari 24 jam yang tidak direferensikan portfolio. Penghapusan tidak mencakup aset lama di luar prefix staging.

## Header dan integrasi

HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy dan Permissions-Policy dipasang pada respons aplikasi. CSP dasar melarang object, frame embedding dan perubahan base URI. Kebijakan origin yang lebih lengkap masih Report-Only agar integrasi Next.js dan layanan eksternal bisa diamati sebelum enforcement. Inline script/style masih diperlukan oleh implementasi sekarang; jangan mengklaim CSP ini sebagai perlindungan XSS penuh.

Periksa header pada domain deployment, bukan hanya localhost. Aktifkan observasi pelanggaran CSP di browser sebelum memperketat kebijakan. Pastikan NEXT_PUBLIC_AI_API_URL memakai HTTPS pada production dan backend mengizinkan origin situs yang benar.

Perubahan deskripsi paket dan ringkasan CMS harus menjaga nama, fitur dan fakta bisnis. Klaim hasil, SLA, batas support atau kemampuan baru memerlukan verifikasi pemilik bisnis.

© 2026 StackPlus Studio. All rights reserved.
