# DEGAMON – FINAL GOOGLE ANALYTICS (GA4) EVENT SPEC

**Version:** 1.0  
**Status:** Production (MVP → Scale)

---

## Definisi

Event spec adalah definisi formal dan stabil tentang perilaku user apa yang dicatat, bagaimana bentuk datanya, dan untuk keputusan apa data itu digunakan.
Bukan sekadar tracking, tapi fondasi sistem pengambilan keputusan produk.

---

## Prinsip Umum

- Sedikit event, insight tinggi
- Event berbasis niat & keputusan user
- Stabil walau UI berubah
- **1 event = 1 pertanyaan bisnis**

---

## Global Event (Semua Halaman)

### `click_cta` (Sudah Diimplementasikan)

**Tujuan:** Mengukur arah minat user

**Trigger:**

- Klik CTA utama

**Parameters:**

- `cta_type`: `get_info` | `explore_monster` | `join_whatsapp` | `start_create` | `start_collect`
- `source`: `home` | `degalog` | `detail`

---

## Home Page

### `view_home_section` (Sudah Diimplementasikan)

**Tujuan:** Mengetahui bagian homepage yang benar-benar dilihat user

**Trigger:**

- Section masuk viewport (≥50%)

**Parameters:**

- `section`: `hero` | `overview` | `monster_list` | `degamon_world` | `cta`

---

## Degalog (Monster Explorer)

### `search_monster` (Sudah Diimplementasikan)

**Tujuan:** Validasi search intent & UX

**Trigger:**

- User submit search

**Parameters:**

- `keyword`: string
- `keyword_length`: number
- `has_result`: `true` | `false`

---

## Home dan Degalog Page

### `apply_filter` (Sudah Diimplementasikan)

**Tujuan:** Mengetahui preferensi monster user

**Trigger:**

- Klik tombol confirm filter / sortir

**Parameters:**

- `page`: `home` | `degalog`
- `filter_type`: `element` | `weakness` | `sort`
- `filter_value`: string

---

### `select_monster` (Sudah Diimplementasikan)

**Tujuan:** Menentukan monster/IP yang menarik perhatian user (**CORE IP EVENT**)

**Trigger:**

- Klik monster card

**Parameters:**

- `monster_number`: string
- `monster_name`: string
- `source`: `home` | `degalog`

---

## Monster Detail Page

### `view_monster_detail` (Sudah Diimplementasikan)

**Tujuan:** Mengukur engagement utama terhadap IP Degamon (**WAJIB**)

**Trigger:**

- Halaman detail monster dibuka

**Parameters:**

- `monster_number`: string
- `monster_name`: string

---

### `engage_monster` (Belum Ada)

**Tujuan:** Mengukur kedalaman ketertarikan user

**Trigger:**

- User melakukan like / bookmark / share

**Parameters:**

- `action`: `like` | `bookmark` | `share`
- `monster_number`: string

---

## User & Community (Belum Ada)

### `register_account`

**Tujuan:** Mengukur pertumbuhan komunitas (**CONVERSION**)

**Trigger:**

- User berhasil registrasi

**Parameters:**

- None

---

### `submit_monster` (Belum Ada)

**Tujuan:** Mengukur kontribusi kreator (**CONVERSION**)

**Trigger:**

- User berhasil submit monster

**Parameters:**

- `monster_number`: string
- `monster_name`: string

---

### `submit_monster_failed` (Belum Ada)

**Tujuan:** Menemukan bottleneck UX yang tersembunyi

**Trigger:**

- Submit monster gagal

**Parameters:**

- `reason`: `image_too_large` | `invalid_format` | `timeout` | etc

---

## User Identification Setelah Login (Belum Ada)

**Action:**

- Set GA `user_id` menggunakan Supabase user ID

**Rule:**

- Jangan mengirim email, username, atau data pribadi

---

## Conversion Events (Ditandai di GA Dashboard) (Belum Ada)

- `register_account`
- `submit_monster`
- `click_cta` (khusus `cta_type`: `start_create`, `start_collect`)

---

## Event yang Sengaja Tidak Ditrack

- Scroll page
- Footer link
- Back button
- Navigation click

**Alasan:**

- Noise
- Tidak actionable untuk keputusan produk

---

## Event → Keputusan Produk

- **`select_monster`**  
  → Monster/IP mana yang layak dikembangkan

- **`view_monster_detail`**  
  → Kekuatan visual vs lore

- **`apply_filter`**  
  → Preferensi player

- **`click_cta`**  
  → Arah roadmap produk

- **`submit_monster_failed`**  
  → UX bottleneck prioritas

---

**END OF SPEC**
