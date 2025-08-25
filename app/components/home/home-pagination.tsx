// home-pagination.tsx

"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

export default function HomePagination() {
  return (
    <div className="home-pagination">
      <button className="pagination-left-btn">
        <ArrowLeftIcon width={24} height={24} weight="bold" />
      </button>
      <div className="pagination-dots-wrapper">
        <div className="pagination-dot">
          <div className="pagination-dot-core"></div>
        </div>
        <div className="pagination-dot">
          <div className="pagination-dot-core"></div>
        </div>
        <div className="pagination-dot">
          <div className="pagination-dot-core"></div>
        </div>
        <div className="pagination-dot">
          <div className="pagination-dot-core"></div>
        </div>
      </div>
      <button className="pagination-right-btn">
        <ArrowRightIcon width={24} height={24} weight="bold" />
      </button>
    </div>
  );
}
