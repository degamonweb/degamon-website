import Link from "next/link";

const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

const linkClassName = "underline text-red-500 hover:text-red-700";

/**
 * Merender teks dengan markdown inline sederhana: **tebal**, `kode`, dan [tautan](href).
 * Tautan yang diawali "/" atau "#" memakai next/link; selebihnya dibuka di tab baru.
 */
export default function InlineText({ text }: { text: string }) {
  const parts = text.split(TOKEN);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }

        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={index}
              className="px-[6px] py-[2px] rounded bg-neutral-100 text-[0.9em] break-words font-[ui-monospace,SFMono-Regular,Menlo,Consolas,monospace]">
              {part.slice(1, -1)}
            </code>
          );
        }

        const link = LINK.exec(part);
        if (link) {
          const [, label, href] = link;
          const isInternal = href.startsWith("/") || href.startsWith("#");

          return isInternal ? (
            <Link key={index} href={href} className={linkClassName}>
              {label}
            </Link>
          ) : (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}>
              {label}
            </a>
          );
        }

        return part;
      })}
    </>
  );
}
