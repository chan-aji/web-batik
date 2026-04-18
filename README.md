# MAHADI BATIK

MAHADI BATIK adalah website brand batik premium dengan nuansa heritage luxury Indonesia. Project ini menghadirkan landing page elegan untuk katalog batik, dilengkapi admin panel terpisah agar pemilik dapat mengelola koleksi produk secara lebih profesional.

## Fitur Utama

- Landing page batik premium dengan visual heritage, elegan, dan responsif.
- Admin panel terpisah untuk pemilik brand.
- Manajemen produk batik, termasuk tambah, edit, hapus, status aktif/nonaktif, dan produk unggulan.
- Manajemen kategori produk.
- Upload gambar produk melalui UploadThing.
- Integrasi database MySQL/TiDB menggunakan Prisma.
- Integrasi WhatsApp untuk pemesanan cepat dari halaman publik.
- Struktur data dan komponen yang siap dikembangkan menjadi katalog atau toko online.

## Stack Teknologi

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- MySQL/TiDB
- UploadThing
- Framer Motion

## Cara Menjalankan Project

1. Install dependency:

```bash
npm install
```

2. Siapkan environment variable:

```bash
cp .env.example .env
```

3. Isi konfigurasi database dan UploadThing di `.env`.

4. Generate Prisma Client:

```bash
npx prisma generate
```

5. Jalankan development server:

```bash
npm run dev
```

6. Buka website:

```text
http://localhost:3000
```

Admin panel tersedia di:

```text
http://localhost:3000/admin
```

## Catatan Pengembangan

Project ini masih dapat dikembangkan lebih lanjut, misalnya dengan sistem autentikasi admin yang lebih kuat, halaman detail produk, checkout, riwayat pesanan, integrasi pembayaran, dan penyimpanan media yang lebih terstruktur.

## Keamanan

File `.env` tidak boleh di-commit ke repository karena berisi kredensial database, token UploadThing, dan konfigurasi sensitif lainnya. Gunakan `.env.example` sebagai template konfigurasi.
