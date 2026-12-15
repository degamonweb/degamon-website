import { Metadata } from "next";
import Link from "next/link";
import { releases, ReleaseChangeType } from "@/content/release-notes";

export const metadata: Metadata = {
  title: "Catatan Rilis",
  description:
    "Daftar perubahan, fitur baru, dan perbaikan di setiap versi Degamon.",
  alternates: {
    canonical: "/catatan-rilis",
  },
};

const changeLabels: Record<ReleaseChangeType, { label: string; className: string }> =
  {
    baru: { label: "Baru", className: "bg-emerald-100 text-emerald-700" },
    perubahan: { label: "Perubahan", className: "bg-sky-100 text-sky-700" },
    perbaikan: { label: "Perbaikan", className: "bg-amber-100 text-amber-700" },
  };

export default function ReleaseNotesPage() {
  return (
    <article className="release-notes max-w-[880px] mx-auto flex flex-col gap-[28px] font-sans-paragraph text-black">
      <header className="flex flex-col gap-[8px]">
        <Link
          href="/"
          className="text-sm leading-5 font-medium text-red-500 hover:text-red-700">
          &larr; Kembali ke beranda
        </Link>
        <h1 className="font-sans-headline font-bold text-4xl leading-10">
          Catatan Rilis
        </h1>
        <p className="text-base leading-6 text-neutral-700">
          Perubahan, fitur baru, dan perbaikan di setiap versi Degamon, dari
          yang terbaru.
        </p>
      </header>

      {releases.map((release, index) => (
        <section
          key={release.version}
          id={`v${release.version.replaceAll(".", "-")}`}
          className="scroll-mt-[20px] flex flex-col gap-[12px] border-t border-neutral-200 pt-[20px]">
          <h2 className="font-sans-headline font-bold text-2xl leading-8 flex flex-wrap items-center gap-x-[12px] gap-y-[4px]">
            <span>Versi {release.version}</span>
            {index === 0 && (
              <span className="rounded-full bg-red-500 px-[10px] py-[2px] font-sans-paragraph font-semibold text-xs leading-4 text-white">
                Terbaru
              </span>
            )}
          </h2>
          <p className="text-sm leading-5 text-neutral-500">{release.date}</p>
          <ul className="flex flex-col gap-[10px]">
            {release.changes.map((change) => (
              <li
                key={change.text}
                className="flex items-start gap-[10px] text-base leading-6 text-neutral-700">
                <span
                  className={`mt-[2px] shrink-0 rounded-full px-[10px] py-[2px] text-xs leading-4 font-semibold ${changeLabels[change.type].className}`}>
                  {changeLabels[change.type].label}
                </span>
                <span>{change.text}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
