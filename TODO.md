# Tugas

## 26 Agustus 2025

- Hapus statistik monster untuk sementara waktu (done)
- Benahi desain paginasi (done)
- Tambahkan gradasi pada section chose monster (done)
- Modifikasi aturan prompt AI (done)
- Tambahkan section popular degamon (done)

## 27 Agustus 2025

- Tambahkan class container dan mx-auto untuk semua kontainer (done)
- Selesaikan section popular illustrators (done)
- Selesaikan section find degamon world (done)

## 28 Agustus 2025

- Selesaikan section popular collections (done)
- Selesaikan section news (done)

## 1 September 2025 dan 6 September 2025

- Selesaikan section cta cards (done)
- Selesaikan footer (done)
- Benahi jarak antar-section (done)
- Tambahkan realtime stats section (done)
- Benahi FIXME batch 1 (done)

## 6 September 2025

- Cari alternatif dari objectFit dan objectPosition props untuk <Image /> (done)
- Tambahkan size props pada <Image /> (done)
- Tambahkan gradasi pada container utama home (hilangkan warna background pada semua section dulu) (done)

## 11 September 2025 dan 17 September 2025

- (Figma) Salin desain terbaru (done)
- Hilangkan tipe eksplisit "any"
- Menghapus / mengomentari hal-hal yang belum waktunya ditampilkan
- Tambah swiper:
  1. Overview (done)
  2. Pilih monster andalamu (done)
  3. Degamon terpopuler x2 (done)
  4. Koleksi terpopuler x2 (done)

## 29 November 2025

A. Home

- Hover card elemen yang membentuk dunia smooth (done)
- & Terdapat dropdown
- Dropdown pilih monster andalanmu (done)
- Hover card monster + hyperlink ke halaman detail (done)

B. Degalog

- Search, filter, sorting monster (done)
- Hover card monster + hyperlink ke halaman detail (done)
- Pagination

C. Detail

- Hide statistik (done)
- Hide tim terbaik (done)

## 26 Desember 2025 - 27 Desember 2025

Z. General

- Ganti nama elemen dari B. Inggris ke B. Indonesia (done)
- Fix bug
- Refactor kode
- Cek ulang data monster dan perbaiki jika ada yang salah/kurang

A. Home

- Dropdown elemen yang membentuk dunia
- Urgent: Filter dan sorting (done)
- Tambahkan tombol "lihat selengkapnya" pada pilih (done)
- Mini: link lihat selengkapnya (done), card yang tidak memiliki kelemahan diberi placeholder (done)

B. Degalog

- Urgent: Search, filter, sorting (done)

C. Detail

- Warna dinamis berdasarkan elemen (done)
- Informasi detail monster (done)
- Urgent: fix error http://localhost:3000/degalog/0023 (done)
- Mini: penanganan tag kosong (done)
- Ganti tulisan B. Inggris ke B. Indonesia

## 30 Desember 2025

- Tambahkan kolom additionalElementId pada tabel monsters di Supabase (done)
- Lanjutkan AsyncChoseMonster (aborted)

## 1, 4 Januari 2026

- Tambahkan animasi loading.tsx skeleton pada halaman home, degalog, section worlds element pada home. (done)
- Ubah hardcoded elemen utillity seperti elementsDictionary pada elementUtils.ts menjadi dinamis (done)
- Ubah nama elemen listrik menjadi petir (done)
- Fix bug pada BUGS.md (done)
- Tombol filter di degalog, ketika dipilih elemen a, b, c, lalu ganti viewport ke mobile, select filter pada tampilan tablet dan mobile masih unchecked (done)
- Ubah tombol sortir pada degalog tampilan mobile meniadi rasio 1x1 (done)
- Integrasi channel WA pada CTA (done)
- Migrasi gambar ke format webp (dohe)
- Quality control

## 5 Januari 2025

- Mengganti nama elemen: (done)
  1. Listrik -> Petir
  2. Baja -> Metal
  3. Tumbuhan -> Alam
- Tambahkan fungsionalitas pada tombol lihat selengkapnya pada section find degamon world (done)
- Warna bg container "belum ada monster" perlu diselaraskan dengan bg section (home dan degalog) (done)
- Mengubah text aligment pada tombol CTA menjadi center (done)

## 6 Januari 2025

- Masukkan data monster
- Buat GTAG baru
- Sistem hitung pengunjung otomatis

## 7 Januari 2025

Prioritas web Degamon hari ini:

Catatan:

- (done) Carousle ada 2 desain berbeda (Full ditampilkan & Coming soon buat kartu limited) - Landing Page
- (done) Urutkan carousle berdasarkan number paling kanan 1, limited ditaruh paling kiri - Landing Page
- (done) Tombol "lihat selengkapnya" belum diarahkan ke halaman DegaLog - Landing Page Mobile
- (done) Monster limited sembunyikan dari DegaLog dahulu - DegaLog Section
- (done) Ketika mengakses halaman detail monster limited yang disembunyikan, tampilkan 404
- (done) Hypertext "lihat selengkapnya" tambahkan icon arrow-right - DegaLog Section
- (done) Button deskripsi sementara ditambahkan icon "lock" - Detailed Monster Page
- (done) Tambahkan kategori sortir urutkan Angka terendah & angka tertinggi - DegaLog Section

Update Assets: (Prioritas)

