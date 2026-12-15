/**
 * Model konten untuk halaman dokumen legal (S&K, Lisensi Aset, dst.).
 *
 * Teks mendukung markdown inline sederhana: **tebal**, `kode`, dan [tautan](href).
 * Tautan yang diawali "/" atau "#" dianggap internal.
 */

export type ListItem = string | { text: string; children: Block[] };

export type Block =
  | { type: "p"; text: string }
  /** Catatan kecil bercetak miring, mis. status berlakunya sebuah pasal. */
  | { type: "note"; text: string }
  | { type: "ol"; items: ListItem[] }
  | { type: "ul"; items: ListItem[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export type LegalArticle = {
  title: string;
  /** Label status, mis. "Berlaku saat fitur tersedia". Tampil sebagai lencana di judul pasal. */
  status?: string;
  blocks: Block[];
};

export type LegalDocumentContent = {
  title: string;
  updatedAt: string;
  intro: Block[];
  articles: LegalArticle[];
};
