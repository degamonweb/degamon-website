import type { Block, ListItem } from "@/content/legal/types";
import InlineText from "./inline-text";

const bodyTextClassName = "text-base leading-6 text-neutral-700";

function ListItems({ items, depth }: { items: ListItem[]; depth: number }) {
  return (
    <>
      {items.map((item, index) => {
        if (typeof item === "string") {
          return (
            <li key={index}>
              <InlineText text={item} />
            </li>
          );
        }

        return (
          <li key={index}>
            <InlineText text={item.text} />
            <div className="mt-[8px] flex flex-col gap-[8px]">
              <Blocks blocks={item.children} depth={depth + 1} />
            </div>
          </li>
        );
      })}
    </>
  );
}

/**
 * Merender daftar blok konten dokumen legal (paragraf, catatan, daftar, dan tabel).
 * Daftar bernomor memakai angka di tingkat pertama dan huruf pada daftar bersarang.
 */
export function Blocks({
  blocks,
  depth = 0,
}: {
  blocks: Block[];
  depth?: number;
}) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p key={index} className={bodyTextClassName}>
                <InlineText text={block.text} />
              </p>
            );

          case "note":
            return (
              <p
                key={index}
                className="text-sm leading-5 italic text-neutral-500">
                <InlineText text={block.text} />
              </p>
            );

          case "ol":
            return (
              <ol
                key={index}
                className={`${bodyTextClassName} pl-[22px] flex flex-col gap-[8px] ${
                  depth === 0 ? "list-decimal" : "list-[lower-alpha]"
                }`}>
                <ListItems items={block.items} depth={depth} />
              </ol>
            );

          case "ul":
            return (
              <ul
                key={index}
                className={`${bodyTextClassName} list-disc pl-[22px] flex flex-col gap-[6px]`}>
                <ListItems items={block.items} depth={depth} />
              </ul>
            );

          case "table":
            return (
              <div
                key={index}
                className="overflow-x-auto rounded-[12px] border border-neutral-200">
                <table className="w-full min-w-[640px] text-left text-sm leading-5 text-neutral-700">
                  <thead className="bg-neutral-100 text-neutral-700">
                    <tr>
                      {block.headers.map((header) => (
                        <th
                          key={header}
                          className="px-[14px] py-[10px] font-semibold align-top">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-neutral-200">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`px-[14px] py-[10px] align-top ${
                              cellIndex === 0 ? "font-medium" : ""
                            }`}>
                            <InlineText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}
