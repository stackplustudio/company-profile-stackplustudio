# Audit website StackPlus Studio

Tanggal: 30 November 2026  
Commit acuan: `fb04f91`  
Mandat: audit dan dokumentasi saja. Tidak melakukan perbaikan kode, konfigurasi, konten database, dependency, atau commit.

## 1. Executive summary

StackPlus mempunyai identitas visual yang sudah terbentuk: biru, latar krem, Plus Jakarta Sans, logo, foto tim, dan showcase produk. Identitas ini layak dipertahankan. Arsitektur App Router, pemisahan komponen, validasi server, serta metadata dasar memberi fondasi cukup baik.

Prioritas utama adalah dependensi Next.js dalam rentang advisori Critical, hambatan aksesibilitas berulang, canonical indeks layanan yang salah, dan konten penjualan yang tidak konsisten. Browser juga membuktikan race condition pricing: respons kategori sebelumnya dapat menimpa kategori yang sedang dipilih. Error API dapat ditampilkan seolah tidak ada paket.

Penilaian keseluruhan: fondasi visual dan teknis cukup baik, tetapi website belum dapat dinyatakan tuntas dari sisi aksesibilitas, ketahanan, kebersihan konten, dan pemeliharaan keamanan. Lint dan TypeScript lulus; kedua pemeriksaan itu tidak mendeteksi seluruh masalah perilaku yang ditemukan.

| Severity | Temuan |
| --- | ---: |
| Critical | 1 |
| High | 6 |
| Medium | 22 |
| Low | 7 |
| Total | 36 |

| Status bukti | Temuan |
| --- | ---: |
| Terkonfirmasi | 24 |
| Potensial | 6 |
| Rekomendasi | 6 |

**Critical pada SEC-01 adalah klasifikasi dependensi terdampak. Audit tidak membuktikan bahwa server produksi telah dieksploitasi atau bahwa semua prasyarat RCE ada pada deployment produksi.**

Urutan tindakan setelah persetujuan: triage dependensi; koreksi canonical dan asset social; tangani aksesibilitas; koreksi informasi layanan/KPI; perbaiki konsistensi data async; kemudian optimasi dan pemeliharaan. Tidak diperlukan major redesign untuk menangani temuan ini.

## 2. Metode dan batasan

### Sumber dan metode

