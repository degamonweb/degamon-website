"use client";

import { styled } from "@mui/material/styles";
import usePagination from "@mui/material/usePagination";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

// const List = styled("ul")({
//   listStyle: "none",
//   padding: 0,
//   margin: 0,
//   display: "flex",
// });

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const { items } = usePagination({
    count: 10,
  });

  return (
    <div className="pagination flex justify-between font-sans-paragraph text-xs leading-4">
      {items.map(({ page, type, selected, ...item }, index) => {
        let children = null;

        if (type === "start-ellipsis" || type === "end-ellipsis") {
          children = "…";
        } else if (type === "page") {
          children = (
            <button
              type="button"
              style={{
                fontWeight: selected ? "bold" : undefined,
              }}
              {...item}>
              {page}
            </button>
          );
        } else {
          children = (
            <button type="button" {...item}>
              {type}
            </button>
          );
        }

        // return <div key={index}>{children}</div>;
        return (
          <div
            key={index}
            className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-red-500 text-white hover:bg-red-700 active:scale-95 transition-all duration-300 cursor-pointer">
            {children}
          </div>
        );
      })}
    </div>
  );
  // return (
  //   <div className="pagination flex justify-between font-sans-paragraph text-xs leading-4">
  //     <div className="pagination-prev flex items-center gap-[4px] text-red-200">
  //       <CaretLeftIcon weight="bold" className="w-[12px] h-[12px]" />
  //       <div className="">Sebelumnya</div>
  //     </div>
  //     <div className="pagination-numbers-container flex gap-[5px]">
  //       <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-red-500 text-white">
  //         1
  //       </button>
  //       <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-white text-red-500">
  //         2
  //       </button>
  //       <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-white text-red-500">
  //         3
  //       </button>
  //       <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-white text-red-500">
  //         ...
  //       </button>
  //       <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-white text-red-500">
  //         20
  //       </button>
  //     </div>
  //     <div className="pagination-next flex items-center gap-[4px] text-red-500">
  //       <div className="">Berikutnya</div>
  //       <CaretRightIcon weight="bold" className="w-[12px] h-[12px]" />
  //     </div>
  //   </div>
  // );
}
