# Tugas Minggu 13 - AI untuk Web

Nama: Samuel Purba  
NIM: 124140185  
Kelas: RA  
Tema UTS: Destinasi Wisata Lampung

## Fitur AI
Fitur yang dipilih adalah ringkasan deskripsi destinasi wisata dan saran kategori. Fitur ini membantu pengguna merapikan informasi destinasi sebelum disimpan. Hasil AI diberi label dan masih dapat diedit.

## Menjalankan API
```bash
pip install -r requirements.txt
copy .env.example .env
fastapi dev main.py
```

Mode default adalah `tiruan`, sehingga tidak membutuhkan API key. Untuk model sungguhan, isi `LLM_BASE_URL`, `LLM_MODEL`, dan `LLM_API_KEY` di `.env`. Jangan commit `.env`.

## Menjalankan halaman Next.js
Salin folder `web` ke proyek Next.js atau jalankan dari proyek Next.js yang sudah disiapkan. Halaman tersedia di `/ringkas`.
