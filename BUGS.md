## MINOR

- Icon elemen hilang (done)
- Teks (1) pada tombol filter terlalu besar (done)
- Tombol filter dan sortir degalog (done)
  Flow: memilih filter api dan tanah -> ganti ke tampilan tablet -> item api dan tanah tidak tercentang (masih default) -> ganti pada tampilan mobile -> juga default -> ubah filter ke air -> ganti tampilan tablet -> ikut terubah
  Deskripsi: Pergantian antara tampilan tablet dan mobile tidak ada masalah.
  Masalah: pada FilterDropdown terdapat state tempSelected. Karena pada Search, terdapat > 1 komponen FilterDropdown sehingga masing-masing nilai tempSelected berbeda.
  Solusi: setiap konfirmasi perubahan filter/sortir pada satu tombol, tombol lain harus dirender ulang dengan cara menambahkan key berisi opsi yang dipilih pada <FilterElement> sehingga setiap ada perubahan opsi, semua komponen akan memiliki nilai selected yang sama.

- (done) Pencet gulir ke bawah -> pencet Lihat Selengkapnya -> back halaman direct url #choose monster & halaman tetap ndek DegaLog, haruse balik lek landing page. kyoke enek id #choose monster ndek DegaLog Page, ndek url e pas tak back teko halaman DegaLog ngene: https://degaverse.vercel.app/#choose-monster tapi tetep ndek halaman DegaLog, ngga balik ndek landing page

- Holo card:
  1. Sing iso di-hover konten / kartu tengah tok
  2. Sing limited kan statuse sek rahasia, iku gaperlu di-hover ngenteni lek wis resmi ae..
  3. Efek holo pada card index 0-2 tidak berfungsi sepenuhnya
