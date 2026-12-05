# IT Helpdesk Arunika (`ITHD`) — Prototype Website

Prototype website simulasi **IT Helpdesk and Incident Management System** untuk studi kasus **Arunika Group**, disusun oleh **Kelompok Penerbang Roket** (Mata Kuliah Manajemen Proyek Sistem Informasi, Universitas Bakrie).

## Halaman Utama
1. **Dashboard Overview** — Ringkasan metrik KPI tiket, distribusi status (`To Do`, `In Progress`, `Done`), distribusi 4 kategori gangguan, insiden kritis, dan log aktivitas.
2. **Buat Tiket Baru** (`US-01` / `ITHD-8`, `US-02` / `ITHD-9`) — Formulir pelaporan gangguan terpusat dengan dropdown wajib 4 kategori (*Perangkat Keras*, *Jaringan*, *Akun Pengguna*, *Aplikasi*), info *routing* tim IT, simulasi lampiran bukti, dan generate ID otomatis (`ITHD-xxx`).
3. **Antrean & Detail Tiket** (`US-04` / `ITHD-11`, `US-05` / `ITHD-12`, `US-06` / `ITHD-13`) — Daftar antrean & *Board View*, pengurutan prioritas *Highest* di posisi teratas, dropdown *Assignee* Staf IT Support, serta tombol ubah status dengan *auto-timestamp*.
4. **Pelacakan Status Karyawan** (`US-07` / `ITHD-14`) — Pemantauan progres tiket dan penanggung jawab secara *real-time*.

## Catatan Prototype
* Data disimpan lokal pada peramban (`localStorage`) tanpa backend atau basis data server.
* Tersedia pengalih peran simulasi (`Karyawan`, `Staf IT Support`, `IT Manager`) pada *topbar* sesuai `US-03`.

## Deploy ke Cloudflare Pages
* **Framework preset:** `None`
* **Build command:** *(kosongkan)*
* **Build output directory:** `/` (atau `.`)
