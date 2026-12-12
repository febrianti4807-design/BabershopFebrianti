BARBERSPACE - CLASSIC BARBERSHOP
================================

ISI PROJECT
- index.html       : halaman beranda
- layanan.html     : daftar layanan, harga, dan filter kategori jQuery
- booking.html     : form booking, validasi, estimasi harga, dan riwayat booking
- css/style.css    : desain responsif tema cokelat-cream
- js/script.js     : JavaScript, DOM, EventListener, LocalStorage, dan jQuery

CARA MENJALANKAN
1. Ekstrak file BARBERSPACE.zip.
2. Buka Visual Studio Code.
3. Pilih File > Open Folder, lalu pilih folder BARBERSPACE.
4. Buka file index.html.
5. Klik kanan lalu pilih "Open with Live Server" (jika ekstensi Live Server sudah terpasang).
   Alternatif: klik dua kali index.html untuk membukanya di browser.
6. Pastikan internet aktif untuk memuat Google Fonts, gambar hero, dan jQuery CDN.

FITUR UTAMA
1. Navigasi antar 3 halaman.
2. Daftar layanan dan harga.
3. Filter kategori layanan menggunakan jQuery .on(), .each(), dan efek fade.
4. Form booking dengan validasi nama, nomor WhatsApp, email opsional, layanan, barber, tanggal, dan jam.
5. Estimasi harga otomatis berdasarkan layanan.
6. Penyimpanan booking ke LocalStorage.
7. Riwayat booking serta fitur hapus satu data atau semua data.

KOMPONEN MATERI YANG DITERAPKAN
- HTML5 dan semantic elements: header, nav, main, section, article, aside, footer.
- CSS responsive menggunakan media query.
- JavaScript function: formatRupiah(), validateBooking(), renderBookingHistory(), dan lainnya.
- Selection/percabangan: if dan conditional operator.
- Looping: map(), forEach(), each().
- Object: object services dan object data booking.
- DOM: getElementById(), querySelectorAll(), innerHTML, textContent.
- EventListener: click, change, submit.
- jQuery: filter layanan pada halaman layanan.
- LocalStorage: menyimpan data booking pada browser.

CATATAN
- Project ini menggunakan frontend saja. Belum ada backend/database online.
- Data booking hanya tersimpan di browser/perangkat yang digunakan.
- jQuery dimuat melalui CDN, sehingga membutuhkan koneksi internet.
- Nama barber, harga, dan jam operasional merupakan data contoh untuk project.
