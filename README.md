# StudySpace – Dashboard Manajemen Tugas Kuliah

StudySpace adalah aplikasi berbasis React untuk membantu mahasiswa mengelola tugas kuliah, memantau tenggat waktu, dan mengatur aktivitas akademik dalam satu dashboard.

## Fitur Aplikasi

- Menambahkan tugas kuliah.
- Mengedit informasi tugas.
- Menghapus tugas.
- Mengubah status tugas menjadi selesai atau belum selesai.
- Mencari dan memfilter tugas.
- Melihat statistik tugas.
- Memilih tanggal melalui kalender.

## Teknologi yang Digunakan

- **React** – membangun antarmuka menggunakan komponen yang dapat digunakan kembali.
- **TypeScript** – membantu penulisan kode dengan tipe data yang lebih terstruktur.
- **Vite** – menjalankan server pengembangan dan membangun aplikasi.
- **CSS** – mengatur tampilan dan responsivitas aplikasi.
- **Git dan GitHub** – mengelola versi kode dan menyimpan repository proyek.

## Konsep React yang Diterapkan

### 1. Components
Aplikasi dibangun menggunakan beberapa komponen terpisah, seperti Header, Sidebar, TaskForm, TaskList, TaskItem, TaskFilter, dan TaskStats.

### 2. Props
Props digunakan untuk mengirim data dan fungsi dari komponen induk ke komponen anak agar komponen dapat digunakan kembali.

### 3. State
Hook `useState` digunakan untuk mengelola data yang dapat berubah, seperti data tugas, status tugas, dan pilihan tanggal.

### 4. Event Handling
Event seperti `onClick`, `onChange`, dan `onSubmit` digunakan untuk menangani interaksi pengguna.

### 5. Conditional Rendering
Conditional rendering digunakan untuk menampilkan elemen berdasarkan kondisi tertentu, seperti status tugas dan mode pengeditan.

### 6. List Rendering
Method `map()` digunakan untuk menampilkan daftar tugas dan data lainnya secara dinamis. Setiap elemen daftar menggunakan `key`.

## Cara Menjalankan Proyek

Pastikan Node.js sudah terpasang, kemudian jalankan perintah berikut:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite di browser.

## Build untuk Produksi

Untuk membuat versi produksi, jalankan:

```bash
npm run build
```

Hasil build akan disimpan di folder `dist`.

## Identitas Pengembang

- **Nama:** Azmi Putri Kuswandi
- **NIM:** 1247050126
- **Program Studi:** Teknik Informatika
- **Kelas:** A
- **Universitas:** UIN Sunan Gunung Djati Bandung
