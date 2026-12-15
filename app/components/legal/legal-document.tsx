import Link from "next/link";
import type { LegalDocumentContent } from "@/content/legal/types";
import { Blocks } from "./blocks";

/**
 * Kerangka halaman dokumen legal: judul, tanggal pembaruan, daftar isi,
 * dan pasal-pasal dengan anchor (#pasal-1, #pasal-2, ...). Di layar lebar
 * daftar isi menjadi panel kiri yang sticky; di layar kecil tampil di atas konten.
 */
export default function LegalDocument({
  content,
}: {
  content: LegalDocumentContent;
}) {
  return (
    <article className="legal-document flex flex-col gap-[24px] font-sans-paragraph text-black">
      <header className="flex flex-col gap-[8px]">
        <Link
          href="/"
          className="text-sm leading-5 font-medium text-red-500 hover:text-red-700">
          &larr; Kembali ke beranda
        </Link>
        <h1 className="font-sans-headline font-bold text-4xl leading-10">
          {content.title}
        </h1>
        <p className="text-sm leading-5 text-neutral-500">
          Terakhir diperbarui: {content.updatedAt}
        </p>
      </header>

      <div className="flex flex-col gap-[24px] lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-[40px]">
        <nav
          aria-label="Daftar isi"
          data-lenis-prevent
          className="toc-scrollbar rounded-[12px] border border-neutral-200 bg-neutral-50 px-[18px] py-[16px] lg:sticky lg:top-[24px] lg:max-h-[calc(100vh-48px)] lg:overflow-y-auto">
          <p className="font-sans-headline font-bold text-lg leading-6 mb-[8px]">
            Daftar Isi
          </p>
          <ol className="flex flex-col gap-[4px] text-sm leading-5 text-neutral-700">
            {content.articles.map((article, index) => (
              <li key={article.title}>
                <Link
                  href={`#pasal-${index + 1}`}
                  className="block py-[2px] hover:text-red-500 hover:underline">
                  Pasal {index + 1}. {article.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-[24px] min-w-0">
          <div className="flex flex-col gap-[10px]">
            <Blocks blocks={content.intro} />
          </div>

          {content.articles.map((article, index) => (
            <section
              key={article.title}
              id={`pasal-${index + 1}`}
              className="scroll-mt-[20px] flex flex-col gap-[10px]">
              <h2 className="font-sans-headline font-bold text-2xl leading-8 flex flex-wrap items-center gap-x-[12px] gap-y-[4px]">
                <span>
                  Pasal {index + 1}. {article.title}
                </span>
                {article.status && (
                  <span className="rounded-full bg-amber-100 px-[10px] py-[2px] font-sans-paragraph font-semibold text-xs leading-4 text-amber-700">
                    {article.status}
                  </span>
                )}
              </h2>
              <Blocks blocks={article.blocks} />
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
