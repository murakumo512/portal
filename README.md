# Portal & Portfolio — Ado & Dinda (`luhulima.my.id`)

Repository backup lengkap berisi kode sumber frontend (React + Vite), backend (Express + MongoDB), konfigurasi Docker, snapshot database terbaru, serta panduan lengkap setup server (Proxmox, Docker, Portainer, dan NFS).

> 📘 **Versi PDF Panduan Lengkap:** Tersedia di [`docs/PANDUAN_DEPLOY_PORTAINER_NFS.pdf`](docs/PANDUAN_DEPLOY_PORTAINER_NFS.pdf)

---

## Daftar Halaman (Routes)
- **`/`** — Portal Utama Ado & Dinda (kartu menu dinamis, avatar framing, animasi doodle, OpenGraph preview)
- **`/ado`** — Portofolio Mardonius Riel (Ado)
- **`/adin`** — Portofolio Adinda Permatasiwi (Dinda)
- **`/nikah`** — Undangan Pernikahan Digital (mendukung `?to=NamaTamu`)
- **`/date`** — Halaman Rahasia Ajakan Date (tidak tampil di Portal `/`, hanya diakses lewat link langsung)
- **`/admin`** — CMS Dashboard untuk edit semua konten, toggle aktif/nonaktif tiap halaman, dan melihat jawaban `/date`

## Struktur Folder
- `src/` — Kode sumber React & data awal (`PortalWelcomePage.jsx`, `WeddingApp.jsx`, `DateInvitePage.jsx`, `*AdminCMS.jsx`, `App.jsx`)
- `server.js` — Backend Express + MongoDB (`/api/portfolio/:key`, `/api/date-responses`, `/api/upload`, & dynamic OpenGraph)
- `Dockerfile` & `docker-compose.yml` — Konfigurasi build & deploy container
- `backup-db/` — Snapshot data MongoDB (`live-mongodb-bundle-snapshot.json` & `live-date-responses-snapshot.json`)
- `docs/` — Dokumentasi PDF panduan deploy (`PANDUAN_DEPLOY_PORTAINER_NFS.pdf`)

---

## Bagian 1 — Memahami Arsitektur: Kapan Pakai NFS, Kapan Tidak?

Banyak yang bingung saat cuma punya **1 PC fisik** lalu install **Proxmox**: *"Apakah harus bikin 1 VM lagi khusus untuk NFS, atau bisa 1 VM aja?"*

Jawabannya tergantung jumlah VM Docker yang kamu jalankan:

| Kondisi Server Kamu | Perlu NFS? | Arsitektur yang Disarankan |
|---|---|---|
| **1 PC Proxmox → 1 VM Docker + Portainer** | **TIDAK PERLU** | Install Docker + Portainer di 1 VM itu saja. Data/kode langsung pakai folder lokal di VM (bind mount) atau Docker Volume. Lebih cepat, nol ribet! |
| **1 PC Proxmox → 1 VM (tetap mau pakai NFS untuk belajar)** | Opsional | **Bisa di 1 VM yang sama.** Install `nfs-kernel-server` + Docker + Portainer di VM yang sama, tidak wajib bikin VM baru. |
| **1 PC Proxmox → ≥2 VM (Docker Swarm Cluster)** | **YA, PERLU** | Karena container bisa pindah antar VM, folder `/app` dan `uploads/` harus dibagi bersama lewat **1 NFS Server** (bisa di VM NFS terpisah, atau langsung di salah satu VM / host Proxmox). |

---

## Bagian 2 — Cara Push Backup ke Repo GitHub

```bash
# 1. Masuk ke folder backup
cd /Users/brobroriel/Documents/portfolio-backup

# 2. Cek file yang berubah
git status

# 3. Stage semua file (termasuk docs/PANDUAN_DEPLOY_PORTAINER_NFS.pdf & README.md)
git add .

# 4. Commit
git commit -m "Update backup lengkap, panduan Docker, Portainer & NFS"

# 5. Push ke GitHub (branch main)
git push -u origin main
```
*(Jika diminta password saat `git push`, masukkan **Personal Access Token (PAT)** GitHub).*

---

## Bagian 3 — Setup 1: Menggunakan NFS Terpisah + Portainer (Multi-VM / Swarm)

Cocok untuk setup cluster (seperti setup lab dengan 1 NFS server + beberapa node Docker Swarm).

### Langkah 1 — Setup di VM NFS Server (contoh IP: `192.168.200.2`)
1. Install NFS Server dan buat folder aplikasi:
   ```bash
   sudo apt update && sudo apt install -y nfs-kernel-server
   sudo mkdir -p /home/portfolio/app
   sudo chown -R nobody:nogroup /home/portfolio/app
   sudo chmod -R 775 /home/portfolio/app
   ```
2. Salin kode project ke `/home/portfolio/app` (bisa `git clone https://github.com/murakumo512/portal.git /home/portfolio/app`).
3. Daftarkan folder di `/etc/exports` (izinkan subnet VM Docker, misal `192.168.100.0/24`):
   ```bash
   echo "/home/portfolio/app 192.168.100.0/24(rw,sync,no_subtree_check,no_root_squash)" | sudo tee -a /etc/exports
   sudo exportfs -ra
   sudo systemctl restart nfs-kernel-server
   ```
   *(Pastikan firewall mengizinkan port TCP/UDP `2049` dari subnet VM Docker).*

