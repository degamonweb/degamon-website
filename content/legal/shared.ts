/**
 * Data yang dipakai bersama oleh seluruh dokumen legal.
 * Ubah di sini agar S&K, Lisensi Aset, dan Kebijakan Privasi tetap seragam.
 */

/** Tanggal pembaruan terakhir untuk dokumen legal. */
export const LEGAL_UPDATED_AT = "15 Desember 2026";

/** Pengelola resmi Layanan. */
export const OPERATOR_NAME =
  "Tim Degamon, Program Studi Desain Grafis, Universitas Negeri Surabaya";

export const CONTACT_EMAIL = "degamonweb@gmail.com";

export const CONTACT_ADDRESS =
  "Jl. Ketintang Wiyata / Jl. Ketintang, Kecamatan Gayungan, Kota Surabaya, Jawa Timur 60231";

export const INSTAGRAM_HANDLE = "@degamonofficial.id";
export const INSTAGRAM_URL = "https://instagram.com/degamonofficial.id";

export const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029Vb6A7hFH5JLvy6mJ5a3w";

/** Daftar kontak dalam format markdown inline, siap dipakai sebagai item daftar. */
export const CONTACT_LIST_ITEMS: string[] = [
  `Email: **${CONTACT_EMAIL}**`,
  `Alamat: ${CONTACT_ADDRESS}`,
  `Instagram: [${INSTAGRAM_HANDLE}](${INSTAGRAM_URL})`,
  `Saluran WhatsApp: [Saluran Degamon](${WHATSAPP_CHANNEL_URL})`,
];
