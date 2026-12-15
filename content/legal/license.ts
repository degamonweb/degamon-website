import {
  CONTACT_EMAIL,
  CONTACT_LIST_ITEMS,
  LEGAL_UPDATED_AT,
  OPERATOR_NAME,
} from "./shared";
import type { LegalDocumentContent } from "./types";

/**
 * Lisensi Aset Degamon.
 * Disusun dari docs/Lisensi Aset Degamon (Draft).md (hanya bagian "Draft Lisensi Aset").
 */
export const licenseContent: LegalDocumentContent = {
  title: "Lisensi Aset Degamon",
  updatedAt: LEGAL_UPDATED_AT,
  intro: [
    {
      type: "p",
      text: "Halaman ini menjelaskan siapa pemilik aset Degamon, bagaimana Anda boleh memakainya, dan cara meminta izin. Halaman ini adalah bagian dari [Syarat dan Ketentuan](/syarat-ketentuan) Degamon. Istilah “Kami”, “Layanan”, “Degamon”, “Degalog”, “Kreator”, dan “Karya” memiliki arti yang sama seperti di S&K.",
    },
  ],
  articles: [
    {
      title: "Kepemilikan Aset",
      blocks: [
        {
          type: "ol",
          items: [
            "“Aset Degamon” meliputi nama dan karakter monster, ilustrasi Degalog, kartu Trading Card Game (TCG) Degamon, buku konsep, kisah dan deskripsi monster, logo, maskot, nama “Degamon”, “Degalog”, dan “Degaverse”, grafis latar, serta desain antarmuka Layanan.",
            `Aset Degamon dilindungi oleh UU No. 28 Tahun 2014 tentang Hak Cipta dan dimiliki oleh **${OPERATOR_NAME}** dan/atau masing-masing creator dan ilustrator. **Hak cipta tetap milik creator dan ilustrator, dengan lisensi kepada tim.**`,
            "Setiap monster dapat memiliki dua pencipta: **creator** (pencetus desain dan konsep monster) dan **ilustrator** (pembuat ilustrasi akhir dan kartu). Nama keduanya dicantumkan di halaman Degalog sebagai pengakuan hak moral.",
            "Nama dan logo Degamon adalah tanda pengenal resmi proyek. **Merek Degamon belum diajukan pendaftarannya ke Direktorat Jenderal Kekayaan Intelektual (DJKI).**",
            "Aset pihak ketiga, seperti font, ikon, dan library kode, tetap milik pemiliknya masing-masing dan dipakai sesuai lisensinya (lihat [Pasal 5](#pasal-5)).",
            "Kecuali diizinkan oleh halaman ini atau izin tertulis dari Kami, semua hak atas Aset Degamon dilindungi undang-undang.",
          ],
        },
      ],
    },
    {
      title: "Penggunaan yang Diizinkan Tanpa Meminta Izin",
      blocks: [
        {
          type: "p",
          text: "Anda boleh memakai Aset Degamon tanpa meminta izin terlebih dahulu untuk keperluan berikut, selama non-komersial dan mengikuti aturan atribusi di [Pasal 4](#pasal-4).",
        },
        {
          type: "table",
          headers: ["Penggunaan", "Yang boleh", "Batasan"],
          rows: [
            [
              "Fan art",
              "Menggambar ulang, membuat versi gaya sendiri, cosplay, atau cerita fan fiction tentang monster Degamon",
              "Tidak dijual, tidak diakui sebagai desain resmi, dan tidak memakai logo Degamon seolah karya resmi",
            ],
            [
              "Media sosial",
              "Membagikan tautan, tangkapan layar, atau ilustrasi Degalog di akun pribadi",
              "Jangan memotong atau menghapus nama Kreator dan watermark (jika ada)",
            ],
            [
              "Edukasi dan riset",
              "Memakai aset di tugas kuliah, presentasi, skripsi, atau materi ajar",
              "Sebutkan sumber; untuk publikasi ilmiah yang dicetak, beri tahu Kami lewat email",
            ],
            [
              "Ulasan dan konten kreator",
              "Membahas Degamon di video, streaming, blog, atau podcast",
              "Boleh dimonetisasi lewat iklan platform, selama aset bukan produk yang dijual",
            ],
            [
              "Media dan pers",
              "Memakai logo, tangkapan layar, dan ilustrasi untuk pemberitaan tentang Degamon",
              "Logo tidak diubah warna atau bentuknya; minta aset resolusi tinggi lewat email",
            ],
            [
              "Kartu TCG untuk bermain",
              "Mencetak kartu untuk dimainkan sendiri atau bersama teman (proxy)",
              "Tidak dijual, tidak ditukar dengan uang, dan tidak dibuat menyerupai kartu resmi untuk menipu",
            ],
          ],
        },
        {
          type: "p",
          text: "Kami dapat meminta Anda menurunkan karya yang memakai Aset Degamon jika dianggap merugikan nama baik Degamon, Kreator, atau Universitas Negeri Surabaya.",
        },
      ],
    },
    {
      title: "Penggunaan yang Dilarang dan Penggunaan Komersial",
      blocks: [
        {
          type: "ol",
          items: [
            {
              text: "Tanpa izin tertulis dari Kami, Anda dilarang:",
              children: [
                {
                  type: "ol",
                  items: [
                    "menjual atau memproduksi merchandise, cetakan, stiker, kaos, gantungan kunci, atau produk lain yang memuat Aset Degamon, termasuk fan art monster Degamon;",
                    "mencetak, menjual, atau mendistribusikan kartu TCG Degamon, termasuk kartu tiruan atau kartu “custom” yang menyerupai kartu resmi;",
                    "memakai nama, logo, atau karakter Degamon untuk iklan, sponsor, nama usaha, akun media sosial, atau produk yang terkesan resmi;",
                    "menjual Aset Degamon dalam bentuk digital, termasuk NFT, template, atau paket aset;",
                    "memakai Aset Degamon untuk melatih, menyempurnakan, atau menjadi masukan model kecerdasan buatan (AI), atau membuat monster tiruan dengan AI lalu mengakuinya sebagai Degamon;",
                    "mengubah ilustrasi lalu mengakui diri sebagai pencipta aslinya, atau menghapus nama Kreator;",
                    "memakai Aset Degamon dalam konten yang mengandung SARA, pornografi, kekerasan berlebihan, ujaran kebencian, judi, atau politik praktis;",
                    "mengambil aset secara massal dari Layanan dengan bot atau scraping.",
                  ],
                },
              ],
            },
            "**Penggunaan komersial** adalah setiap pemakaian yang menghasilkan uang atau keuntungan, baik langsung maupun tidak langsung, termasuk penjualan produk, jasa berbayar, dan promosi merek lain.",
            "Penggunaan komersial hanya boleh dilakukan dengan perjanjian lisensi tertulis dari Kami. Kami akan membicarakannya dengan creator dan ilustrator monster terkait sebelum memberi izin. Pembagian royalti untuk creator dan ilustrator ditentukan dalam perjanjian lisensi, misalnya mengikuti skema 50% seperti di [Pasal 7 S&K](/syarat-ketentuan#pasal-7).",
            "Izin yang diberikan kepada satu pihak tidak berlaku untuk pihak lain dan tidak dapat dipindahtangankan.",
          ],
        },
      ],
    },
    {
      title: "Atribusi dan Kredit Kreator",
      blocks: [
        {
          type: "ol",
          items: [
            "Setiap pemakaian Aset Degamon, termasuk fan art, wajib mencantumkan sumber “Degamon” dan, bila memakai ilustrasi atau kartu, nama creator dan ilustrator monster tersebut seperti tertulis di Degalog.",
            {
              text: "Format atribusi yang disarankan:",
              children: [
                {
                  type: "ul",
                  items: [
                    "Ilustrasi atau kartu resmi: `[Nama monster] © Degamon. Creator: [nama], Ilustrator: [nama]. Sumber: degaverse.vercel.app`",
                    "Fan art: `Fan art [nama monster] oleh [nama Anda]. Degamon © Tim Degamon.`",
                    "Media sosial: tandai @degamonofficial.id dan sebutkan nama Kreator.",
                  ],
                },
              ],
            },
            "Fan art wajib diberi keterangan “fan art” atau “karya penggemar” agar tidak dikira karya resmi.",
            "Kami akan selalu mencantumkan nama creator dan ilustrator saat menampilkan Karya mereka di Layanan, kartu TCG, dan kanal resmi Degamon. Kreator dapat meminta perbaikan nama atau nama pena lewat kontak di [Pasal 8](#pasal-8).",
            "Kreator boleh memajang Karya-nya untuk Degamon di portofolio pribadi dengan menyebut Degamon sebagai proyeknya. Kreator juga boleh menjual Karya-nya sendiri di luar Degamon.",
          ],
        },
      ],
    },
    {
      title: "Aset Pihak Ketiga dan Lisensi Open-Source",
      blocks: [
        {
          type: "p",
          text: "Layanan memakai font, ikon, dan perangkat lunak milik pihak lain. Aset ini bukan bagian dari Aset Degamon dan tunduk pada lisensinya masing-masing.",
        },
        {
          type: "table",
          headers: ["Aset", "Dipakai untuk", "Lisensi"],
          rows: [
            [
              "[Baloo dan Baloo 2](https://fonts.google.com/specimen/Baloo+2) (Ek Type)",
              "Judul dan teks tampilan",
              "SIL Open Font License 1.1",
            ],
            [
              "[Yeseva One](https://fonts.google.com/specimen/Yeseva+One)",
              "Teks tampilan",
              "SIL Open Font License 1.1",
            ],
            [
              "[VT323](https://fonts.google.com/specimen/VT323)",
              "Teks bergaya piksel",
              "SIL Open Font License 1.1",
            ],
            [
              "[Open Sans](https://fonts.google.com/specimen/Open+Sans) dan [Merriweather](https://fonts.google.com/specimen/Merriweather)",
              "Teks isi",
              "SIL Open Font License 1.1",
            ],
            [
              "[Phosphor Icons](https://phosphoricons.com/)",
              "Ikon antarmuka",
              "MIT",
            ],
            ["[Lucide](https://lucide.dev/)", "Ikon antarmuka", "ISC"],
            [
              "[Next.js](https://nextjs.org/), [React](https://react.dev/), [MUI](https://mui.com/), [Emotion](https://emotion.sh/), Radix UI, Swiper, Lenis, Tailwind CSS, clsx, tailwind-merge, use-debounce, tw-animate-css",
              "Kerangka dan komponen website",
              "MIT",
            ],
            [
              "[Prisma](https://www.prisma.io/), class-variance-authority",
              "Database dan gaya komponen",
              "Apache License 2.0",
            ],
            [
              "Amplitude SDK, @next/third-parties",
              "Integrasi analitik",
              "MIT",
            ],
          ],
        },
        {
          type: "p",
          text: "Lisensi lengkap tiap paket ada di repositori masing-masing. Daftar ini disusun dari `package.json` dan `app/fonts.tsx` per 14 Desember 2026 dan diperbarui saat ada perubahan.",
        },
      ],
    },
    {
      title: "Cara Meminta Izin",
      blocks: [
        {
          type: "ol",
          items: [
            `Untuk penggunaan di luar [Pasal 2](#pasal-2), termasuk semua penggunaan komersial, kirim email ke **${CONTACT_EMAIL}** dengan subjek “Permintaan Izin Aset Degamon”.`,
            {
              text: "Cantumkan dalam email:",
              children: [
                {
                  type: "ul",
                  items: [
                    "nama Anda atau nama lembaga/usaha dan kontak yang bisa dihubungi;",
                    "aset yang ingin dipakai (nama monster, logo, kartu, dll.);",
                    "tujuan, bentuk produk atau media, jumlah produksi, wilayah, dan jangka waktu;",
                    "apakah penggunaan menghasilkan uang, dan contoh desain atau draf bila ada.",
                  ],
                },
              ],
            },
            "Kami akan membalas dalam **7 hari kerja**. Untuk aset monster tertentu, Kami akan meminta persetujuan creator dan ilustratornya.",
            "Izin hanya sah jika diberikan secara tertulis (email atau perjanjian) oleh Tim Degamon. Izin lisan atau pesan langsung di media sosial tidak dianggap sebagai izin.",
            "Untuk media dan pers yang butuh logo atau ilustrasi resolusi tinggi, gunakan subjek “Permintaan Aset Media”. Kami berencana menyediakan press kit yang bisa diunduh.",
          ],
        },
      ],
    },
    {
      title: "Pelanggaran dan Penurunan Konten (Takedown)",
      blocks: [
        {
          type: "ol",
          items: [
            "Jika Anda memakai Aset Degamon dengan melanggar halaman ini, Kami dapat meminta Anda menghentikan penggunaan, menurunkan konten, atau menarik produk dari peredaran.",
            "Kami dapat melaporkan pelanggaran ke platform terkait (marketplace, media sosial, atau penyedia hosting) dan, jika diperlukan, menempuh jalur hukum sesuai UU No. 28 Tahun 2014 tentang Hak Cipta dan UU ITE.",
            "**Melaporkan pemakaian tanpa izin.** Jika Anda menemukan pihak yang menjual atau memakai Aset Degamon tanpa izin, kirim tautan atau foto buktinya ke email di [Pasal 8](#pasal-8) dengan subjek “Laporan Pelanggaran Aset”.",
            "**Jika Anda merasa Layanan memakai karya Anda tanpa izin.** Kirim laporan ke email di [Pasal 8](#pasal-8) berisi identitas Anda, karya yang dilanggar, bukti kepemilikan (file asli, tanggal unggah, atau sketsa awal), dan lokasi konten di Layanan. Kami akan menindaklanjuti dalam **7 hari kerja**, sama seperti [Pasal 6 S&K](/syarat-ketentuan#pasal-6), dan dapat menurunkan konten sementara selama pemeriksaan.",
            "Laporan palsu atau tanpa dasar dapat membuat pelapor dikenai tindakan sesuai hukum yang berlaku.",
          ],
        },
      ],
    },
    {
      title: "Kontak dan Perubahan",
      blocks: [
        {
          type: "ol",
          items: [
            {
              text: "Pertanyaan, permintaan izin, dan laporan pelanggaran dapat dikirim ke:",
              children: [{ type: "ul", items: CONTACT_LIST_ITEMS }],
            },
            "Kami dapat mengubah halaman ini sewaktu-waktu, misalnya saat ada monster, kartu, atau fitur unggah Karya baru. Tanggal pembaruan terakhir tercantum di bagian atas halaman.",
            "Izin tertulis yang sudah Kami berikan tetap berlaku sesuai isi izinnya, meski halaman ini berubah.",
            "Halaman ini tunduk pada hukum Negara Republik Indonesia dan dibaca bersama [Syarat dan Ketentuan](/syarat-ketentuan) serta [Kebijakan Privasi](/kebijakan-privasi) Degamon.",
          ],
        },
      ],
    },
  ],
};
