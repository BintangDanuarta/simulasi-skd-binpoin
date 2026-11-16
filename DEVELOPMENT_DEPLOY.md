# Development, push, dan deploy live

Panduan ini menjelaskan alur perubahan dari komputer lokal sampai live di VPS.

## Lingkungan yang dipakai

| Bagian | Nilai |
| --- | --- |
| Remote Git | `origin` |
| Branch produksi | `main` |
| VPS | `ubuntu@43.157.225.163` |
| Checkout backend di VPS | `/home/ubuntu/skd-app-web-upload` |
| Compose project | `skd-app-web-upload` |
| URL aplikasi | <https://skd.binpoin.my.id/app/> |
| URL API metadata | <https://skd.binpoin.my.id/app/api/meta> |
| Container landing | `binpoin-skd-landing` |
| Port lokal landing di VPS | `13000` |
| URL landing | <https://skd.binpoin.my.id/> |

SSH memakai key yang sudah terpasang. Jangan menaruh password, private key, cookie, atau isi `.env` di repo, command history, log, atau chat.

## 1. Mulai development

Buat branch kerja dari `main` terbaru:

```bash
git switch main
git pull --ff-only origin main
git switch -c feat/nama-perubahan
```

Jalankan aplikasi lokal dengan petunjuk di [README.md](README.md). UI aplikasi memakai berkas di `static/`; landing Next.js berada di `landing/`.

## 2. Validasi sebelum commit

Jalankan pemeriksaan yang sesuai dengan berkas yang diubah:

```bash
# Frontend aplikasi: pastikan JavaScript valid dan bundle frontend konsisten
node --check static/app.js
npm run build:desktop-frontend

# Backend Rust dan tes unit
cargo test --bin simulasi-skd-binpoin

# Landing page, bila diubah
cd landing
npm ci
npm run build
cd ..

# Pastikan patch tidak memiliki whitespace error
git diff --check
```

Tinjau semua perubahan sebelum staging:

```bash
git status --short
git diff --stat
git diff
```

Jangan stage file lain hanya karena ikut muncul di `git status`. Secara khusus, jangan commit `.env`, database dump, PDF, report soal, hasil build, atau berkas tidak terkait.

## 3. Commit dan push ke GitHub

Stage hanya berkas yang memang menjadi bagian perubahan. Sesuaikan daftar path dengan pekerjaanmu:

```bash
git add static/index.html static/style.css static/app.js
# Jika landing ikut diubah, tambahkan hanya file landing yang relevan:
# git add landing/app/page.tsx landing/app/preview/page.tsx landing/app/globals.css
# Jika dokumentasi ini bagian dari commit:
# git add DEVELOPMENT_DEPLOY.md

git diff --cached --check
git diff --cached --stat
git diff --cached
git commit -m "Redesign signed-in application UI"
git push -u origin feat/nama-perubahan
```

Buat pull request dari branch fitur ke `main`. Setelah pemeriksaan selesai dan PR digabung, perbarui `main` lokal:

```bash
git switch main
git pull --ff-only origin main
git log -1 --oneline
```

Jangan deploy branch kerja yang belum disetujui sebagai produksi. VPS yang diperiksa sebelumnya belum memiliki checkout Git; deploy aplikasi menggunakan source archive dari commit yang sudah masuk `main`.

## 4. Deploy aplikasi web ke VPS

### 4.1 Siapkan source archive dari commit produksi

Dari root repo lokal, buat archive hanya dari file yang menjadi build context aplikasi. Archive ini berasal dari `HEAD` setelah perubahan sudah ada di `main`:

```bash
git archive --format=tar HEAD \
  Cargo.toml Cargo.lock build.rs Dockerfile compose.web.yml \
  src static data migrations icons scripts/web-up.sh \
  | gzip > /tmp/skd-app-web-release.tar.gz

scp /tmp/skd-app-web-release.tar.gz ubuntu@43.157.225.163:/home/ubuntu/skd-app-web-release.tar.gz
```

Di VPS, ekstrak ke staging. Perintah ini **tidak membaca atau menyalin `.env`**:

```bash
ssh ubuntu@43.157.225.163
set -euo pipefail
cd /home/ubuntu
rm -rf skd-app-web-release
mkdir -p skd-app-web-release
tar -xzf skd-app-web-release.tar.gz -C skd-app-web-release
```

Pastikan staging berisi `compose.web.yml`, `Dockerfile`, `src/`, `static/`, `data/`, dan `migrations/`. Pertahankan `.env` produksi dengan permission terbatas. Jangan menimpa `.env` VPS menggunakan file dari laptop.

### 4.2 Backup image dan build service aplikasi saja

Deploy pada checkout produksi yang sudah ada, supaya Compose tetap memakai project, network, dan volume database yang sama:

```bash
cd /home/ubuntu/skd-app-web-upload
STAMP=$(date -u +%Y%m%dT%H%M%SZ)
OLD_IMAGE=$(docker inspect --format '{{.Image}}' skd-app-web-upload-app-1)
docker tag "$OLD_IMAGE" "skd-app-web-upload-app:rollback-$STAMP"

# Salin source aplikasi dari staging. Jangan salin .env atau data volume.
rsync -a /home/ubuntu/skd-app-web-release/ ./ \
  --exclude='.env' --exclude='postgres_data/' --exclude='backups/'

# Bangun dan ganti service app saja. Database tidak direcreate atau direstart.
docker compose --env-file .env -f compose.web.yml up -d --build --no-deps app
docker compose --env-file .env -f compose.web.yml ps app db
```

Sebelum memakai `rsync --delete`, pastikan source archive memuat seluruh build context. Jangan sampai perintah menghapus `.env`, backup, atau data produksi.

