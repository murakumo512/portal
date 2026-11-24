# Panduan Deployment Mandiri (Self-Deploy Guide)
Project: **Portfolio Mardonius Riel & Adinda Permatasiwi**

File backup ini berisi seluruh kode sumber frontend & backend yang sedang aktif dan berjalan di server saat ini.

---

## 1. Menjalankan di Komputer Lokal (Local Dev)
```bash
# 1. Install dependensi
npm install

# 2. Jalankan development server Vite
npm run dev
```
Buka browser pada:
- Riel: `http://localhost:5173/` atau `http://localhost:5173/ado`
- Dinda: `http://localhost:5173/adin`
- CMS Admin: `http://localhost:5173/admin`

---

## 2. Build & Jalankan Server Mandiri (Self-Hosted Node.js)
```bash
# 1. Build aset frontend (Vite)
npm run build

# 2. Jalankan server Express (pastikan MongoDB aktif jika ingin sinkronisasi cloud)
export MONGO_URI="mongodb://localhost:27017/portfolio_nosql"
node server.js
```
Aplikasi akan aktif di port `8080` (atau sesuai environment variable `PORT`).

---

## 3. Deployment Server / Docker Swarm (Sesuai Setup Lab Server Saat Ini)
Jika kamu ingin deploy ulang ke server lab:
```bash
# Di NFS host (192.168.200.2):
# Salin file src/App.jsx, index.html, server.js, package.json ke /home/portfolio/app/

# Di Swarm host (192.168.100.100):
docker exec 474b75b19c2e npm run build
```
