import { Metadata } from "next";
import Link from "next/link";
import {
  CONTACT_EMAIL,
  LEGAL_UPDATED_AT,
  WHATSAPP_CHANNEL_URL,
} from "@/content/legal/shared";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Penjelasan tentang data dan cookie yang digunakan Degamon, serta cara kamu mengatur persetujuannya.",
  alternates: {
    canonical: "/kebijakan-privasi",
  },
};

const cookieRows = [
  {
    name: "cookie_consent",
    provider: "Degamon",
    purpose: "Menyimpan pilihan persetujuan cookie kamu.",
    duration: "180 hari",
    required: "Ya",
  },
  {
    name: "visitor_id",
    provider: "Degamon",
    purpose:
      "Menghitung jumlah pengunjung unik yang tampil di beranda. Hanya dibuat jika kamu menerima cookie.",
    duration: "365 hari",
    required: "Tidak",
  },
  {
    name: "_ga, _ga_*",
    provider: "Google Analytics",
    purpose:
      "Mengukur penggunaan situs, misalnya halaman yang dilihat, pencarian, dan filter monster.",
    duration: "Sesuai kebijakan Google",
    required: "Tidak",
  },
  {
    name: "AMP_*",
    provider: "Amplitude",
    purpose:
      "Mengenali perangkat dan sesi untuk analitik perilaku otomatis serta rekaman sesi (session replay). Seluruh kolom input otomatis disamarkan pada rekaman.",
    duration: "365 hari",
    required: "Tidak",
  },
  {
    name: "_cs_*",
    provider: "Contentsquare",
    purpose:
      "Menganalisis pola penggunaan halaman untuk meningkatkan pengalaman pengguna.",
    duration: "Sesuai kebijakan Contentsquare",
    required: "Tidak",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <article className="flex flex-col gap-[24px] font-sans-paragraph text-black">
      <header className="flex flex-col gap-[8px]">
        <Link
          href="/"
          className="text-sm leading-5 font-medium text-red-500 hover:text-red-700">
          &larr; Kembali ke beranda
        </Link>
        <h1 className="font-sans-headline font-bold text-4xl leading-10">
          Kebijakan Privasi
        </h1>
        <p className="text-sm leading-5 text-neutral-500">
          Terakhir diperbarui: {LEGAL_UPDATED_AT}
        </p>
      </header>

      <section className="flex flex-col gap-[8px]">
        <h2 className="font-sans-headline font-bold text-2xl leading-8">
          Gambaran singkat
        </h2>
        <p className="text-base leading-6 text-neutral-700">
          Degamon tidak meminta akun, kata sandi, ataupun data pribadi
          seperti nama dan email untuk menjelajahi situs ini. Kami hanya
          memakai cookie dan layanan analitik, dan hanya setelah kamu
          menyetujuinya. Jika kamu menolak, seluruh fitur situs tetap bisa
          digunakan.
        </p>
      </section>

      <section className="flex flex-col gap-[8px]">
        <h2 className="font-sans-headline font-bold text-2xl leading-8">
          Layanan analitik yang kami gunakan
        </h2>
        <ul className="list-disc pl-[22px] flex flex-col gap-[6px] text-base leading-6 text-neutral-700">
          <li>
            <strong>Google Analytics</strong> untuk mengukur kunjungan dan
            interaksi dasar seperti klik tombol, pencarian, dan filter.
          </li>
          <li>
            <strong>Amplitude</strong> untuk analitik perilaku otomatis
            (autocapture) dan rekaman sesi. Isi kolom input, seperti kata
            kunci pencarian, disamarkan pada rekaman.
          </li>
          <li>
            <strong>Contentsquare</strong> untuk memahami bagaimana
            pengunjung menggunakan halaman.
          </li>
        </ul>
        <p className="text-base leading-6 text-neutral-700">
          Ketiganya tidak dimuat sebelum kamu menekan tombol{" "}
          <em>Terima</em> pada banner cookie.
        </p>
      </section>

      <section className="flex flex-col gap-[12px]">
        <h2 className="font-sans-headline font-bold text-2xl leading-8">
          Cookie yang digunakan
        </h2>
        <div className="overflow-x-auto rounded-[12px] border border-neutral-200">
          <table className="w-full min-w-[640px] text-left text-sm leading-5">
            <thead className="bg-neutral-100 text-neutral-700">
              <tr>
                <th className="px-[14px] py-[10px] font-semibold">Nama</th>
                <th className="px-[14px] py-[10px] font-semibold">
                  Penyedia
                </th>
                <th className="px-[14px] py-[10px] font-semibold">
                  Fungsi
                </th>
                <th className="px-[14px] py-[10px] font-semibold">
                  Masa berlaku
                </th>
                <th className="px-[14px] py-[10px] font-semibold">
                  Wajib
                </th>
              </tr>
            </thead>
            <tbody>
              {cookieRows.map((row) => (
                <tr key={row.name} className="border-t border-neutral-200">
                  <td className="px-[14px] py-[10px] font-mono">
                    {row.name}
                  </td>
                  <td className="px-[14px] py-[10px]">{row.provider}</td>
                  <td className="px-[14px] py-[10px]">{row.purpose}</td>
                  <td className="px-[14px] py-[10px]">{row.duration}</td>
                  <td className="px-[14px] py-[10px]">{row.required}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-[8px]">
        <h2 className="font-sans-headline font-bold text-2xl leading-8">
          Mengubah atau mencabut persetujuan
        </h2>
        <p className="text-base leading-6 text-neutral-700">
          Kamu bisa mengubah pilihan kapan saja lewat tautan{" "}
          <strong>Pengaturan Cookie</strong> di bagian bawah setiap halaman.
          Jika kamu mencabut persetujuan, cookie analitik akan dihapus dan
          halaman dimuat ulang. Kamu juga bisa menghapus cookie lewat
          pengaturan browser.
        </p>
      </section>

      <section className="flex flex-col gap-[8px]">
        <h2 className="font-sans-headline font-bold text-2xl leading-8">
          Kontak
        </h2>
        <p className="text-base leading-6 text-neutral-700">
          Pertanyaan tentang kebijakan ini dapat dikirim ke email{" "}
          <strong>{CONTACT_EMAIL}</strong> atau melalui{" "}
          <Link
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            className="underline text-red-500 hover:text-red-700">
            Saluran WhatsApp Degamon
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