- Membaca keenam skill: `antislop`, `antislop-ui`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`, `antislop-copywriting`. Semuanya digunakan sebagai rubrik audit. Larangan pengguna untuk memperbaiki source mengalahkan instruksi skill yang mengharuskan memperbaiki gate sebelum penyerahan.
- Eksplorasi struktur dimulai dengan Codebase Memory MCP. Indeks lama menunjuk direktori berbeda; workspace aktif diindeks ulang dengan `persistence: false`. Menggunakan list_projects, index_repository, index_status, get_graph_schema, get_architecture, search_graph, trace_path, serta check_index_coverage.
- Indeks aktif bertanggal `2026-11-30T10:04:30Z`: 706 node, 1.638 edge, 109 file terindeks. Inventaris source first-party mencakup 93 file TS/TSX/CSS di luar generated client. Coverage 58 jalur bukti diperiksa. Generated Prisma, asset/font, dan environment privat memang tidak tercakup graph; bagian relevan diperiksa langsung. Coverage graph adalah best effort, bukan bukti kelengkapan mutlak.
- Membaca source aktual untuk mengonfirmasi graph, serta panduan Next.js versi terpasang tentang Proxy, data security, dan metadata. Penamaan `proxy.ts` merupakan konvensi Next.js 16 yang sah.
- Menjalankan server development lokal pada loopback, memeriksa browser, DOM/accessibility tree, console, keyboard, filter, dan metadata. Menjalankan axe-core 4.11 pada empat halaman representatif.
- Reflow diperiksa menggunakan ukuran CSS viewport yang dibaca kembali. Edge headless/CDP mengonfirmasi viewport 320, 375, 800, dan 1.440 px. Screenshot integrated browser awal mempunyai ketidakcocokan ukuran capture; artefak tool tersebut tidak dijadikan bukti kerusakan website. Konfirmasi screenshot desktop dan web 320 px dilakukan terpisah melalui CDP.
- Memeriksa semua 22 kombinasi kategori API layanan, robots, sitemap, proteksi admin anonim, dependency audit, serta HEAD domain produksi. Advisori penting dikonfirmasi melalui GitHub Advisory API.
- Simulasi 503 dan respons tidak berurutan menggunakan interception browser; data sintetis tidak masuk database atau Blob.

### Definisi

Terkonfirmasi: direproduksi atau dapat ditunjukkan langsung pada source/output. Jika gangguan runtime tidak diuji, bukti source dinyatakan secara eksplisit. Potensial: ada jalur risiko dengan prasyarat yang belum diuji. Rekomendasi: peningkatan yang beralasan, bukan klaim implementasi sekarang pasti rusak.

Critical memerlukan triage segera karena potensi kompromi besar. High berdampak luas pada akses, informasi, kepercayaan, atau indexing. Medium berdampak nyata tetapi lebih terbatas/bersyarat. Low bersifat lokal atau pemeliharaan. Label impact axe dan severity transitive package tidak otomatis menjadi severity audit aplikasi.

### Batasan

- Runtime utama adalah checkout lokal beserta data environment lokal. HEAD produksi hanya memverifikasi header publik, bukan kesetaraan commit atau seluruh deployment.
- Tidak memakai kredensial admin, tidak login sukses, tidak menyimpan/menghapus data CMS, tidak mengunggah gambar, tidak menjalankan seed/migrasi, dan tidak mengirim form, email, WhatsApp, booking, atau pesan ke backend AI.
- CMS setelah login diperiksa melalui source. CRUD sukses, pengalaman admin terautentikasi, CORS/auth backend FastAPI eksternal, dan kebijakan backend AI belum diuji end-to-end.
- Tidak melakukan exploit RCE/DoS, brute force, load test, atau pemindaian seluruh riwayat Git. Tidak ada klaim website bebas dari semua secret atau vulnerability.
- Tidak menjalankan production build melalui script proyek karena memanggil `prisma generate` yang menghasilkan kode. Kompilasi development berhasil; production build tetap belum diverifikasi.
- Core Web Vitals lapangan/p75, Lighthouse, INP/CLS produksi, ukuran bundle produksi, serta performa perangkat/jaringan ponsel fisik **belum diukur**. Waktu kompilasi development tidak dipakai sebagai metrik pengguna.
- Pointer automation seluruh tab tidak selesai karena intersepsi pointer/geometri pada sesi integrated browser. Pemeriksaan API seluruh kategori selesai; interaksi tab representatif dan race condition diuji terpisah. Tidak diklaim bahwa seluruh kontrol telah diklik dan lulus.

## 3. Arsitektur dan cakupan

Next.js 16.2.4 App Router, React 19.2.4, Tailwind CSS 3, dan font lokal membentuk frontend. Konten publik memakai komponen server; navbar, motion, chatbot, pricing, dan form CMS memakai client component. Prisma 7.10.0 dengan adapter Neon mengakses PostgreSQL. Empat model utamanya Portfolio, ServicePricing, AdminUser, dan SiteStat.

Proxy mengecek JWT; layout dashboard mengecek sesi lagi. Enam mutasi konten dan upload mempunyai pemeriksaan admin. Login memakai bcrypt, JWT HS256, dan cookie HttpOnly/SameSite=Lax/Secure pada production. Media memakai Vercel Blob. Form publik menuju FormSubmit; booking menuju Calendly; CTA layanan menuju WhatsApp; chatbot menuju API eksternal.

Sumber: [manifest](../package.json), [skema](../prisma/schema.prisma), [db](../src/lib/db.ts), [auth](../src/lib/auth.ts), [proxy](../src/proxy.ts), [actions](../src/app/admin/actions.ts), [site](../src/lib/site.ts).

| Halaman/fitur | Cakupan dan hasil dasar |
| --- | --- |
| `/` | Browser, DOM, axe, keyboard, showcase, marquee, statistik, CTA; 200. |
| `/about` | Browser, axe, tim, foto, nilai, sosial, CTA; 200. |
| `/service` | Browser, lima kartu layanan, metadata, CTA; 200; canonical keliru. |
| `/service/web-development` | Browser, paket, metadata, tab, failure/race simulation, reflow 320 px; 200. |
| `/service/mobile-development` | Browser, paket, tab, metadata, reflow; 200. |
| `/service/ai-chatbot` | Browser, paket, tab, metadata; 200. |
| `/service/ui-ux-design` | Browser, tiga paket, metadata; 200. |
| `/service/branding-design` | Browser, dua kategori, paket, metadata; 200. |
| `/portfolio` | Browser, ketujuh proyek, metadata, URL filter, empty state; 200. |
| Filter portfolio | Semua enam URL diperiksa: All, UI_UX, WEB, APPS, AI_CHATBOT, BRANDING. Kategori kosong menampilkan empty state; bukan otomatis masalah. |
| `/portfolio/stackplus-transcribeplus` | Browser, canonical, OG, schema, preview, demo href; 200. |
| `/portfolio/stackplus-hris` | Pemeriksaan sama; 200; catatan editorial masih tampil. |
| `/portfolio/stackplus-pos` | Pemeriksaan sama; 200. |
| `/portfolio/stackplus-erp` | Pemeriksaan sama; 200. |
| `/portfolio/stackplus-barbershop` | Pemeriksaan sama; 200. |
| `/portfolio/stackplus-sids` | Pemeriksaan sama; 200. |
| `/portfolio/stackplus-tokomu` | Pemeriksaan sama; 200. AI assistant tertulis sebagai rencana, tidak diperlakukan sebagai fitur terkirim. |
| Proyek tidak ditemukan | UI not found dan noindex. Respons streaming 200 tidak otomatis dinilai soft-404 bermasalah. |
| Rute tidak dikenal | 404. |
| `/contact` | Browser, axe, label, validasi kosong, form action, email/sosial; 200; tidak mengirim form. |
| `/privacy`, `/terms` | Browser, heading, metadata, isi; 200; tanpa putusan kepatuhan hukum. |
| `/admin/login` | Browser, label, autocomplete, noindex, pending/error source; 200; tanpa login sukses. |
| `/admin`, `/admin/portfolios`, `/admin/services`, `/admin/stats` | GET anonim semuanya 307 ke login; source dashboard/listing diperiksa. |
| Create/edit portfolio, service, stats | Keenam halaman dan seluruh form terkait diperiksa melalui source, termasuk data awal, validasi, upload, dan mutasi; belum runtime terautentikasi. |
| `/api/services` | Semua 22 kombinasi kategori 200 dengan data; type invalid 400. |
| `/api/admin/upload` | GET dan POST anonim 401; source MIME whitelist, 4 MB, landscape, dan dimensi diperiksa; tidak mengunggah file. |
| `/robots.txt`, `/sitemap.xml` | 200; sitemap 19 URL: 12 statis dan tujuh detail proyek. |
| Chatbot | Buka/tutup, fullscreen, fokus/Escape, reduced motion; tidak menguji jawaban backend aktual. |

## 4. Security

### SEC-01. Next.js berada dalam rentang advisori Critical

Kategori: Security  
Severity: Critical  
Status: Terkonfirmasi  
Lokasi: [manifest](../package.json), [lockfile](../package-lock.json), [image config](../next.config.ts), [proxy](../src/proxy.ts).

Bukti: Next.js terkunci pada 16.2.4 dan sharp 0.34.5. npm audit memberi label Critical. GitHub Advisory API mengonfirmasi GHSA-p293-qw3h-jr36 untuk server Windows dan Next 16.x sebelum 16.3.3, GHSA-2xp9-vwfh-vxw4 pada optimasi AVIF, serta GHSA-267c-6grr-h53f pada transport App Router/proxy. Aplikasi menggunakan App Router, Server Actions, proxy, dan image optimizer. Allowlist menerima seluruh subdomain public Vercel Blob, bukan hanya store aplikasi.

Dampak: potensi kompromi/gangguan bergantung pada OS server, jalur pemrosesan, tipe input, dan deployment. Windows workstation audit tidak membuktikan OS produksi. Tidak menemukan penggunaan next/og ImageResponse atau Cache Components sebagai dasar menyatakan semua advisori Next berlaku. Normal GET admin anonim ditolak dan pemeriksaan layout/action tetap memberi pertahanan tambahan. Tidak dilakukan exploit.

Rekomendasi: triage segera semua advisori versi terpasang dan siapkan pembaruan teruji. Snapshot npm tanggal audit menawarkan Next 16.4.6, bukan jaminan versi terbaru saat implementasi nanti. Patch minimum satu advisori belum tentu menutup advisori lain. Evaluasi hostname Blob per-store dan uji regresi auth, Server Actions, serta gambar.

### SEC-02. Advisori dependency lain belum ditangani

Kategori: Security  
Severity: High  
Status: Terkonfirmasi  
Lokasi: [manifest](../package.json), [lockfile](../package-lock.json), [validation](../src/lib/validation.ts), [upload](../src/app/api/admin/upload/route.ts).

Bukti: audit semua dependency melaporkan 22 entri paket: 1 Critical, 12 High, 9 Moderate. Omit dev: 15 entri, terdiri dari 1 Critical, 12 High, 2 Moderate. Ini jumlah entri paket, bukan CVE unik atau exploit berhasil. Contoh lain: Zod 4.6.5, undici 6.29.0, effect 3.20.0, deepmerge-ts 7.1.5. GHSA-mrhx-c7xc-m3w5 mengonfirmasi isu konsumsi memori pada koleksi tertentu di Zod sebelum 4.6.6.

Dampak: utang keamanan mencakup runtime dan tooling. Validasi mutasi di belakang requireAdmin, sehingga bukan bukti validasi publik tanpa auth. Prisma CLI terdaftar sebagai dependency produksi dan membawa mysql2, tetapi aplikasi memakai PostgreSQL; keberadaan mysql2 tidak membuktikan jalur MySQL website tereksploitasi. Label prod npm tidak membuktikan setiap paket dipanggil request publik.

Rekomendasi: petakan penggunaan langsung/transitif dan perbarui secara teruji. Pisahkan tooling dari runtime. Jangan otomatis menjalankan audit fix --force: sebagian saran rantai Blob berupa downgrade lintas-rentang yang membutuhkan penilaian kompatibilitas. Next/sharp yang telah dibahas SEC-01 tidak dihitung lagi sebagai exploit aplikasi terpisah.

### SEC-03. Header hardening tertentu belum tersedia pada domain publik

Kategori: Security  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [next.config.ts](../next.config.ts), [proxy](../src/proxy.ts), respons HEAD domain produksi pada tanggal audit.

Bukti: HEAD publik 200 tidak memiliki Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, dan Permissions-Policy. Source tidak menetapkannya. HSTS sudah aktif: max-age=63072000; tidak dilaporkan hilang.

Dampak: mitigasi framing, sumber script, MIME sniffing, referrer, dan fitur browser belum dinyatakan eksplisit. Ini kekurangan pertahanan tambahan, bukan bukti XSS atau pengambilalihan akun telah terjadi.

Rekomendasi: tetapkan kebijakan sesuai Next.js dan integrasi Blob/FormSubmit/Calendly/API AI. Pertimbangkan CSP Report-Only lebih dahulu. Verifikasi halaman, API, redirect, login, dan respons error produksi setelah perubahan disetujui.

### SEC-04. Penyisipan JSON-LD proyek belum mengamankan delimiter HTML

Kategori: Security  
Severity: Medium  
Status: Potensial  
Lokasi: [detail proyek](<../src/app/portfolio/[slug]/page.tsx>) baris 55-80; [portfolioSchema](../src/lib/validation.ts).

Bukti: judul/ringkasan/properti CMS masuk JSON.stringify lalu dangerouslySetInnerHTML. Validasi panjang tidak melarang penutup script. Probe render React di memori memperlihatkan literal penutup script masih terdapat pada HTML hasil render. Tidak menyimpan payload atau menjalankan script pada aplikasi. JSON escaping tanda kutip berbeda dari escaping delimiter HTML.

Dampak: konten berbahaya dari akun admin yang disalahgunakan atau alur impor berpotensi keluar dari elemen JSON-LD. Tidak menemukan jalur input publik tanpa autentikasi untuk menulis field tersebut. JSON-LD organisasi yang datanya konstan tidak disamakan dengan input CMS ini.

Rekomendasi: gunakan serialisasi yang aman untuk konteks HTML, termasuk escaping karakter kurang-dari; uji delimiter tanpa mengeksekusi payload. CSP merupakan pertahanan tambahan, bukan pengganti encoding.

### SEC-05. Rate limit login hanya lokal proses dan key tidak disapu berkala

Kategori: Security  
Severity: Medium  
Status: Potensial  
Lokasi: [auth](../src/lib/auth.ts) baris 77-97; [loginAction](../src/app/admin/actions.ts) baris 19-35.

Bukti: Map in-memory membatasi lima percobaan per 15 menit berdasarkan IP:email. State tidak dibagi antar-instance dan hilang saat proses berganti. Key kedaluwarsa tidak disapu berkala; key lama hanya ditimpa saat dipakai kembali atau dihapus ketika login sukses. IP berasal dari X-Forwarded-For.

Dampak: efektivitas berkurang pada deployment multi-instance/rotasi key, dan cardinality Map dapat bertambah. Spoofability IP bergantung pada reverse proxy produksi; tidak dinyatakan sebagai bypass yang sudah dibuktikan. Tidak melakukan brute force atau uji konsumsi memori.

Rekomendasi: periksa trust boundary IP; gunakan limiter bersama sesuai model deployment, pembatas global/IP yang tepat, serta expiry/cleanup. Pertahankan pesan login generik yang sudah ada.

### SEC-06. JWT sesi tidak memiliki revokasi server

Kategori: Security  
Severity: Medium  
Status: Potensial  
Lokasi: [auth](../src/lib/auth.ts) baris 7-61; [AdminUser](../prisma/schema.prisma); [logoutAction](../src/app/admin/actions.ts).

Bukti: token delapan jam diverifikasi melalui signature/payload, tanpa pengecekan akun, perubahan password, session version, atau daftar revokasi. Logout menghapus cookie, bukan membatalkan token yang sudah disalin.

Dampak: token yang dicuri atau sesi akun yang dicabut secara operasional berpotensi tetap valid sampai kedaluwarsa, kecuali secret dirotasi. Cookie HttpOnly/Secure adalah mitigasi yang benar tetapi bukan revokasi. Tidak menemukan janji UI bahwa revokasi instan sudah tersedia.

Rekomendasi: tentukan kebutuhan revokasi admin. Bila diperlukan, gunakan sesi server/session version dan prosedur rotasi teruji. JWT stateless tidak otomatis salah tanpa mempertimbangkan kebutuhan sistem.

## 5. UI/UX, responsive, dan accessibility

### UX-01. Teks sekunder gagal rasio kontras AA

Kategori: UI/UX & Accessibility  
Severity: High  
Status: Terkonfirmasi  
Lokasi: [ReachUs](../src/components/sections/ReachUs.tsx), [Footer](../src/components/layout/Footer.tsx), [web pricing](../src/app/service/web-development/Client.tsx), label section publik.

Bukti: warna #9CA3AF terhadap #FCFBF6 terukur 2,4504:1; terhadap #FDFBF7 2,4564:1. Axe mengonfirmasi teks 12-14 px, eyebrow, deskripsi kontak, tab nonaktif, dan footer. Snapshot axe mendeteksi 11 node kontras di homepage, 9 About, 8 Contact, 23 Web Development; ini bukan jumlah seluruh situs atau skor kepatuhan.

Dampak: teks sulit dibaca untuk low vision atau cahaya terang; label tersebut membutuhkan 4,5:1, bukan pengecualian large text. Biru di atas krem sekitar 5,78:1 dan putih di atas biru 5,99:1, sehingga warna utama brand tidak perlu diganti.

Rekomendasi: gelapkan token teks sekunder/state yang terbukti gagal; uji semua state. Rubrik R-25. Jangan menilai kontras hanya dengan mata.

### UX-02. Beberapa kontrol ikon tidak memiliki nama aksesibel

Kategori: UI/UX & Accessibility  
Severity: High  
Status: Terkonfirmasi  
Lokasi: [Navbar](../src/components/layout/Navbar.tsx) baris 123-128, [Chatbot](../src/components/ui/Chatbot.tsx) baris 190-220, [Footer](../src/components/layout/Footer.tsx) baris 84-121, [Team](../src/components/sections/Team.tsx) baris 58-80.

Bukti: hamburger, pemicu chat, tombol kirim, sosial footer, dan dua sosial per anggota tim hanya memakai ikon tanpa nama memadai. Axe mendeteksi dua button-name pada halaman representatif dan 15 link-name di About: 12 sosial tim serta tiga footer. Tombol fullscreen/close chat mempunyai title, sehingga tidak disamakan dengan tombol tanpa nama.

Dampak: pembaca layar/voice control tidak dapat membedakan kontrol navigasi dan kontak.

Rekomendasi: sediakan nama spesifik, expanded/controls yang sesuai untuk menu, dan tandai ikon dekoratif. Pertahankan pola aria-label yang sudah baik di sosial Contact dan kontrol admin. Rubrik R-32/R-39.

### UX-03. Label kontak tidak terhubung dengan input

Kategori: UI/UX & Accessibility  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [ReachUs](../src/components/sections/ReachUs.tsx) baris 90-130, [CTA](../src/components/sections/CTA.tsx) baris 41-47, [Chatbot](../src/components/ui/Chatbot.tsx) baris 182-189.

Bukti: empat label Contact tidak memiliki htmlFor dan field tidak memiliki id; labels.length bernilai nol. Klik Full Name tidak memfokuskan input, active element tetap BODY. Email CTA dan input chat hanya mengandalkan placeholder. Hero sudah memiliki aria-label; login sudah mempunyai hubungan label-id.

Dampak: konteks pengisian melemah bagi pengguna teknologi bantu, sentuh, dan keterbatasan kognitif; placeholder hilang setelah mengetik.

Rekomendasi: hubungkan label-field secara native, sediakan label yang tetap dikenali setelah terisi, dan gunakan autocomplete sesuai kebutuhan. Lolos fallback nama placeholder pada satu scanner bukan pengganti hubungan label yang benar. Rubrik R-39.

### UX-04. Fokus email Hero dan CTA tidak terlihat

Kategori: UI/UX & Accessibility  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [Hero](../src/components/sections/Hero.tsx) baris 63-70, [CTA](../src/components/sections/CTA.tsx) baris 41-47.

Bukti: input memakai border-none dan focus:outline-none tanpa ring/focus-within pengganti. Computed style setelah Hero input difokuskan: outline transparan, box-shadow none, border 0, parent tanpa indikator pengganti.

Dampak: pengguna keyboard kehilangan penanda lokasi saat mengisi email.

Rekomendasi: tambahkan focus-visible/focus-within yang jelas dan kontras, tanpa mengubah bentuk dasar form. Perbaiki lokasi yang gagal; input admin sudah memiliki border/ring fokus. Rubrik R-32.

### UX-05. Chat fullscreen tidak mengelola fokus dan Escape

Kategori: UI/UX & Accessibility  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [Chatbot](../src/components/ui/Chatbot.tsx).

Bukti: tidak ada initial focus terencana, role dialog, atau log/live region percakapan. Escape tidak menutup. Setelah fullscreen, Tab mencapai link navigasi dan input halaman belakang. Pemicu transparan masih masuk urutan Tab. Tombol close melalui klik berfungsi.

Dampak: pengguna keyboard berinteraksi dengan halaman tertutup overlay; pembaca layar tidak memperoleh konteks respons percakapan yang memadai.

Rekomendasi: bedakan panel biasa dan fullscreen modal, kelola fokus masuk/containment/kembali, Escape, dan pengumuman pesan. Jangan menambahkan aria-modal tanpa benar-benar membatasi interaksi latar. Rubrik R-26/R-32/R-39.

### UX-06. Reduced motion belum diterapkan secara konsisten

Kategori: UI/UX & Accessibility  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [HeroShowcase](../src/components/sections/HeroShowcase.tsx), [Marquee](../src/components/sections/Marquee.tsx), [ProjectMarquee](../src/components/portfolio/ProjectMarquee.tsx), [Reveal](../src/components/ui/Reveal.tsx), [CountUp](../src/components/ui/CountUp.tsx), [CSS](../src/app/globals.css), [Tailwind](../tailwind.config.ts).

Bukti: dengan reduced motion aktif, float 6 detik, marquee 20/48 detik, dan ping 1 detik tetap running. Showcase merotasi konten melalui timer. ProjectMarquee berhenti saat hover/focus-within tetapi tidak mempunyai kontrol pause eksplisit; marquee teks tidak memiliki mekanisme setara. Sebagian WhyUs sudah menghormati preferensi ini.

Dampak: gerak berkepanjangan mengganggu pembacaan dan pengguna sensitif gerak.

Rekomendasi: hormati reduced motion pada CSS/timer dan sediakan jeda untuk konten otomatis yang relevan. Pertahankan animasi yang punya tujuan tanpa memaksakannya pada semua pengguna. Rubrik R-19/R-39/C-4.

### UX-07. Judul layanan meluap pada lebar sempit

Kategori: UI/UX & Responsive  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [web pricing](../src/app/service/web-development/Client.tsx) baris 54-59; pola serupa pada [mobile pricing](../src/app/service/mobile-development/Client.tsx).

Bukti: Edge/CDP pada CSS viewport 320 px menghasilkan client width 305 dan document scroll width 321. H2 Web Development mempunyai box 273 tetapi scroll width 305; screenshot CDP memperlihatkan sisi kanan kata terpotong. Pada Mobile Development 375 px, client/scroll sama-sama 360: tidak dinyatakan semua halaman rusak di 375 px. Homepage 800 px juga mempunyai nav scroll width 807 dalam box 785; breakpoint menengah perlu pemeriksaan lanjutan.

Dampak: layar kecil atau reflow/zoom dapat memotong judul dan memunculkan horizontal scroll.

Rekomendasi: atur skala/wrapping heading dan verifikasi nav pada lebar menengah. Jangan menyembunyikan masalah dengan overflow hidden global. Rubrik R-03/R-35.

### UX-08. Target sentuh kecil dapat diperbesar secara terarah

Kategori: UI/UX & Responsive  
Severity: Low  
Status: Rekomendasi  
Lokasi: [Navbar](../src/components/layout/Navbar.tsx), [Team](../src/components/sections/Team.tsx), [Footer](../src/components/layout/Footer.tsx), [Chatbot](../src/components/ui/Chatbot.tsx), [ImageUploader](../src/components/admin/ImageUploader.tsx).

Bukti: hamburger efektif sekitar 24 px, sosial tim 24 x 24, footer 40 x 40, serta beberapa kontrol chat/upload di bawah 44 px. Padding wrapper hamburger tidak otomatis menjadi hit area button.

Dampak: lebih sulit ditap dengan ibu jari dan lebih mudah salah sasaran.

Rekomendasi: perluas hit area dan jarak kontrol menuju praktik Anti-Slop 44 x 44. **44 px bukan minimum universal WCAG 2.2 AA**; target size AA 24 px mempunyai ketentuan/pengecualian, sehingga bukan dinyatakan gagal AA hanya karena di bawah 44 px. Rubrik R-03.

### UX-09. Landmark dan state pilihan belum konsisten

Kategori: UI/UX & Accessibility  
Severity: Low  
Status: Terkonfirmasi  
Lokasi: [root layout](../src/app/layout.tsx) baris 90-92, kelima client pricing, [AdminShell](../src/components/admin/AdminShell.tsx), [Footer](../src/components/layout/Footer.tsx), [WhyUs](../src/components/sections/WhyUs.tsx).

Bukti: kelima detail layanan mempunyai dua main karena main halaman bersarang di main layout. Shell admin memiliki pola serupa pada source. Heading footer menggunakan h4 setelah struktur yang umumnya h2. Filter pricing menandai pilihan melalui kelas warna tanpa aria-pressed/state setara. Slider WhyUs memakai tablist/tab tanpa pola panah pada source. CategoryFilter portfolio sudah mempunyai aria-current.

Dampak: landmark dan pilihan kurang jelas untuk teknologi bantu. Tidak mengklaim penalti ranking sebagai akibat langsung.

Rekomendasi: gunakan satu main yang tepat, hirarki heading semantik, dan state filter yang diumumkan. Button filter tidak harus dipaksa menjadi ARIA tab; jika memakai role tab, lengkapi interaksinya. Rubrik R-39.

## 6. SEO

### SEO-01. Indeks layanan memakai canonical Web Development

Kategori: SEO  
Severity: High  
Status: Terkonfirmasi  
Lokasi: [service page](../src/app/service/page.tsx) baris 4-8.

Bukti: `/service` berisi kelima layanan tetapi title Professional Website Development dan canonical `/service/web-development`, identik dengan halaman detail. Browser mengonfirmasi URL absolut tersebut. Sitemap memasukkan keduanya sebagai halaman berbeda.

Dampak: sinyal canonical tidak sesuai isi dan dapat mengonsolidasikan indeks layanan ke detail yang salah. Mesin pencari tidak selalu mengikuti canonical, tetapi sinyalnya tetap keliru.

Rekomendasi: gunakan metadata yang mewakili seluruh layanan dan canonical mandiri `/service`; periksa render metadata dan Search Console setelah rilis.

### SEO-02. Asset default Open Graph/Twitter/logo schema menghasilkan 404

Kategori: SEO  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [root layout](../src/app/layout.tsx) baris 35, 43, 62.

Bukti: ketiganya merujuk `/icons/logo4.png`. Asset tidak tersedia di workspace dan GET lokal menghasilkan 404. Dimensi metadata 1200 x 630 tidak dapat diverifikasi terhadap file pada lokasi itu.

Dampak: social preview fallback dan logo organisasi dapat gagal diambil crawler. OG detail proyek tidak menghapus referensi Twitter/organisasi yang diwarisi.

Rekomendasi: arahkan ke asset yang benar-benar tersedia dengan dimensi/komposisi sesuai; periksa HTTP dan preview crawler. Tidak perlu menciptakan logo baru.

### SEO-03. Metadata social halaman masih terlalu banyak mewarisi homepage

Kategori: SEO  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [root metadata](../src/app/layout.tsx) baris 30-44, metadata [About](../src/app/about/page.tsx), [Contact](../src/app/contact/page.tsx), [portfolio](../src/app/portfolio/page.tsx), layanan, [detail proyek](<../src/app/portfolio/[slug]/page.tsx>).

Bukti: About, Service, Portfolio, Contact, legal masih memakai og:url homepage dan og:title Building Digital Excellence meskipun canonical sebagian besar benar. Detail proyek sudah mempunyai OG sendiri; Twitter title/description/image masih diwarisi dari root.

Dampak: share halaman berbeda kurang representatif dan dapat memakai preview homepage yang sama. Ini berbeda dari canonical salah dan asset hilang.

Rekomendasi: sediakan social metadata kontekstual pada halaman penting; gunakan fallback bersama hanya untuk properti yang sengaja sama. Verifikasi DOM akhir.

### SEO-04. lastModified statis memakai waktu generasi sitemap

Kategori: SEO  
Severity: Low  
Status: Rekomendasi  
Lokasi: [sitemap](../src/app/sitemap.ts) baris 25-29.

Bukti: URL statis mendapat new Date setiap sitemap dihasilkan, bukan tanggal perubahan konten. Proyek sudah memakai updatedAt.

Dampak: sinyal perubahan kurang akurat, tanpa bukti saat ini menghalangi indexing.

Rekomendasi: gunakan tanggal perubahan yang dapat dipertanggungjawabkan atau hilangkan lastModified jika tidak punya sumber. Pertahankan robots/sitemap yang berfungsi.

## 7. Copywriting & Content

### CON-01. Deskripsi layanan dan paket tidak sesuai konteks

Kategori: Copywriting & Content  
Severity: High  
Status: Terkonfirmasi  
Lokasi: [expertiseData](../src/data/index.ts) baris 38-67, [ServiceCard](../src/components/ui/ServiceCard.tsx), paket pada [branding](../src/app/service/branding-design/Client.tsx) dan [UI/UX](../src/app/service/ui-ux-design/Client.tsx).

Bukti: AI ChatBot memakai deskripsi pengembangan web; Branding Design memakai deskripsi mobile lintas platform. Tampil di homepage, service index, dan related services. Browser juga menampilkan deskripsi launching their first site pada paket logo Branding dan UI/UX, tidak selaras dengan deliverable.

Dampak: pembeli sulit membedakan layanan dan menerima informasi penjualan yang tidak tepat meskipun tautan berfungsi.

Rekomendasi: koreksi deskripsi dan tinjau seluruh 22 kategori terhadap layanan nyata. Gunakan deliverable yang disetujui; jangan menambah kemampuan/janji baru. Frasa abstrak berulang dan campuran bahasa benefit juga perlu konsistensi editorial. Rubrik R-16/R-36/C-3.

### CON-02. KPI persentase tidak mempunyai sumber atau definisi yang terlihat

Kategori: Copywriting & Content  
Severity: High  
Status: Terkonfirmasi  
Lokasi: [WhyUs](../src/components/sections/WhyUs.tsx) baris 370-376.

Bukti: source menanam 98% Lead Generation, 100% Business impact, 98% Conversion. Browser menampilkan angka tanpa denominator, baseline, periode, proyek, metode, atau label ilustrasi. Tidak ada jalur pengambilan data pengukuran untuk nilai tersebut pada komponennya.

Dampak: pengunjung dapat membacanya sebagai hasil bisnis terukur. Hardcoded tidak otomatis berarti palsu; yang terkonfirmasi adalah penyajian tanpa bukti/konteks, bukan bahwa angka sengaja dibuat-buat.

Rekomendasi: minta sumber/definisi pemilik data; tampilkan konteks bila valid. Jika sekadar ilustrasi, beri label jelas atau gunakan bentuk non-kuantitatif. Rubrik R-17/R-36/R-38/C-5.

### CON-03. Angka pengalaman bertentangan antarbagian

Kategori: Copywriting & Content  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [Marquee](../src/components/sections/Marquee.tsx) baris 3, [stats](../src/lib/stats.ts) baris 3-12, [Stats](../src/components/sections/Stats.tsx).

Bukti: marquee menyebut 1+ Years Experience; kartu dinamis menampilkan 0.5+ Years pada tanggal audit. Source menghitung sejak Januari 2026 dengan pembulatan setengah tahun. November 2026 belum satu tahun sejak tanggal berdiri itu. Angka proyek/klien/tim juga ditulis terpisah di marquee dan CMS.

Dampak: kepercayaan berkurang dan perubahan angka CMS tidak menyelaraskan seluruh halaman.

Rekomendasi: bedakan umur studio dari pengalaman kolektif bila itu maksudnya, lalu gunakan sumber/label konsisten. Tujuh portfolio publik tidak membuktikan 11 produk atau tujuh klien salah; verifikasi bisnis terpisah tetap diperlukan. Rubrik R-17/R-31.

### CON-04. Catatan editorial masih tampil pada proyek HRIS

Kategori: Copywriting & Content  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: `/portfolio/stackplus-hris`, field Portfolio.summary; [render dan metadata](<../src/app/portfolio/[slug]/page.tsx>) baris 24/105, [ProjectTile](../src/components/portfolio/ProjectTile.tsx).

Bukti: ringkasan data aktual berakhir dengan `(about 170 characters)`. Terlihat di halaman detail dan accessibility tree kartu; summary juga menjadi metadata description. Ini konten CMS, bukan string yang ditemukan pada seed.

Dampak: copy terlihat belum ditinjau dan catatan internal ikut ke snippet/share.

Rekomendasi: setelah persetujuan, bersihkan record dan tinjau ketujuh ringkasan/metric/hasil proyek untuk sisa instruksi editorial. Jangan mengarang hasil baru. Rubrik R-36 dan skill copywriting.

### CON-05. Label CTA dan alur kontak tidak selalu selaras

Kategori: Copywriting & Content / UX  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [Expertise](../src/components/sections/Expertise.tsx), [WhyUs](../src/components/sections/WhyUs.tsx), [CTA](../src/components/sections/CTA.tsx), [Hero](../src/components/sections/Hero.tsx), [site](../src/lib/site.ts), [WhatsApp](../src/lib/whatsapp.ts).

Bukti: Book a Call pada Expertise/WhyUs menuju #contact, yaitu email CTA, bukan pemilihan jadwal. CTA mencampur headline memulai proyek, Stay up to date, dan CONTACT US. Form menuju FormSubmit tanpa feedback sukses/error milik situs pada implementasi. Pengiriman nyata belum diuji. Nomor schema ContactPoint berbeda dari WhatsApp, akhir 42975 dibanding 95556.

Dampak: harapan bergeser antara booking, lead, dan newsletter. Dua nomor mungkin sengaja berbeda, bukan otomatis salah tujuan.

Rekomendasi: selaraskan label dengan aksi dan tindak lanjut; bedakan booking dari lead; verifikasi nomor dengan bisnis; siapkan feedback pengiriman. CAPTCHA dinonaktifkan pada form publik, sehingga kontrol spam provider perlu ditinjau sebelum memilih mitigasi. Tidak menyimpulkan pengiriman sekarang pasti gagal. Rubrik R-15/R-26.

### CON-06. Disclosure data perlu mencerminkan integrasi aktual

Kategori: Copywriting & Content / Privacy  
Severity: Medium  
Status: Rekomendasi  
Lokasi: [Privacy Policy](../src/app/privacy/page.tsx) baris 18-25, [Chatbot](../src/components/ui/Chatbot.tsx), [ReachUs](../src/components/sections/ReachUs.tsx), [site](../src/lib/site.ts).

Bukti: policy menyebut form/WhatsApp/email dan provider generik, tetapi belum menjelaskan chat AI, FormSubmit, atau alur Calendly secara spesifik. Chat UI tidak menjelaskan pengiriman pesan ke backend eksternal. Retensi/perilaku backend AI tidak dapat ditentukan dari repository ini.

Dampak: konteks pengguna terbatas ketika memasukkan data pribadi atau informasi proyek.

Rekomendasi: inventaris pemrosesan bersama pemilik backend lalu sesuaikan tujuan, vendor, retensi, disclosure, dan kanal permintaan data. Ini akurasi komunikasi, bukan putusan pelanggaran hukum atau tuduhan provider menjual data. Rubrik C-5/R-36.

## 8. Performance

### PERF-01. Gambar showcase hero memakai lazy default

Kategori: Performance  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [HeroShowcase](../src/components/sections/HeroShowcase.tsx) baris 55-56, [ProjectImage](../src/components/portfolio/ProjectImage.tsx) baris 8-11.

Bukti: gambar hero tidak menerima prioritas/eager/preload khusus; Next Image memakai lazy default. Console memberi warning gambar showcase menjadi kandidat LCP dan perlu eager. Hero detail proyek justru sudah meneruskan priority.

Dampak: visual penting berpotensi ditemukan/diprioritaskan terlambat. Dampak CWV belum diukur; warning bukan angka LCP.

Rekomendasi: prioritaskan gambar awal yang benar-benar relevan sesuai API Next terpasang; pertahankan lazy untuk media di bawah fold. Ukur request waterfall/production setelah implementasi disetujui. Rubrik R-40.

### PERF-02. Beberapa fill image belum memiliki sizes yang sesuai

Kategori: Performance  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [Navbar](../src/components/layout/Navbar.tsx) baris 66-85, [WhoWeAre](../src/components/sections/WhoWeAre.tsx), [Team](../src/components/sections/Team.tsx), [VisionMission](../src/components/sections/VisionMission.tsx), [ValueSection](../src/components/sections/ValueSection.tsx).

Bukti: Next memberi warning sizes untuk dua logo navbar, logo About, foto tim, dan foto diskusi. Dua logo navbar sama-sama diprioritaskan meskipun salah satu transparan; area logo sekitar 150 x 45 px. ProjectImage portfolio sudah memakai sizes/aspek rasio.

Dampak: browser dapat memilih varian terlalu besar dan memprioritaskan asset alternatif yang belum tampak. Ukuran asset asal bukan ukuran transfer sesudah optimasi, sehingga tidak disebut sebagai megabyte download terukur.

Rekomendasi: nyatakan sizes menurut ukuran render dan evaluasi prioritas logo alternatif. Pertahankan Next Image dan reservasi ruang yang sudah ada. Rubrik R-40.

### PERF-03. Isi paket awal menunggu hydration dan request tambahan

Kategori: Performance / Technical SEO  
Severity: Medium  
Status: Rekomendasi  
Lokasi: kelima client pricing, contoh [web](../src/app/service/web-development/Client.tsx) baris 24-48, [API](../src/app/api/services/route.ts).

Bukti: pricingData awal kosong; useEffect memuatnya setelah client berjalan. HTML awal yang diambil langsung tidak memuat deskripsi paket default yang kemudian terlihat di browser. Kerangka/metadata halaman tetap server-rendered.

Dampak: penawaran penting mempunyai waterfall tambahan dan bergantung pada JavaScript/API. Bukan klaim bahwa Google sama sekali tidak dapat mengindeks JavaScript.

Rekomendasi: pertimbangkan data kategori awal dari server lalu fetch client untuk perubahan filter. Pertahankan caching/invalidation yang jelas dan ukur manfaat sebelum refactor luas. Rubrik R-40/C-4.

## 9. Code Quality & Reliability

### CQ-01. Error database disamakan dengan data kosong/not found

Kategori: Code Quality / Reliability  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [queries](../src/lib/queries.ts) baris 5-28, [API](../src/app/api/services/route.ts), [portfolio listing](../src/app/portfolio/page.tsx), [detail](<../src/app/portfolio/[slug]/page.tsx>), [sitemap](../src/app/sitemap.ts).

Bukti source: safe mencatat error lalu mengembalikan []/null. API mengirim [] sebagai 200 dengan shared-cache header; listing menyebut tidak ada proyek; detail menjalankan notFound; sitemap dapat kehilangan detail proyek. SiteStat membedakan null/[] tetapi fallback angka tidak menandai keterkinian. Outage DB tidak dipaksakan.

Dampak: outage dapat disamarkan menjadi informasi bisnis normal/ketidakadaan halaman. Fallback pricing/sitemap berpotensi di-cache. Bukan klaim DB sedang rusak saat audit.

Rekomendasi: bedakan success-empty, not-found, unavailable; tentukan stale/fallback, status error, retry, observability, dan cache sesuai konteks. Pertahankan graceful degradation tanpa mengubah makna data. Rubrik R-27/C-4.

### CQ-02. Fetch pricing mempunyai race condition dan error state keliru

Kategori: Code Quality / UX Reliability  
Severity: Medium  
Status: Terkonfirmasi  
Lokasi: [web](../src/app/service/web-development/Client.tsx) baris 33-48, [mobile](../src/app/service/mobile-development/Client.tsx), [AI](../src/app/service/ai-chatbot/Client.tsx), [branding](../src/app/service/branding-design/Client.tsx), [UI/UX](../src/app/service/ui-ux-design/Client.tsx).

Bukti: tidak ada AbortController/guard respons terbaru. Simulasi menunda COMPANY PROFILE lalu memilih E-COMMERCE: tab E-COMMERCE aktif tetapi kartu berisi respons sintetis PROFILE. Simulasi 503 menghasilkan No packages available, tanpa alert/retry. Catch hanya console.error; data lama juga tidak selalu dibersihkan saat tab berganti.

Dampak: paket tidak sesuai kategori dan pengguna dapat menganggap layanan kosong ketika terjadi gangguan.

Rekomendasi: batalkan/abaikan respons usang, ikat data ke kategori, pisahkan error/empty, beri retry. Simulasi hanya pada browser, tanpa data tersimpan. Rubrik R-27/R-35/C-4.

### CQ-03. Penambahan beberapa chip berpotensi kehilangan item

Kategori: Code Quality / CMS  
Severity: Medium  
Status: Potensial  
Lokasi: [ChipsField](../src/components/admin/fields.tsx) baris 108-140, [PortfolioForm](../src/components/admin/PortfolioForm.tsx), [ServiceForm](../src/components/admin/ServiceForm.tsx).

Bukti source: input berkoma menjalankan split lalu forEach(add), sedangkan tiap add menggabungkan item dengan value dari render yang sama, bukan hasil item sebelumnya. Runtime admin belum diuji.

Dampak: paste beberapa nama teknologi dipisah koma berpotensi hanya mempertahankan item terakhir.

Rekomendasi: parse/deduplikasi satu batch, gabungkan satu kali, terapkan max pada hasil. Verifikasi form pada environment uji setelah akses disetujui, tanpa menyimpan ke produksi.

### CQ-04. Form admin mengasumsikan action selalu menghasilkan ActionResult

Kategori: Code Quality / Error Handling  
Severity: Medium  
Status: Potensial  
Lokasi: [actions](../src/app/admin/actions.ts), [PortfolioForm](../src/components/admin/PortfolioForm.tsx), [ServiceForm](../src/components/admin/ServiceForm.tsx), [StatForm](../src/components/admin/StatForm.tsx), [DeleteButton](../src/components/admin/DeleteButton.tsx).

Bukti source: client await action tanpa catch lokal. requireAdmin melempar sebelum try mutasi; uniqueSlug berada di luar try savePortfolio. Inventaris tidak menemukan file error boundary aplikasi. Tidak mencoba mutasi atau sesi kedaluwarsa pada CMS.

Dampak: sesi kedaluwarsa/jaringan/lookup gagal dapat menghasilkan error generik, bukan pemulihan terarah; pekerjaan form dapat terputus.

Rekomendasi: tetapkan kontrak unauthorized/exception, pemulihan login/jaringan, serta perlindungan draft bila perlu. Pertahankan fieldErrors yang sudah ada. Rubrik R-27/C-4.

### CQ-05. Duplikasi dan residu source meningkatkan biaya pemeliharaan

Kategori: Code Quality / Maintainability  
Severity: Low  
Status: Rekomendasi  
Lokasi: lima client pricing, [ServiceCard](../src/components/ui/ServiceCard.tsx), [Footer](../src/components/layout/Footer.tsx), [data](../src/data/index.ts), [chatService](../src/services/chatService.ts).

Bukti: fetch state, mapping ikon/href berdasarkan judul, related services, dan markup paket berulang. Komentar ServiceCard menyebut satu-satunya lokasi ikon/tautan, tetapi mapping masih ada di pricing/footer. Pencarian source menemukan portfolioData, detailedPortfolioData, portfolioCategories, sendChatRequest hanya pada deklarasi. Ada komentar SECTION/PERBAIKAN yang hanya menarasikan kode.

Dampak: perubahan mudah tidak sinkron. Export tak dipakai tidak otomatis berarti masuk bundle; data pricing seed masih dipakai dan tidak boleh dihapus sembarang.

Rekomendasi: satukan metadata/mekanisme yang benar-benar sama setelah bug utama, pertahankan variasi konten; verifikasi consumer sebelum membersihkan legacy. Rapikan komentar dekoratif, pertahankan alasan bisnis/constraint teknis. Tidak perlu refactor besar. Rubrik R-31 dan skill code.

### CQ-06. README menjelaskan backend yang sudah tidak sesuai

Kategori: Code Quality / Documentation  
Severity: Low  
Status: Terkonfirmasi  
Lokasi: [README](../README.md), [db](../src/lib/db.ts), [auth](../src/lib/auth.ts), [Prisma config](../prisma.config.ts).

Bukti: README menyebut Supabase, environment Supabase, RLS; aktual menggunakan Neon/PostgreSQL, Prisma, bcrypt/JWT, AUTH_SECRET, Blob. Source merujuk petunjuk template environment yang tidak ada pada inventaris.

Dampak: developer dapat menyiapkan backend salah atau mengira RLS Supabase melindungi jalur Prisma ini.

Rekomendasi: perbarui dokumentasi setup/arsitektur, nama variabel tanpa nilai rahasia, dan prosedur generate/migrasi/seed. Audit tidak menambah template konfigurasi.

### CQ-07. Query katalog/related belum dibatasi sesuai kebutuhan tampilan

Kategori: Code Quality / Scalability  
Severity: Low  
Status: Rekomendasi  
Lokasi: [queries](../src/lib/queries.ts) baris 13-27, [related](<../src/app/portfolio/[slug]/page.tsx>) baris 47-51, [listing admin](<../src/app/admin/(dashboard)/portfolios/page.tsx>).

Bukti: beberapa findMany mengambil semua kolom/record. Related mengambil seluruh kategori, memfilter id dan slice tiga di aplikasi. Listing belum pagination. Metadata dan detail memanggil lookup Prisma dari dua call site tanpa memoization eksplisit.

Dampak: biaya dapat meningkat seiring katalog. Tujuh proyek saat ini tidak membuktikan bottleneck; dua call site bukan pengukuran jumlah query produksi.

Rekomendasi: select, exclude/take, pagination, memoization sesuai kebutuhan/profiling. Data server tidak otomatis terserialisasi seluruhnya ke browser.

### CQ-08. Upload yang dibatalkan berpotensi meninggalkan Blob yatim

Kategori: Code Quality / Resource Lifecycle  
Severity: Low  
Status: Potensial  
Lokasi: [ImageUploader](../src/components/admin/ImageUploader.tsx) baris 28-54, [upload route](../src/app/api/admin/upload/route.ts), [save/delete](../src/app/admin/actions.ts).

Bukti source: file diunggah sebelum portfolio disimpan. Menghapus preview hanya mengubah array form; cancel tidak membersihkan upload baru. Pembersihan server menyasar gambar record lama yang diganti/dihapus. Tidak menemukan lifecycle draft upload atau orphan sweep dalam source yang diinventarisasi.

Dampak: upload yang dibatalkan/diganti sebelum save dapat menambah penyimpanan tanpa referensi record. Tidak mengukur jumlah orphan pada account aktual.

Rekomendasi: tentukan kepemilikan/lifecycle upload sementara dan garbage collection yang aman. Jangan menghapus Blob berdasarkan dugaan audit ini.

## 10. Hasil pengujian ringkas

| Pemeriksaan | Hasil |
| --- | --- |
| ESLint source tanpa fix, generated Prisma dikecualikan | Exit 0; 0 error; 0 warning. |
| TypeScript noEmit, incremental false, noUnusedLocals/noUnusedParameters | Exit 0; tanpa diagnostik. |
| Runtime development | Rute pada matriks berhasil dirender; warning gambar dicatat. Bukan bukti production build lulus. |
| API seluruh kategori | 22 kombinasi 200: web 10 x 4 paket, mobile 4 x 4, AI 5 x 4, branding 2 x 3, UI/UX 1 x 3. |
| Type invalid | 400 dengan pesan Invalid service type. |
| Admin anonim | Empat rute dashboard/listing 307; upload GET/POST 401. |
| Robots | 200; publik allowed, admin/API disallow, sitemap domain sesuai. Bukan pengganti auth. |
| Sitemap | 200, XML, 19 URL. |
| Asset social default | 404 lokal. |
| HEAD produksi | 200, HSTS ada, header pada SEC-03 tidak ada. |
| Dependency audit | Semua graph: 22; omit dev: 15. Pemetaan runtime tetap diperlukan. |

| Interaksi/state | Observasi |
| --- | --- |
| Hamburger | Klik buka/tutup berfungsi; nama/state kurang; Escape tidak menutup. |
| Hero email focus | Dapat difokuskan tetapi indikator tidak terlihat. |
| Contact kosong | Native validity false, empat field required; tidak mengirim request email. |
| Label Full Name | Klik tidak memfokuskan input. |
| Chat buka/tutup | Klik berfungsi; Escape gagal. |
| Chat fullscreen Tab | Fokus keluar ke halaman latar. |
| Reduced motion | Float/marquee/ping tertentu tetap berjalan. |
| Pricing 503 simulation | Empty state, tanpa retry. |
| Pricing race simulation | Tab terbaru dan data respons sebelumnya tidak sinkron. |
| Enam URL filter portfolio | aria-current dan empty state sesuai data. |
| Proyek tidak ditemukan | UI not found/noindex; streaming 200 tidak dinilai masalah tersendiri. |
| WhatsApp, Calendly, email, demo | Tujuan/href diperiksa; tidak mengirim pesan/booking atau mengaudit aplikasi demo eksternal. |

Tidak mengklaim semua kontrol lulus click-through. Source guard untuk upload diperiksa, tetapi validasi file terautentikasi belum diuji dengan unggahan. image-size di memori mengenali SVG, sehingga pemeriksaan MIME terhadap byte format juga dapat dievaluasi saat hardening; tidak dianggap exploit upload publik yang terkonfirmasi.

### Hal yang sudah baik

- Palet biru-krem, tipografi, dan hierarki hero desktop jelas; foto/proyek berhubungan dengan isi.
- Font lokal serta reservasi aspek rasio banyak gambar mendukung kestabilan layout.
- Title/description, sebagian besar canonical, html lang, robots/sitemap native, Organization/WebSite tersedia; detail menambah BreadcrumbList/CreativeWork.
- Admin noindex, cookie aman pada production, bcrypt, algoritma JWT eksplisit, guard mutasi server, dan penolakan anonim sudah ada.
- Zod membatasi enum, panjang, array, kategori; URL gambar dibatasi; upload memeriksa ukuran 4 MB dan landscape.
- Public query memfilter published; filter portfolio berbasis URL mempunyai empty state.
- Tautan eksternal yang diperiksa menggunakan noopener noreferrer.
- Pemeriksaan Git tidak menemukan file environment terlacak. Nilai privat tidak dicetak/disalin; ini bukan audit seluruh riwayat atau jaminan bebas secret.
- Komentar constraint Neon WebSocket, batas upload hosting, dan semantik fallback bernilai teknis dan tidak perlu dihapus hanya karena audit Anti-Slop.

## 11. Overall quality assessment

| Area | Penilaian |
| --- | --- |
| UI/UX & design | Identitas layak dipertahankan; fokus pada kontras, nama/label, fokus, motion, reflow tertentu. |
| Security | Fondasi auth/validasi ada; dependensi memerlukan triage segera dan hardening/operasional perlu dipertegas. Tidak menyatakan produksi compromised. |
| SEO | Baseline cukup lengkap; canonical indeks dan asset social 404 adalah kesalahan nyata. Search Console/indexing aktual belum diperiksa. |
| Content | Studi kasus mempunyai detail spesifik; salah deskripsi, KPI tanpa sumber, statistik tidak sinkron, catatan editorial menurunkan kredibilitas. |
| Performance | Mekanisme dasar ada; prioritas gambar, sizes, dan initial pricing waterfall perlu ditinjau. CWV/bundle tidak diberi skor karena belum diukur. |
| Code quality | Lint/typecheck lulus; masalah async/error, duplikasi, kontrak CMS, dan dokumentasi tetap nyata. |

Tidak ada skor 0-100 karena tidak tersedia metode pengukuran yang membenarkan angka tersebut.

## 12. Prioritas perbaikan setelah evaluasi

| Prioritas | ID | Hasil yang diharapkan |
| --- | --- | --- |
| P0: triage segera | SEC-01, SEC-02 | Dependency dipetakan ke advisori/deployment dan rencana patch teruji. |
| P1: akses/kepercayaan | UX-01, UX-02, SEO-01, SEO-02, CON-01, CON-02 | Teks terbaca, kontrol dikenali, canonical/preview benar, layanan akurat, klaim berbukti. |
| P1: konsistensi penawaran | CQ-01, CQ-02 | Respons sesuai filter; gangguan tidak disamarkan sebagai data kosong/not found. |
| P2: interaksi/konten | UX-03 sampai UX-07, CON-03 sampai CON-06, SEO-03 | Form, fokus, chat, motion, reflow, CTA, disclosure, metadata lebih tepat. |
| P2: hardening/media | SEC-03 sampai SEC-06, PERF-01 sampai PERF-03 | Kebijakan operasional jelas; pemuatan penting efisien; risiko potensial divalidasi dahulu. |
| P2: CMS | CQ-03, CQ-04 | Multi-chip dan pemulihan sesi/jaringan diuji di lingkungan yang sesuai. |
| P3: pemeliharaan | UX-08, UX-09, SEO-04, CQ-05 sampai CQ-08 | Target sentuh/semantik, dokumentasi, source, query, lifecycle upload lebih terawat. |

## 13. Ringkasan rubrik Anti-Slop

Status berikut merupakan hasil audit, bukan klaim bahwa delivery gate website lulus. Larangan perubahan pengguna tetap berlaku.

| Rubrik | Status dan bukti |
| --- | --- |
| R-03/R-35 responsive | UX-07, konfirmasi CDP 320 px. Bukan uji perangkat fisik/keyboard virtual. |
| R-17/R-36/R-38 klaim | CON-02/03; tidak langsung menyebut angka palsu. |
| R-18 testimonial | Tidak menemukan bagian testimonial; tidak menyarankan testimonial fiktif. |
| R-23/R-37 arah/asset | Tidak membuat asset/desain baru atau DESIGN.md. Identitas ada menjadi konteks. |
| R-24/R-26 fungsi | Tujuan navbar ada. CON-05: label/aksi tidak selaras. Pengiriman eksternal/CRUD sukses belum diverifikasi. |
| R-25 kontras | UX-01, axe dan rumus rasio; bukan penilaian mata saja. |
| R-27/C-4 state | CQ-01/02/04; membedakan empty state yang tersedia dari error state yang kurang. |
| R-28 FAQ | Tidak mewajibkan FAQ yang tidak ada. |
| R-32/R-39 aksesibilitas | UX-02 sampai UX-06 dan UX-09; fokus/Escape/DOM diuji. |
| R-34 tema | Tidak ada theme toggle yang dijanjikan; fixed light bukan defect semata karena tanpa dark mode. |
| R-40 performa | PERF-01 sampai PERF-03; tidak mengarang Lighthouse/CWV. |
| R-01/R-05/R-20/R-29 identitas | Biru, krem, rounded corner, kartu, grid, dan ikon relevan tidak otomatis dianggap masalah. |
| R-15/R-16 copy | CON-01/05 memakai contoh konkret; penyuntingan tidak boleh mengarang janji atau menghilangkan suara brand. |
| R-31/code hygiene | CQ-05; komentar constraint bernilai dipertahankan; tidak ada komentar/kode yang diedit. |

## 14. Referensi dan verifikasi akhir

Referensi advisori mengonfirmasi klasifikasi/prasyarat, bukan menggantikan bukti versi lokal:

- [GHSA-p293-qw3h-jr36: Next.js Windows RCE](https://github.com/advisories/GHSA-p293-qw3h-jr36), diterbitkan 8 September 2026; patched Next 16.3.3 untuk advisori ini.
- [GHSA-2xp9-vwfh-vxw4: optimasi AVIF](https://github.com/advisories/GHSA-2xp9-vwfh-vxw4), diterbitkan 8 September 2026; bergantung pada jalur AVIF/libheif.
- [GHSA-267c-6grr-h53f: segment-prefetch proxy bypass](https://github.com/advisories/GHSA-267c-6grr-h53f), diterbitkan 11 Mei 2026, diperbarui 14 Mei 2026; bukan bukti semua guard aplikasi terlewati.
- [GHSA-mrhx-c7xc-m3w5: Zod collections](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5), diterbitkan 1 Oktober 2026, diperbarui 23 Oktober 2026; patched 4.6.6.
- npm audit diakses 30 November 2026, tanpa fix; dicocokkan dengan lockfile lokal.
- Dokumentasi framework terpasang: [Proxy](../node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md), [data security](../node_modules/next/dist/docs/01-app/02-guides/data-security.md), [metadata](../node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md).

Verifikasi penyelesaian:

- Deliverable yang diminta hanya laporan ini. Log, snapshot pemeriksaan, dan screenshot menggunakan direktori temporer di luar source proyek.
- Tidak menjalankan aksi CMS yang menulis database/Blob atau mengirim form/pesan; perubahan Git milik pengguna dibiarkan.
- Tidak membuat DESIGN.md, kode aplikasi, konfigurasi, file test, atau commit.
- Perubahan arsip yang sudah ada saat Git awal adalah milik pengguna; integritas file terlacak diperiksa ulang setelah penyimpanan laporan.

**STOP. Audit dan dokumentasi selesai. Semua rekomendasi menunggu evaluasi dan persetujuan. Tidak ada perbaikan diimplementasikan.**

