# Portal & Portfolio — Ado & Dinda (`luhulima.my.id`)

Repository backup lengkap berisi kode sumber frontend (React + Vite), backend (Express + MongoDB), konfigurasi Docker, serta snapshot database terbaru.

## Daftar Halaman (Routes)
- **`/`** — Portal Utama Ado & Dinda (kartu menu dinamis, avatar framing, animasi doodle, OpenGraph preview)
- **`/ado`** — Portofolio Mardonius Riel (Ado)
- **`/adin`** — Portofolio Adinda Permatasiwi (Dinda)
- **`/nikah`** — Undangan Pernikahan Digital (mendukung `?to=NamaTamu`)
- **`/date`** — Halaman Rahasia Ajakan Date (tidak tampil di Portal `/`, hanya bisa diakses lewat link langsung)
- **`/admin`** — CMS Dashboard untuk edit semua konten di atas, toggle aktif/nonaktif tiap halaman, dan melihat jawaban `/date`

## Struktur Folder Penting
- `src/` — Komponen React & data awal (`PortalWelcomePage.jsx`, `WeddingApp.jsx`, `DateInvitePage.jsx`, `*AdminCMS.jsx`, `App.jsx`)
- `server.js` — Server Express (API MongoDB `/api/portfolio/:key`, `/api/date-responses`, `/api/upload`, & dynamic OpenGraph meta tags)
- `Dockerfile` & `docker-compose.yml` — Konfigurasi container untuk deploy Docker / Portainer
- `backup-db/` — Snapshot data MongoDB terbaru (`live-mongodb-bundle-snapshot.json` & `live-date-responses-snapshot.json`)

---

## 1. Cara Push Backup ke GitHub

Masuk ke folder project di terminal:
```bash
cd /Users/brobroriel/Documents/portfolio-backup
```

Cek status file yang berubah:
```bash
git status
```

Stage, commit, dan push ke branch `main` (`https://github.com/murakumo512/portal.git`):
```bash
git add .
git commit -m "Backup lengkap portal, nikah, /date, dan panduan Docker"
git push -u origin main
```

> **Catatan:** Jika belum pernah login Git di Mac, saat `git push` gunakan Personal Access Token (PAT) GitHub sebagai password, atau login via GitHub CLI (`gh auth login`).

---

## 2. Cara Deploy di Docker **Tanpa Portainer**

Pastikan **Docker** dan **Docker Compose** sudah terpasang di server.

1. Clone repository dari GitHub (atau salin folder backup ke server):
   ```bash
   git clone https://github.com/murakumo512/portal.git
   cd portal
   ```
2. Build & jalankan container di background:
   ```bash
   docker compose up -d --build
   ```
3. Cek status container dan log:
   ```bash
   docker compose ps
   docker compose logs -f portfolio
   ```
4. Aplikasi berjalan di **`http://IP-SERVER:8085`**.
5. Jika ada update kode baru nanti, cukup jalankan:
   ```bash
   git pull
   docker compose up -d --build
   ```

---

## 3. Cara Deploy di Docker **Pakai Portainer**

### Opsi A — Langsung dari GitHub Repository (Paling Praktis)
1. Buka dashboard **Portainer** → pilih Environment → klik **Stacks** → **+ Add stack**.
2. Isi **Name**: `portofolio-riel`.
3. Pada **Build method**, pilih **Repository**.
4. Isi:
   - **Repository URL**: `https://github.com/murakumo512/portal`
   - **Repository reference**: `refs/heads/main`
   - **Compose path**: `docker-compose.yml`
   *(Jika repo di-set Private, aktifkan Authentication dan masukkan username + Personal Access Token GitHub).*
5. Klik **Deploy the stack**.
6. Untuk update di masa depan, cukup klik stack `portofolio-riel` → **Pull and redeploy** (aktifkan **Re-pull image and redeploy**).

### Opsi B — Pakai Web Editor (Mount Folder NFS / Host seperti Docker Swarm)
Jika kamu menaruh source code di host (misalnya `/home/portfolio/app`):
1. Di Portainer → **Stacks** → **+ Add stack** → pilih **Web editor**.
2. Tempel konfigurasi stack:
   ```yaml
   version: "3.8"
   services:
     portfolio:
       image: node:20-alpine
       working_dir: /app
       command: sh -c "npm install && npm run build && npm start"
       ports:
         - "8085:8080"
       environment:
         - PORT=8080
         - MONGO_URI=mongodb://portfolio_mongodb:27017/portfolio_nosql
       volumes:
         - /home/portfolio/app:/app
       depends_on:
         - portfolio_mongodb

     portfolio_mongodb:
       image: public.ecr.aws/docker/library/mongo:4.4
       volumes:
         - portfolio_mongo_data:/data/db

   volumes:
     portfolio_mongo_data:
   ```
3. Klik **Deploy the stack**.

---

## 4. Restore Data MongoDB (Jika Pindah Server Baru)

Jika deploy di server baru yang database-nya masih kosong, kembalikan isi CMS dari file snapshot di `backup-db/`:
```bash
curl -X PUT http://localhost:8085/api/portfolio/bundle \
  -H "Content-Type: application/json" \
  -d @backup-db/live-mongodb-bundle-snapshot.json
```
