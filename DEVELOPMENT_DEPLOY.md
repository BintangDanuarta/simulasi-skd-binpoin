# Development, push, dan rilis

Dokumen ini mengikuti source yang tersedia di branch `main`. Branch `main` saat ini **belum memuat konfigurasi deploy VPS** seperti `Dockerfile`, Compose production, konfigurasi reverse proxy, atau script deploy. Karena itu, panduan ini menjelaskan development dan push ke GitHub, serta rilis desktop yang memang disiapkan di repo. Deploy VPS membutuhkan PR terpisah untuk menambahkan dan menguji konfigurasi infrastrukturnya.

## Branch dan keselamatan Git

Gunakan branch fitur dari `main` terbaru:

```bash
git switch main
git pull --ff-only origin main
git switch -c feat/nama-perubahan
```

Sebelum stage, periksa status dan diff:

```bash
git status --short
git diff --check
git diff --stat
git diff
```

Stage hanya berkas yang terkait perubahan. Jangan commit `.env`, key, token, database dump, PDF, hasil build, atau file audit yang tidak terkait.

Contoh untuk perubahan aplikasi:

```bash
git add static/index.html static/style.css static/app.js
git diff --cached --check
git diff --cached --stat
git commit -m "Jelaskan perubahan aplikasi"
git push -u origin feat/nama-perubahan
```

Buka pull request ke `main`. Setelah PR lolos review dan digabung:

```bash
git switch main
git pull --ff-only origin main
git log -1 --oneline
```

Jangan push langsung ke `main` kecuali itu kebijakan repository yang memang disepakati.

## Validasi lokal

Untuk UI aplikasi di `static/`:

```bash
node --check static/app.js
npm run build:desktop-frontend
cargo test --bin simulasi-skd-binpoin
git diff --check
```

Untuk landing Next.js di `landing/`:

```bash
cd landing
npm ci
npm run build
cd ..
```

Periksa layout aplikasi di desktop dan ponsel, termasuk login, beranda, latihan soal, simulasi, hasil, materi, riwayat, navigasi keyboard, dan fokus yang terlihat.

## Rilis desktop melalui GitHub Actions

Workflow `.github/workflows/release.yml` membuat paket desktop ketika tag `v*` dipush, atau saat workflow dijalankan manual. Buat tag hanya setelah perubahan siap dirilis dan versi sudah diperbarui sesuai kebijakan proyek.

```bash
git switch main
git pull --ff-only origin main
git tag -a vX.Y.Z -m "Simulasi SKD vX.Y.Z"
git push origin vX.Y.Z
```

Pantau workflow Actions sampai selesai. Periksa artefak build dan catatan/signature rilis sebelum membagikan paket. Workflow memerlukan secret signing Tauri yang sudah disetel di GitHub Actions.

## Deploy ke VPS

Branch `main` saat ini belum berisi konfigurasi atau workflow deploy VPS. Jangan jalankan `docker compose up`, menyalin source ke host, atau mengganti container produksi berdasarkan instruksi dari branch lain tanpa memastikan konfigurasi tersebut sudah di-merge dan direview di `main`.

Sebelum deployment VPS didokumentasikan sebagai prosedur resmi, PR khusus infrastruktur perlu menambahkan:

- Compose/Dockerfile production yang tidak memasukkan `.env` atau data rahasia ke image.
- Cara build dan transfer artefak dari commit `main`.
- Target service dan domain yang jelas.
- Backup image/source lama dan langkah rollback yang sudah diuji.
- Pemeriksaan health check aplikasi dan database tanpa menghapus volume database.
- Prosedur canary atau staging sebelum cutover production.
- Verifikasi halaman publik, aset statis, endpoint API, dan status container.

VPS yang sedang berjalan mungkin memiliki konfigurasi lokal yang belum di-commit. Perlakukan konfigurasi host sebagai informasi lingkungan; jangan menganggapnya sebagai deployment reproducible sampai konfigurasinya masuk repo, direview, dan diuji.