### Langkah 2 — Setup di Setiap VM Docker / Swarm Node (contoh IP: `192.168.100.100`)
1. Install `nfs-common` agar VM Docker bisa me-mount NFS:
   ```bash
   sudo apt update && sudo apt install -y nfs-common
   ```
2. Uji coba koneksi NFS dari VM Docker:
   ```bash
   showmount -e 192.168.200.2
   ```
3. Install Docker & Portainer (di node Manager):
   ```bash
   curl -fsSL https://get.docker.com | sh
   sudo usermod -aG docker $USER
   docker swarm init --advertise-addr 192.168.100.100
   docker volume create portainer_data
   docker run -d -p 8000:8000 -p 9443:9443 -p 9000:9000 \
     --name portainer --restart=always \
     -v /var/run/docker.sock:/var/run/docker.sock \
     -v portainer_data:/data \
     portainer/portainer-ce:lts
   ```

### Langkah 3 — Deploy Stack di Portainer dengan Volume NFS
1. Buka Portainer (`https://IP-MANAGER:9443`) → **Stacks** → **+ Add stack**.
2. Isi Name: `portofolio-riel`, pilih **Web editor**, lalu tempel YAML berikut:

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
      - nfs_portfolio_app:/app
    depends_on:
      - portfolio_mongodb

  portfolio_mongodb:
    image: public.ecr.aws/docker/library/mongo:4.4
    volumes:
      - portfolio_mongo_data:/data/db

volumes:
  nfs_portfolio_app:
    driver: local
    driver_opts:
      type: nfs
      o: addr=192.168.200.2,rw,nfsvers=4,nolock,soft
      device: ":/home/portfolio/app"
  portfolio_mongo_data:
```
3. Klik **Deploy the stack**. Aplikasi aktif di `http://IP-SERVER:8085`.

---

## Bagian 4 — Setup 2: Di 1 PC Baremetal Proxmox yang Sama

Kamu punya **1 PC**, install **Proxmox**, lalu bikin VM. Ada 2 cara:

### Opsi A (Paling Disarankan) — 1 VM Saja, Tanpa NFS
Jika hanya memakai **1 VM** (Ubuntu Server) untuk semua container:
1. Di Proxmox, buat **1 VM Ubuntu Server** (misal 2–4 vCPU, 4 GB RAM, 40 GB Disk).
2. Di dalam VM tersebut, install Docker & Docker Compose:
   ```bash
   curl -fsSL https://get.docker.com | sh
   sudo usermod -aG docker $USER
   ```
3. **Jika Tanpa Portainer:**
   ```bash
   git clone https://github.com/murakumo512/portal.git
   cd portal
   docker compose up -d --build
   ```
4. **Jika Pakai Portainer (di VM yang sama):**
   - Install Portainer:
     ```bash
     docker volume create portainer_data
     docker run -d -p 9000:9000 -p 9443:9443 --name portainer --restart=always \
       -v /var/run/docker.sock:/var/run/docker.sock \
       -v portainer_data:/data portainer/portainer-ce:lts
     ```
   - Buka Portainer → **Stacks** → **+ Add stack** → **Repository** → isi `https://github.com/murakumo512/portal`, branch `refs/heads/main`, compose path `docker-compose.yml` → **Deploy the stack**.

### Opsi B — Tetap Mau Pakai NFS + Portainer di 1 VM yang Sama (Tanpa Bikin VM Kedua)
Bisa! Cocok kalau kamu ingin struktur mount NFS tetap sama di 1 VM saja:
1. Di VM Ubuntu yang sama, install NFS server + client + Docker:
   ```bash
   sudo apt update && sudo apt install -y nfs-kernel-server nfs-common
   sudo mkdir -p /home/portfolio/app
   sudo chown -R nobody:nogroup /home/portfolio/app
   echo "/home/portfolio/app 127.0.0.1(rw,sync,no_subtree_check,no_root_squash) 192.168.0.0/16(rw,sync,no_subtree_check,no_root_squash)" | sudo tee -a /etc/exports
   sudo exportfs -ra
   sudo systemctl restart nfs-kernel-server
   ```
2. Clone repo ke `/home/portfolio/app`:
   ```bash
   git clone https://github.com/murakumo512/portal.git /home/portfolio/app
   ```
3. Di Portainer Stack (di VM yang sama), gunakan konfigurasi `volumes:` NFS seperti Bagian 3 dengan mengganti `addr=` menjadi **IP lokal VM tersebut** (misal `addr=192.168.1.50` atau `127.0.0.1` jika bukan Swarm).

---

## Bagian 5 — Restore Database MongoDB & Update Aplikasi

- **Restore data awal CMS** dari `backup-db/`:
  ```bash
  curl -X PUT http://localhost:8085/api/portfolio/bundle \
    -H "Content-Type: application/json" \
    -d @backup-db/live-mongodb-bundle-snapshot.json
  ```
- **Jika Docker Swarm error `no space left on device`:**
  Jalankan di node yang penuh: `docker system prune -af`
