"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

type HomePaginationProps = {
  page: number; // 0-based
  totalPages: number;
  onChange: (page: number) => void;
};

export default function HomePagination({
  page,
  totalPages,
  onChange,
}: HomePaginationProps) {
  if (totalPages <= 1) return null;
  const atStart = page === 0;
  const atEnd = page === totalPages - 1;

  return (
    <nav
      aria-label="Halaman monster"
      className="home-pagination flex items-center justify-center gap-[20px]">
      <button
        type="button"
        aria-label="Halaman sebelumnya"
        disabled={atStart}
        onClick={() => onChange(page - 1)}
        className={`pagination-left-btn ${
          atStart ? "text-red-300 cursor-not-allowed" : "text-red-500 cursor-pointer"
        }`}>
        <ArrowLeftIcon width={24} height={24} weight="bold" />
      </button>
      <div className="pagination-dots-wrapper flex items-center gap-[8px]">
        {Array.from({ length: totalPages }, (_, i) => {
          const active = i === page;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Halaman ${i + 1}`}
              aria-current={active ? "page" : undefined}
              onClick={() => onChange(i)}
              className={`pagination-dot flex size-5 cursor-pointer items-center justify-center rounded-full p-[5px] ${
                active ? "border border-red-300" : ""
              }`}>
              <span
                className={`pagination-dot-core size-full rounded-full border ${
                  active
                    ? "border-red-500 bg-red-500"
                    : "border-red-300"
                }`}
              />
            </button>
          );
        })}
      </div>
      <button
        type="button"
        aria-label="Halaman berikutnya"
        disabled={atEnd}
        onClick={() => onChange(page + 1)}
        className={`pagination-right-btn ${
          atEnd ? "text-red-300 cursor-not-allowed" : "text-red-500 cursor-pointer"
        }`}>
        <ArrowRightIcon width={24} height={24} weight="bold" />
      </button>
    </nav>
  );
}