- (done) Common: Aabrex, Kataphus, Bonbon - Card Design
- (done) Rare: Blep, Zyranthis - Card Design

Rincian monster: (Prioritas)

- Sesuaikan isi data yang typo
- (done) Awal kata setiap jawaban data "kapital"
- (done) Berat & Tinggi pakai satuan (Kg & Cm)
- (done) "Illustrator" diubah menjadi "Creator"
- (done) "Total evolusi" diubah menjadi "Region"

Lainnya:

- (done) Informasi detail monster belum lengkap - Detailed
- (done) Elemen kelemahan colorless belum muncul pada card - Degalog
- (done) Nama elemen kelemahan masih ada yang belum benar - Home & Degalog

Blockers:

-

## 8 Januari 2025

- (done) Ubah nama creator monster Kataphus menjadi KK
- (done) Tambahkan berat dan tinggi monster Kataphus
- (done) Debug sesuai pada BUGS.md
- Sesuaikan lagi warna action pada hypertext / button (Hover / Actived / Disabled) - All Page
- Cek kebenaran DB
- (done) Tambah GTAG
- Buat statistik home dinamis
- Tambahkan redirect untuk degamon-rose.vercel.app
- Atasi tech debt yang ditandai TODO

## 9 Januari 2025

1. (done) Desain Kartu 3 limited di carousle - Landing Page
2. (done) Tokens darknessElementLabel-bgColorSolid : #E9D9FD;
3. (done) Card DegaLog hover zoom in gambar monster e, tapi tetap pertahankan hover card sebelumnya - DegaLog Section
4. (done) Tombol "Konfirmasi" & "Reset" cursor pointer - DegaLog Section
5. (done) Hover teks Footer warna putih tanpa underline
6. (done) Hover teks Header warna merah sedikit gelap tanpa underline
7. (done) Hover teks Navbar & Footer -> Font Weight naik +100 / +200
8. (done) Tombol "Dapatkan Info Resmi" direct ke IG Degamon - Landing Page
9. (done) Section Galeri & Kartu disembunyikan - Detailed Monster Page
10. (done) Hyperlink "Saluran / Saluran Degamon" direct ke Channel Whatsapp
11. (done) Hyperlink "Donasi" direct ke Saweria

<note>
trigger Hover e ndek div card e, uduk ndek img e.. dadi sekali Hover ngetrigger:

1. Zoom In Img
2. Ukuran div Card e gede kyok animasi sebelume

</note>

*Channel Whatsapp:
https://whatsapp.com/channel/0029Vb6A7hFH5JLvy6mJ5a3w
*Link Saweria:
https://saweria.co/DegamonOfficial

Ngga terlalu penting:

- Card Hover Carousle https://youtube.com/shorts/Pk_GOSViwrg?si=UQkWET4u_S8aWwcF

- semisal dikategorikan yaopo? mksde:
  1. Common: Gaperlu efek holo full color
  2. Rare: Dilapisi seakan2 warna silver / metalic (main warna silver), tpi pas dihover / digerakne gaperlu kyok nggilap2
  3. Limited: Dilapisi Holo (Kyok sebelume) + dihover tetep nggilap

\*Tujuane sedikit mengurangi beban kecepatan website

- (done) Rifky: oiyo zoom-in card monster e iku sedikut kurangono titik lek ngezoom

## 12, 13, 18 Januari 2025

- Integrasi google analytics:
  1. Tambahkan console.log(params) terlebih dahulu untuk memastikan data yang akan dikirim valid (done)
  2. Ganti console.log(params) menjadi fungsi event (done)
  3. Test semua event GA (done)
  4. Nonaktifkan event GA untuk localhost (done)

- Cari penyebab FPS drop pada halaman home (done)

## 19 Januari 2025

Optimasi SEO:

- Metadata statis/dinamis di setiap page.tsx (done)
- Sesuaikan isi konten metadata dengan Degamon (done)

## 20 Januari 2025

- Tambahkan breadcrumb pada Degalog (done)
- Tambahkan JSON-LD untuk halaman detail monster (done)
- Tambahkan kolom slug pada tabel monster pada DB (done)

## 21 Januari 2025

- Buat repo untuk lingkungan testing (done)
- Implementasi SSG pada /degalog/[id]/page.tsx (done)
- Implementasi memoization pada /degalog/[id]/page.tsx (done)
- Ubah URL halaman detail dari /degalog/[id] menjadi /degalog/[slug] (done)

## 27, 28 Januari 2025

- (preview) Menambahkan APP_ENV=test pada vercel akun degaverse-test.vercel.app, tambahkan APP_ENV=production pada akun degaverse.vercel.app, ubah semua process.env.NODE_ENV menjadi process.env.NEXT_PUBLIC_APP_ENV
- (done) Tambahkan property sizes pada semua <Image /> - All page
- (done) Urutkan heading h1, h2, h3, ... - All page
- (done) Hapus kode yang tidak digunakan - All page

## Selanjutnya

- (in progress) Optimasi performa lighthouse yang belum optimal
- Integrasi google search console (GSC)
- (in progress) Tambahkan dynamic import menggunakan next/dynamic untuk memuat komponen hanya ketika dibutuhkan - Home, Degalog
- Optimasi "network dependency tree", hindari chaining critical request, by reducing the length of chains, reducing the download size of resources, or deferring the download of unnecessary resources to improve page load. - Home, Degalog
