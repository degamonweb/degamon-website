import { APP_VERSION } from "@/lib/version";
import {
  CONTACT_LIST_ITEMS,
  INSTAGRAM_HANDLE,
  LEGAL_UPDATED_AT,
  OPERATOR_NAME,
} from "./shared";
import type { LegalDocumentContent } from "./types";

const FEATURE_PENDING = "Berlaku saat fitur tersedia";

/**
 * Syarat dan Ketentuan Penggunaan Degamon.
 * Disusun dari docs/Draft Syarat dan Ketentuan Degamon.md (hanya bagian "Draft Syarat dan Ketentuan").
 */
export const termsContent: LegalDocumentContent = {
  title: "Syarat dan Ketentuan Penggunaan Degamon",
  updatedAt: LEGAL_UPDATED_AT,
  intro: [
    {
      type: "p",
      text: "Mohon baca Syarat dan Ketentuan ini dengan saksama sebelum memakai Degamon. Pasal yang berlabel “Berlaku saat fitur tersedia” mengatur fitur yang belum diluncurkan dan baru mengikat setelah fitur tersebut aktif.",
    },
  ],
  articles: [
    {
      title: "Ketentuan Umum",
      blocks: [
        {
          type: "ol",
          items: [
            "Syarat dan Ketentuan ini (“S&K”) mengatur penggunaan situs Degamon di degaverse.vercel.app beserta seluruh fitur, konten, dan kanal resminya (“Layanan”).",
            `Layanan dikelola oleh **${OPERATOR_NAME}**.`,
            "Dengan mengakses atau menggunakan Layanan, Anda menyatakan telah membaca, memahami, dan menyetujui S&K ini serta [Kebijakan Privasi](/kebijakan-privasi) dan [Lisensi Aset](/lisensi-aset) Degamon. Jika Anda tidak setuju, mohon hentikan penggunaan Layanan.",
          ],
        },
      ],
    },
    {
      title: "Definisi",
      blocks: [
        {
          type: "ol",
          items: [
            "**Degamon**: semesta monster digital beserta karakter, nama, elemen, kisah, ilustrasi, buku konsep, dan kartu Trading Card Game (TCG) Degamon, baik yang ditampilkan di Layanan maupun di media lain.",
            "**Degalog**: katalog monster Degamon di dalam Layanan.",
            "**Pengguna**: setiap orang yang mengakses atau menggunakan Layanan.",
            "**Kreator**: pencetus desain monster (creator) atau ilustrator yang membuat Karya untuk Degamon dan namanya dicantumkan di Degalog, termasuk Pengguna yang kelak mengunggah Karya ke Layanan.",
            "**Karya**: desain, ilustrasi, teks, atau materi lain yang dibuat Kreator dan diunggah ke Layanan.",
            "**Koleksi**: fitur untuk mengumpulkan atau menyimpan monster dan Karya di akun Pengguna.",
            "**Akun**: akun yang dibuat Pengguna untuk masuk (login) ke Layanan.",
            `**Kami**: ${OPERATOR_NAME}, selaku pengelola Layanan.`,
          ],
        },
      ],
    },
    {
      title: "Kelayakan dan Usia",
      blocks: [
        {
          type: "ol",
          items: [
            "Layanan dapat digunakan oleh siapa saja yang berusia minimal **12 tahun**.",
            "Pengguna di bawah 18 tahun wajib mendapat izin dan pengawasan orang tua atau wali, termasuk saat membuat Akun, mengunggah Karya, atau melakukan transaksi.",
            "Dengan menggunakan Layanan, Anda menyatakan bahwa data yang Anda berikan benar dan Anda cakap secara hukum, atau telah mendapat izin dari orang tua atau wali.",
          ],
        },
      ],
    },
    {
      title: "Akun Pengguna",
      status: FEATURE_PENDING,
      blocks: [
        {
          type: "note",
          text: "Berlaku saat fitur akun sudah tersedia. Saat ini Layanan dapat digunakan tanpa Akun.",
        },
        {
          type: "ol",
          items: [
            "Beberapa fitur, seperti Koleksi dan unggah Karya, mengharuskan Anda membuat Akun.",
            "Anda bertanggung jawab menjaga kerahasiaan kata sandi dan atas semua aktivitas yang terjadi di Akun Anda.",
            "Segera beri tahu Kami jika Anda menduga Akun Anda digunakan tanpa izin.",
            "Satu orang tidak boleh membuat Akun ganda untuk menyalahgunakan fitur, dan Akun tidak boleh dipindahtangankan atau dijual.",
            "Kami dapat menangguhkan atau menghapus Akun yang melanggar S&K ini sesuai [Pasal 15](#pasal-15).",
          ],
        },
      ],
    },
    {
      title: "Hak Kekayaan Intelektual Degamon",
      blocks: [
        {
          type: "ol",
          items: [
            "Seluruh karakter, nama monster, logo, desain antarmuka, kisah, ilustrasi, dan buku konsep Degamon dilindungi oleh UU No. 28 Tahun 2014 tentang Hak Cipta dan dimiliki oleh **Tim Degamon dan/atau masing-masing ilustrator/creator**.",
            "Nama ilustrator atau kreator setiap monster dicantumkan di halaman Degalog sebagai pengakuan hak moral pencipta.",
            "Anda boleh melihat, membagikan tautan, dan membuat tangkapan layar Layanan untuk keperluan pribadi, edukasi, ulasan, atau fan art non-komersial dengan mencantumkan sumber “Degamon” dan nama kreatornya.",
            "Tanpa izin tertulis dari Kami, Anda dilarang memakai aset Degamon untuk tujuan komersial, termasuk membuat dan menjual merchandise, NFT, cetakan, atau produk turunan, serta melatih model kecerdasan buatan.",
            "Rincian izin pemakaian aset diatur dalam halaman [Lisensi Aset](/lisensi-aset).",
          ],
        },
      ],
    },
    {
      title: "Karya Kreator dan Konten Pengguna",
      status: "Unggah Karya: berlaku saat fitur tersedia",
      blocks: [
        {
          type: "note",
          text: "Ketentuan tentang unggah Karya berlaku saat fitur unggah sudah tersedia. Saat ini Karya ditampilkan oleh Kami atas kerja sama dengan Kreator dan Ilustrator.",
        },
        {
          type: "ol",
          items: [
            "Hak cipta atas Karya tetap milik Kreator.",
            "Dengan mengunggah Karya, Kreator memberi Kami lisensi non-eksklusif, bebas royalti, dan berlaku di seluruh dunia untuk menyimpan, menampilkan, menyesuaikan ukuran atau format, dan mempromosikan Karya di Layanan serta kanal resmi Degamon (Instagram, WhatsApp, dan media lain), selama Karya masih ditayangkan.",
            "Kreator menjamin bahwa Karya adalah ciptaan asli, tidak menjiplak, tidak melanggar hak pihak lain, dan tidak mengandung unsur yang dilarang di [Pasal 9](#pasal-9) dan [Pasal 10](#pasal-10).",
            "Kami menolak Karya yang dibuat dengan bantuan kecerdasan buatan.",
            "Kami berhak meninjau, menolak, menyunting tampilan, atau menurunkan Karya yang melanggar S&K atau dilaporkan melanggar hak pihak lain.",
            "Pihak yang merasa haknya dilanggar dapat mengirim laporan ke kontak di [Pasal 18](#pasal-18) dengan bukti kepemilikan. Kami akan menindaklanjuti dalam waktu **7 hari kerja**.",
            "Kreator dapat meminta Karya-nya diturunkan kapan saja melalui kontak resmi Kami.",
          ],
        },
      ],
    },
    {
      title: "Pembelian dan Penjualan Karya",
      status: FEATURE_PENDING,
      blocks: [
        {
          type: "note",
          text: "Berlaku saat fitur jual-beli Karya sudah tersedia. Saat ini fitur tersebut belum aktif.",
        },
        {
          type: "ol",
          items: [
            "Harga Karya ditentukan oleh **Tim Degamon**. Harga dapat berbeda di setiap negara dan ditampilkan sebelum pembayaran.",
            "Pembayaran diproses melalui **penyedia pembayaran lokal yang diprioritaskan di Indonesia dan PayPal untuk pembayaran global**. Kami tidak menyimpan data kartu atau rekening Anda.",
            "Dari setiap penjualan, Kreator menerima **50%** dan sisanya menjadi biaya pengelolaan platform. Pencairan dana dilakukan **1 bulan setelah transaksi berhasil**, dengan syarat pencairan menggunakan rekening yang sesuai.",
            "Untuk produk digital, pembeli memperoleh lisensi pemakaian pribadi kecuali disebutkan lain di halaman produk. Pembelian tidak memindahkan hak cipta.",
            "Untuk produk fisik (merchandise), biaya dan estimasi pengiriman ditampilkan saat pemesanan. Risiko kerusakan dalam pengiriman mengikuti ketentuan jasa kurir.",
            "Pengembalian dana hanya diberikan jika produk tidak diterima, rusak, atau tidak sesuai deskripsi, dengan pengajuan paling lambat **3 x 24 jam** setelah diterima. Produk digital yang sudah diunduh tidak dapat dikembalikan, kecuali file rusak.",
            "Hak Anda sebagai konsumen tetap dilindungi sesuai UU No. 8 Tahun 1999 tentang Perlindungan Konsumen.",
          ],
        },
      ],
    },
    {
      title: "Donasi",
      blocks: [
        {
          type: "ol",
          items: [
            "Donasi melalui Saweria bersifat sukarela dan digunakan untuk pengembangan Degamon. **Dana diperuntukkan bagi pameran dan produksi.**",
            "Donasi bukan pembelian dan tidak memberikan hak kepemilikan, saham, atau hak atas karakter Degamon.",
            "Donasi tidak dapat dikembalikan, kecuali terjadi kesalahan transaksi yang dapat dibuktikan.",
            "Transaksi donasi tunduk pada ketentuan Saweria.",
          ],
        },
      ],
    },
    {
      title: "Aturan Komunitas",
      blocks: [
        {
          type: "p",
          text: "Di Layanan, Saluran WhatsApp, Instagram, dan kanal resmi lain, Anda setuju untuk tidak:",
        },
        {
          type: "ol",
          items: [
            "menyebarkan konten yang mengandung SARA, ujaran kebencian, pornografi, kekerasan berlebihan, atau perundungan;",
            "menjiplak karya orang lain atau mengaku sebagai pembuat Karya yang bukan milik Anda;",
            "mengirim spam, promosi tanpa izin, penipuan, atau tautan berbahaya;",
            "menyamar sebagai tim Degamon, Kreator, atau pihak lain;",
            "menyebarkan data pribadi orang lain tanpa izin.",
          ],
        },
        {
          type: "p",
          text: "Kami dapat menghapus konten dan membatasi akses pelanggar tanpa pemberitahuan terlebih dahulu.",
        },
      ],
    },
    {
      title: "Larangan Penggunaan",
      blocks: [
        { type: "p", text: "Anda dilarang:" },
        {
          type: "ol",
          items: [
            "meretas, mengganggu, atau membebani server dan sistem Layanan;",
            "mengambil data atau aset secara otomatis (scraping, bot) tanpa izin tertulis;",
            "memanfaatkan celah sistem (bug) untuk keuntungan sendiri, alih-alih melaporkannya;",
            "menggunakan Layanan untuk kegiatan yang melanggar hukum Indonesia, termasuk UU No. 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik beserta perubahannya.",
          ],
        },
      ],
    },
    {
      title: "Masukan, Kuesioner, dan Laporan Kesalahan",
      blocks: [
        {
          type: "ol",
          items: [
            "Masukan, jawaban kuesioner, dan laporan kesalahan sistem yang Anda kirim boleh Kami gunakan untuk mengembangkan Layanan dan untuk keperluan penelitian akademik, tanpa kewajiban memberi imbalan.",
            "Data dari kuesioner yang dipakai untuk penelitian akan disajikan secara anonim. **Kuesioner akan digunakan untuk riset data terkait produk Degamon secara keseluruhan.**",
          ],
        },
      ],
    },
    {
      title: "Layanan Pihak Ketiga",
      blocks: [
        {
          type: "ol",
          items: [
            "Layanan memuat tautan dan integrasi pihak ketiga, yaitu Saweria (donasi), WhatsApp dan Instagram (komunitas), Vercel (hosting), serta Google Analytics, Amplitude, dan Contentsquare (analitik penggunaan situs).",
            "Penggunaan layanan tersebut tunduk pada syarat dan kebijakan masing-masing pihak ketiga. Kami tidak bertanggung jawab atas isi, keamanan, atau ketersediaannya.",
          ],
        },
      ],
    },
    {
      title: "Privasi dan Data Pribadi",
      blocks: [
        {
          type: "ol",
          items: [
            "Kami memproses data pribadi Anda sesuai [Kebijakan Privasi](/kebijakan-privasi) dan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi. Saat Anda mengunjungi Layanan dan menyetujui cookie, Kami dan penyedia analitik di [Pasal 12](#pasal-12) mengumpulkan data penggunaan seperti halaman yang dibuka, klik, perangkat, dan rekaman sesi, serta menyimpan cookie penghitung pengunjung (`visitor_id`) selama 365 hari. Rinciannya dan cara menolaknya dijelaskan di Kebijakan Privasi.",
            "Anda dapat meminta akses, perbaikan, atau penghapusan data pribadi Anda melalui kontak di [Pasal 18](#pasal-18).",
          ],
        },
      ],
    },
    {
      title: "Penafian dan Batasan Tanggung Jawab",
      blocks: [
        {
          type: "ol",
          items: [
            `Degamon adalah proyek yang masih dikembangkan (versi ${APP_VERSION}). Layanan disediakan “sebagaimana adanya” dan “sebagaimana tersedia”, tanpa jaminan bebas gangguan, galat, atau kehilangan data, termasuk data Koleksi.`,
            "Fitur, monster, statistik, dan konten dapat berubah, ditambah, atau dihapus sewaktu-waktu. Perubahan penting dicatat di [Catatan Rilis](/catatan-rilis).",
            "Sejauh diizinkan hukum, Kami tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari penggunaan Layanan, Karya pihak lain, atau layanan pihak ketiga.",
            "Kreator bertanggung jawab penuh atas Karya yang diunggahnya dan membebaskan Kami dari tuntutan pihak lain yang timbul karena Karya tersebut melanggar hak pihak ketiga.",
          ],
        },
      ],
    },
    {
      title: "Penangguhan dan Penghentian",
      blocks: [
        {
          type: "ol",
          items: [
            "Kami dapat menangguhkan atau menghentikan akses Anda, menghapus Akun, atau menurunkan Karya jika Anda melanggar S&K ini atau hukum yang berlaku.",
            "Anda dapat berhenti menggunakan Layanan dan meminta penghapusan Akun kapan saja.",
            "Kewajiban yang belum selesai, seperti pembayaran atau pencairan dana Kreator, tetap diselesaikan setelah Akun dihentikan.",
          ],
        },
      ],
    },
    {
      title: "Perubahan Ketentuan",
      blocks: [
        {
          type: "ol",
          items: [
            "Kami dapat mengubah S&K ini sewaktu-waktu. Tanggal pembaruan terakhir tercantum di bagian atas halaman.",
            `Perubahan penting akan diumumkan melalui situs, Instagram (${INSTAGRAM_HANDLE}), atau Saluran WhatsApp Degamon.`,
            "Dengan tetap menggunakan Layanan setelah perubahan berlaku, Anda dianggap menyetujui S&K yang baru.",
          ],
        },
      ],
    },
    {
      title: "Hukum yang Berlaku dan Penyelesaian Sengketa",
      blocks: [
        {
          type: "ol",
          items: [
            "S&K ini tunduk pada hukum Negara Republik Indonesia.",
            "Setiap perselisihan diselesaikan terlebih dahulu secara musyawarah dalam waktu 30 hari sejak salah satu pihak menyampaikannya secara tertulis.",
            "S&K ini dibuat dalam Bahasa Indonesia. Jika ada terjemahan, versi Bahasa Indonesia yang berlaku.",
          ],
        },
      ],
    },
    {
      title: "Kontak",
      blocks: [
        {
          type: "p",
          text: "Pertanyaan, laporan pelanggaran, atau permintaan terkait S&K ini dapat dikirim ke:",
        },
        { type: "ul", items: CONTACT_LIST_ITEMS },
      ],
    },
  ],
};