### 4.3 Verifikasi aplikasi live

```bash
curl -fsS -o /dev/null -w 'app: %{http_code}\n' \
  https://skd.binpoin.my.id/app/
curl -fsS -o /dev/null -w 'api: %{http_code}\n' \
  https://skd.binpoin.my.id/app/api/meta
docker compose --env-file .env -f compose.web.yml ps app db
```

Keduanya harus mengembalikan status HTTP sukses (`200`), dan container `db` harus tetap sehat.

Jika aplikasi gagal start, cek `docker compose ... logs --tail=100 app`. Rollback ke image backup dengan mengganti image service `app` ke tag rollback dan menjalankan Compose dengan `--no-deps app`. Jangan menghapus volume Postgres.

## 5. Deploy landing page ke VPS

Landing berjalan pada Next.js di host port `13000`; Nginx untuk `skd.binpoin.my.id/` meneruskan request ke port tersebut. Aplikasi `/app/` adalah service terpisah. Langkah ini hanya mengganti landing container.

### 5.1 Build dan arsipkan artefak lokal

Setelah perubahan landing masuk `main`:

```bash
cd landing
npm ci
npm run build
cd ..

test -s landing/.next/BUILD_ID
tar -czf /tmp/skd-landing-prod.tgz -C landing .next public
scp /tmp/skd-landing-prod.tgz ubuntu@43.157.225.163:/home/ubuntu/skd-landing-prod.tgz
```

Jangan mengarsipkan `.env` atau `node_modules`. Build harus memiliki `.next/BUILD_ID` sebelum ditransfer.

### 5.2 Canary, verifikasi, lalu ganti container

Landing memakai Next.js 15.5.29, Node.js 22, network host, dan port produksi `13000`. Container produksi lama memakai image `binpoin-skd-landing:webapp`; simpan image rollback sebelum menggantinya.

Di VPS, ekstrak artefak dan siapkan `public/` lengkap, termasuk screenshot produk dan file unduhan. Jalankan canary pada port terpisah, memakai image Next.js yang sedang live:

```bash
STAMP=$(date -u +%Y%m%dT%H%M%SZ)
OLD_IMAGE=$(docker inspect --format '{{.Image}}' binpoin-skd-landing)
docker tag "$OLD_IMAGE" "binpoin-skd-landing:rollback-$STAMP"

# Container canary menjalankan npm start; PORT membedakan port uji dari 13000.
docker run -d --name "binpoin-skd-landing-canary-$STAMP" \
  --network host -e PORT=13001 binpoin-skd-landing:webapp

# Tunggu container siap, lalu gantikan artefak Next.js dan aset publik canary.
docker exec "binpoin-skd-landing-canary-$STAMP" rm -rf /app/.next
docker cp /home/ubuntu/skd-landing-release/.next \
  "binpoin-skd-landing-canary-$STAMP:/app/.next"
docker cp /home/ubuntu/skd-landing-release/public/. \
  "binpoin-skd-landing-canary-$STAMP:/app/public/"
docker restart "binpoin-skd-landing-canary-$STAMP"
```

Verifikasi canary sebelum cutover:

```bash
curl -fsS -o /tmp/landing-canary.html http://127.0.0.1:13001/
grep -q 'Profil Binpoin' /tmp/landing-canary.html
grep -q 'Pertanyaan umum' /tmp/landing-canary.html
curl -fsS -o /dev/null http://127.0.0.1:13001/screenshots/materi.png
```

Saat canary sudah sehat, simpan hasilnya sebagai image baru dan ganti container landing. Pertahankan entrypoint `npm run start -- --hostname 0.0.0.0`, `--network host`, dan `PORT=13000`:

```bash
docker commit "binpoin-skd-landing-canary-$STAMP" "binpoin-skd-landing:ui-$STAMP"
docker stop binpoin-skd-landing
docker rm binpoin-skd-landing
docker run -d --name binpoin-skd-landing --restart unless-stopped \
  --network host -e PORT=13000 \
  --entrypoint npm "binpoin-skd-landing:ui-$STAMP" \
  run start -- --hostname 0.0.0.0
```

Verifikasi landing dan aset publik:

```bash
curl -fsS -o /tmp/landing-live.html https://skd.binpoin.my.id/
grep -q 'Profil Binpoin' /tmp/landing-live.html
grep -q 'Pertanyaan umum' /tmp/landing-live.html
curl -fsS -o /dev/null https://skd.binpoin.my.id/_next/static/css/NAMA-FILE-CSS.css
curl -fsS -o /dev/null https://skd.binpoin.my.id/screenshots/materi.png
docker ps --filter name=binpoin-skd-landing
```

Ganti `NAMA-FILE-CSS.css` dengan nama stylesheet yang ditemukan pada HTML live. Jika container baru gagal sehat, hentikan dan hapus container baru, lalu jalankan image `binpoin-skd-landing:rollback-$STAMP` dengan command dan port yang sama.

## 6. Cek akhir setelah deploy

```bash
curl -fsS -o /dev/null -w 'landing: %{http_code}\n' https://skd.binpoin.my.id/
curl -fsS -o /dev/null -w 'application: %{http_code}\n' https://skd.binpoin.my.id/app/
curl -fsS -o /dev/null -w 'API: %{http_code}\n' https://skd.binpoin.my.id/app/api/meta
```

Periksa juga layout di browser desktop dan ponsel, status login, navigasi materi/latihan/riwayat, serta start dan submit ujian. Simpan nama commit, waktu deploy, image rollback, dan hasil pemeriksaan ke catatan rilis tanpa memasukkan rahasia.