export type ReleaseChangeType = "baru" | "perubahan" | "perbaikan";

export type ReleaseChange = {
  type: ReleaseChangeType;
  text: string;
};

export type Release = {
  /** Nomor versi, mis. "1.2.0". Entri pertama dianggap versi terbaru. */
  version: string;
  /** Tanggal tampilan, boleh hanya bulan dan tahun jika tanggal pasti tidak diketahui. */
  date: string;
  changes: ReleaseChange[];
};

/**
 * Riwayat rilis Degamon, versi terbaru di paling atas.
 * Versi di footer ([lib/version.ts](../lib/version.ts)) diambil dari entri pertama.
 */
export const releases: Release[] = [
  {
    version: "1.2.0",
    date: "15 Desember 2026",
    changes: [
      {
        type: "baru",
        text: "Banner persetujuan cookie. Google Analytics, Amplitude, dan Contentsquare hanya aktif setelah kamu menekan Terima. Jika menolak, situs tetap bisa dipakai penuh.",
      },
      {
        type: "baru",
        text: "Tautan “Pengaturan Cookie” di footer untuk mengubah atau mencabut persetujuan kapan saja.",
      },
      {
        type: "baru",
        text: "Halaman Kebijakan Privasi, Syarat & Ketentuan, Lisensi Aset, dan Catatan Rilis.",
      },
      {
        type: "perubahan",
        text: "Penghitung pengunjung di beranda hanya menghitung pengunjung yang menyetujui cookie.",
      },
    ],
  },
  {
    version: "1.1.0",
    date: "Februari 2026",
    changes: [
      {
        type: "baru",
        text: "Penghitung jumlah pengunjung secara langsung di beranda.",
      },
      {
        type: "baru",
        text: "Gulir halaman yang lebih halus, termasuk saat menekan tombol kembali ke atas.",
      },
      {
        type: "perubahan",
        text: "Penambahan alat analitik Amplitude dan Contentsquare untuk memahami penggunaan situs.",
      },
      {
        type: "perubahan",
        text: "Favicon dan ikon aplikasi diperbarui.",
      },
    ],
  },
  {
    version: "1.0.0",
    date: "Januari 2026",
    changes: [
      {
        type: "baru",
        text: "Degalog: katalog monster dengan pencarian, filter elemen dan kelemahan, serta pengurutan.",
      },
      {
        type: "baru",
        text: "Halaman detail monster lengkap dengan elemen, kelemahan, serta nama creator dan ilustrator.",
      },
      {
        type: "baru",
        text: "Beranda dengan pilihan monster andalan, dunia elemen Degamon, dan tautan komunitas.",
      },
      {
        type: "perubahan",
        text: "Pengoptimalan SEO: metadata, data terstruktur, dan peta situs.",
      },
    ],
  },
];
